// Función de Vercel: recibe el pedido de la web y manda dos mails con Resend.
// 1) Al cliente: confirmación de que recibimos su pedido.
// 2) Al vendedor: el detalle completo del pedido.
//
// Variables de entorno (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  clave de Resend (re_...)
//   MAIL_FROM       remitente, ej: Malodia Congelados <pedidos@malodiacongelados.com.ar>
//   MAIL_ADMIN      mail del vendedor que recibe los pedidos (se pueden poner varios separados por coma)
//   SITE_URL        (opcional) dirección pública de la web, para el logo del mail
//
// Los precios se recalculan acá con datos.js, así nadie puede cambiar el total desde el navegador.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

function cargarDatos() {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(process.cwd(), "datos.js"), "utf8"), ctx);
  return ctx;
}

const fmt = n => "$" + Math.round(n).toLocaleString("es-AR");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const limpio = (s, max = 200) => String(s ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
const emailOk = s => /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[a-z]{2,}$/i.test(s);

const SITIO = (process.env.SITE_URL || "https://malodia-web.vercel.app").replace(/\/$/, "");

const ENTREGAS = {
  caba: "Envío a domicilio (CABA)",
  prov: "Envío a domicilio (Provincia)",
  vdp: "Retiro en Villa del Parque, Lascano 2504 (martes y viernes de 15 a 19 hs)",
  pal: "Retiro en Palermo, French 3660 5° C (miércoles de 10 a 13 y de 14 a 17 hs)"
};
const PAGOS = ["Transferencia", "Mercado Pago", "Link de pago", "Efectivo"];

function armarPedido(body, D) {
  const porId = Object.fromEntries(D.PRODUCTOS.map(p => [p.id, p]));
  const items = body && typeof body.items === "object" ? body.items : {};
  const lineas = [];
  for (const [id, qRaw] of Object.entries(items).slice(0, 80)) {
    const p = porId[id], q = Math.floor(Number(qRaw));
    if (p && q > 0 && q <= 200) lineas.push({ p, q, sub: p.precio * q });
  }
  if (!lineas.length) throw new Error("El pedido está vacío.");
  const e = ENTREGAS[body.entrega] ? body.entrega : null;
  if (!e) throw new Error("Falta la forma de entrega.");
  const pago = PAGOS.includes(body.pago) ? body.pago : null;
  if (!pago) throw new Error("Falta el medio de pago.");
  const domicilio = e === "caba" || e === "prov";
  const zonas = e === "prov" ? D.ZONAS_PROV : D.ZONAS_CABA;
  const zona = domicilio && zonas[body.zona] !== undefined ? body.zona : "";
  if (domicilio && !zona) throw new Error("Falta el barrio o localidad.");
  const sub = lineas.reduce((s, l) => s + l.sub, 0);
  let envio = domicilio ? zonas[zona] : 0, gratis = false;
  if (domicilio && sub >= D.ENVIO_GRATIS_DESDE) { envio = 0; gratis = true; }
  const rec = pago === "Link de pago" ? (sub + envio) * D.RECARGO_LINK : 0;
  const email = limpio(body.email, 120);
  const modo = body.modo === "web" ? "web" : "whatsapp";
  if (modo === "web") {
    if (!limpio(body.nombre)) throw new Error("Falta tu nombre.");
    if (!emailOk(email)) throw new Error("Revisá tu email.");
    if (String(body.telefono || "").replace(/\D/g, "").length < 8) throw new Error("Falta tu celular.");
  }
  return {
    modo,
    numero: "M" + Date.now().toString(36).toUpperCase().slice(-6),
    lineas, sub, envio, gratis, rec, total: sub + envio + rec,
    entrega: ENTREGAS[e], domicilio, zona, pago,
    nombre: limpio(body.nombre, 80), telefono: limpio(body.telefono, 40),
    direccion: limpio(body.direccion, 160), notas: limpio(body.notas, 400),
    email: emailOk(email) ? email : "",
    gratisDesde: D.ENVIO_GRATIS_DESDE, whatsapp: D.WHATSAPP
  };
}

function tabla(o) {
  const filas = o.lineas.map(l => `<tr><td style="padding:8px 0;border-bottom:1px solid #eee">${l.q} × ${esc(l.p.nombre)} <span style="color:#777">(${esc(l.p.unidad)})</span></td><td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right;white-space:nowrap">${fmt(l.sub)}</td></tr>`).join("");
  const fila = (a, b, fuerte) => `<tr><td style="padding:4px 0;${fuerte ? "font-weight:800;font-size:18px" : ""}">${a}</td><td style="padding:4px 0;text-align:right;${fuerte ? "font-weight:800;font-size:18px" : ""}">${b}</td></tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:15px">${filas}
    ${fila("Subtotal", fmt(o.sub))}
    ${fila("Envío", !o.domicilio ? "Sin costo (retiro)" : o.gratis ? "¡Gratis!" : fmt(o.envio))}
    ${o.rec ? fila("Recargo link de pago (10%)", fmt(o.rec)) : ""}
    ${fila("Total", fmt(o.total), true)}</table>`;
}

function datosEntrega(o) {
  return `<p style="margin:0 0 4px"><b>Entrega:</b> ${esc(o.entrega)}</p>
    ${o.domicilio ? `<p style="margin:0 0 4px"><b>Zona:</b> ${esc(o.zona)}</p><p style="margin:0 0 4px"><b>Dirección:</b> ${esc(o.direccion) || "a confirmar"}</p>` : ""}
    <p style="margin:0 0 4px"><b>Pago:</b> ${esc(o.pago)}</p>
    ${o.notas ? `<p style="margin:0 0 4px"><b>Comentarios:</b> ${esc(o.notas)}</p>` : ""}`;
}

function marco(titulo, cuerpo) {
  return `<!doctype html><html><body style="margin:0;background:#fbf6ee;font-family:Arial,Helvetica,sans-serif;color:#1b1a17">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:16px;overflow:hidden">
    <tr><td style="height:8px;background:linear-gradient(90deg,#e3202f,#b01890,#f8d800,#f08c18)"></td></tr>
    <tr><td style="padding:24px 28px 8px"><img src="${SITIO}/img/logo-h.png" alt="MALODIA CONGELADOS" width="200" height="69" style="display:block;border:0;height:auto;width:200px;font-size:24px;font-weight:900"></td></tr>
    <tr><td style="padding:8px 28px 28px"><h1 style="font-size:22px;margin:8px 0 14px">${titulo}</h1>${cuerpo}</td></tr>
    <tr><td style="background:#35512a;color:#fff;padding:16px 28px;font-size:13px">Malodia Congelados · Pedidos por WhatsApp +54 9 11 4414-1242 · Instagram @frutascongeladas_</td></tr>
  </table></td></tr></table></body></html>`;
}

function mailCliente(o) {
  const wa = `https://wa.me/${o.whatsapp}`;
  const hola = o.nombre ? ", " + esc(o.nombre.split(" ")[0]) : "";
  return marco(o.modo === "web" ? `¡Gracias${hola}! Tu pedido está confirmado` : `¡Gracias${hola}! Recibimos tu pedido`, `
    <p style="margin:0 0 16px;font-size:15px;line-height:1.5">Tu pedido <b>${o.numero}</b> quedó registrado. En breve te contactamos${o.telefono ? " al " + esc(o.telefono) : ""} para coordinar el pago y la entrega. Los productos quedan reservados una vez abonado el pedido.</p>
    ${tabla(o)}
    <div style="background:#fbf6ee;border-radius:12px;padding:14px 16px;margin:18px 0;font-size:14px;line-height:1.5">${datosEntrega(o)}</div>
    <p style="margin:0 0 18px;font-size:14px;color:#555">¿Querés cambiar algo o tenés una consulta? Escribinos:</p>
    <a href="${wa}" style="display:inline-block;background:#1fa855;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">Escribir por WhatsApp</a>`);
}

function mailAdmin(o) {
  return marco(`Nuevo pedido ${o.numero} · ${fmt(o.total)}`, `
    <div style="background:#fbf6ee;border-radius:12px;padding:14px 16px;margin:0 0 18px;font-size:14px;line-height:1.5">
      <p style="margin:0 0 4px"><b>Cliente:</b> ${esc(o.nombre) || "sin nombre"}</p>
      <p style="margin:0 0 4px"><b>Email:</b> ${esc(o.email) || "no dejó"}</p>
      ${o.telefono ? `<p style="margin:0 0 4px"><b>Teléfono:</b> ${esc(o.telefono)}</p>` : ""}
      ${datosEntrega(o)}
    </div>
    ${tabla(o)}
    <p style="margin:18px 0 0;font-size:13px;color:#777">${o.modo === "web" ? "Pedido confirmado en la web: contactá al cliente para coordinar pago y entrega." : "El cliente eligió terminar el pedido por WhatsApp; revisá también ese chat."} Los precios se calcularon con la lista de la web al momento de la compra.</p>`);
}

async function enviar(key, from, to, subject, html, replyTo) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) })
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false }); }
  const { RESEND_API_KEY: key, MAIL_FROM: from, MAIL_ADMIN: admin } = process.env;
  if (!key || !from || !admin) return res.status(503).json({ ok: false, error: "Por ahora no pudimos registrar el pedido en la web." });
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || body.web) return res.status(400).json({ ok: false }); // "web" es un campo trampa para bots
  let o;
  try { o = armarPedido(body, cargarDatos()); } catch (e) { return res.status(400).json({ ok: false, error: e.message }); }
  const admins = admin.split(",").map(s => s.trim()).filter(Boolean);
  const resultados = await Promise.allSettled([
    enviar(key, from, admins, `Nuevo pedido ${o.numero} · ${fmt(o.total)} · ${o.nombre || "web"}${o.modo === "whatsapp" ? " (WhatsApp)" : ""}`, mailAdmin(o), o.email || undefined),
    o.email ? enviar(key, from, [o.email], `${o.modo === "web" ? "Pedido confirmado" : "Recibimos tu pedido"} ${o.numero} · Malodia Congelados`, mailCliente(o), admins[0]) : Promise.resolve(null)
  ]);
  const fallas = resultados.filter(r => r.status === "rejected").map(r => r.reason.message);
  if (fallas.length) console.error("Error enviando mails:", fallas);
  const adminFallo = resultados[0].status === "rejected";
  if (adminFallo) return res.status(502).json({ ok: false, error: "No pudimos registrar el pedido." });
  res.status(200).json({ ok: true, numero: o.numero, mailCliente: resultados[1].status === "fulfilled" });
};
