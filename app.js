{
const $ = id => document.getElementById(id);
const fmt = n => "$" + Math.round(n).toLocaleString("es-AR");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const porId = Object.fromEntries(PRODUCTOS.map(p => [p.id, p]));
const catDe = Object.fromEntries(CATEGORIAS.map(c => [c.id, c]));

// ---- estado del carrito (se guarda en este navegador) ----
let carrito = {};
try { carrito = JSON.parse(localStorage.getItem("malodia-carrito") || "{}"); } catch (e) {}
for (const k in carrito) if (!porId[k]) delete carrito[k];
const guardar = () => { try { localStorage.setItem("malodia-carrito", JSON.stringify(carrito)); } catch (e) {} };

// ---- catálogo ----
let tab = "frutas";
const tabs = $("tabs");
tabs.innerHTML = [{ id: "todos", nombre: "Todos" }, ...CATEGORIAS].map(c =>
  `<button role="tab" data-c="${c.id}" style="--c:${c.color || "var(--ink)"}">${c.nombre}</button>`).join("");

function tarjeta(p) {
  const q = carrito[p.id] || 0;
  const c = catDe[p.cat].color;
  return `<article class="prod" style="--c:${c}">
    ${p.destacado ? `<span class="badge">Destacado</span>` : ""}
    <img src="img/p/${p.img}.jpg" alt="${esc(p.nombre)}" loading="lazy">
    <div class="pinfo">
      <span class="pcat">${catDe[p.cat].nombre}</span>
      <h3>${esc(p.nombre)}</h3>
      ${p.desc ? `<p class="pdesc">${esc(p.desc)}</p>` : ""}
      <p class="precio">${fmt(p.precio)} <small>${p.unidad}</small></p>
    </div>
    ${q ? `<div class="qty" aria-label="Cantidad de ${esc(p.nombre)}">
        <button data-menos="${p.id}" aria-label="Quitar uno">−</button><b>${q}</b><button data-mas="${p.id}" aria-label="Sumar uno">+</button></div>`
      : `<button class="add" data-add="${p.id}">Agregar</button>`}
  </article>`;
}

function catalogo() {
  const q = $("buscar").value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const lista = PRODUCTOS.filter(p => q
    ? (p.nombre + " " + (p.desc || "")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q)
    : tab === "todos" || p.cat === tab);
  $("grilla").innerHTML = lista.length ? lista.map(tarjeta).join("") : `<p class="vacio">No encontramos ese producto. Escribinos por WhatsApp y te ayudamos.</p>`;
  tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", !q && b.dataset.c === tab));
  $("destGrid").innerHTML = PRODUCTOS.filter(p => p.destacado).map(tarjeta).join("");
}

// ---- categorías ----
$("cats").innerHTML = CATEGORIAS.map(c => {
  const n = PRODUCTOS.filter(p => p.cat === c.id).length;
  return `<a class="cat" href="#tienda" data-tab="${c.id}" style="--c:${c.color}">
    <img src="img/p/${c.img}.jpg" alt="" loading="lazy">
    <span class="catn">${c.nombre}</span><small>${n} productos</small></a>`;
}).join("");

tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.c; $("buscar").value = ""; catalogo(); });
$("buscar").addEventListener("input", catalogo);
document.addEventListener("click", e => { const a = e.target.closest("[data-tab]"); if (a) { tab = a.dataset.tab; $("buscar").value = ""; catalogo(); } });

// ---- buscador y menú móvil ----
$("abrirBuscar").addEventListener("click", () => { $("tienda").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("buscar").focus({ preventScroll: true }), 450); });
const menu = $("menu"), mbtn = $("abrirMenu");
mbtn.addEventListener("click", () => { const on = menu.classList.toggle("on"); mbtn.setAttribute("aria-expanded", on); });
menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("on"); mbtn.setAttribute("aria-expanded", false); } });

// ---- carrusel ----
{
  const sl = [...document.querySelectorAll("#slides .slide")];
  let i = 0, timer;
  $("sdots").innerHTML = sl.map((_, k) => `<button aria-label="Ver destacado ${k + 1}"></button>`).join("");
  const dots = [...$("sdots").children];
  const ir = k => { i = (k + sl.length) % sl.length; sl.forEach((s, j) => s.classList.toggle("on", j === i)); dots.forEach((d, j) => d.setAttribute("aria-current", j === i)); };
  const auto = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => ir(i + 1), 6000); };
  dots.forEach((d, k) => d.addEventListener("click", () => { ir(k); auto(); }));
  $("slidePrev").addEventListener("click", () => { ir(i - 1); auto(); });
  $("slideNext").addEventListener("click", () => { ir(i + 1); auto(); });
  let x0 = null;
  $("slides").addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  $("slides").addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { ir(i + (dx < 0 ? 1 : -1)); auto(); } x0 = null; });
  ir(0); auto();
}

// ---- acciones de carrito en cualquier parte de la página ----
document.addEventListener("click", e => {
  const t = e.target.closest("[data-add],[data-mas],[data-menos],[data-quitar]");
  if (!t) return;
  const id = t.dataset.add || t.dataset.mas || t.dataset.menos || t.dataset.quitar;
  if (t.dataset.add || t.dataset.mas) carrito[id] = (carrito[id] || 0) + 1;
  if (t.dataset.menos) carrito[id] = (carrito[id] || 0) - 1;
  if (t.dataset.quitar || carrito[id] <= 0) delete carrito[id];
  if (t.dataset.add) aviso(`${porId[id].nombre} agregado al carrito`);
  guardar(); catalogo(); render();
});

let tAviso;
function aviso(txt) {
  const el = $("toast"); el.textContent = txt; el.classList.add("on");
  clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.remove("on"), 1800);
}

// ---- zonas ----
const opciones = z => Object.keys(z).sort((a, b) => a.localeCompare(b, "es")).map(n => `<option value="${esc(n)}">${esc(n)} · ${fmt(z[n])}</option>`).join("");
$("zonaConsulta").innerHTML = `<option value="">Elegí tu zona</option><optgroup label="CABA">${opciones(ZONAS_CABA)}</optgroup><optgroup label="Provincia de Buenos Aires">${opciones(ZONAS_PROV)}</optgroup>`;
$("zonaConsulta").addEventListener("change", e => {
  const n = e.target.value, c = ZONAS_CABA[n] ?? ZONAS_PROV[n];
  $("costoConsulta").innerHTML = n ? `Envío a <b>${esc(n)}</b>: <b>${fmt(c)}</b>. Gratis con compras desde ${fmt(ENVIO_GRATIS_DESDE)}.` : "Elegí tu barrio o localidad.";
});

const entrega = () => document.querySelector('input[name="entrega"]:checked').value;
function cargarZonas() {
  const e = entrega(), prev = $("zona").value;
  const z = e === "prov" ? ZONAS_PROV : ZONAS_CABA;
  $("zona").innerHTML = `<option value="">Elegí ${e === "prov" ? "tu localidad" : "tu barrio"}</option>` + opciones(z);
  if (z[prev] !== undefined) $("zona").value = prev;
}
document.querySelectorAll('input[name="entrega"]').forEach(r => r.addEventListener("change", () => { cargarZonas(); render(); }));
["zona", "pago", "nombre", "email", "telefono", "direccion", "notas"].forEach(id => $(id).addEventListener("input", render));

// ---- totales y WhatsApp ----
function calcular() {
  const lineas = Object.entries(carrito).map(([id, q]) => ({ p: porId[id], q, sub: porId[id].precio * q }));
  const sub = lineas.reduce((s, l) => s + l.sub, 0);
  const e = entrega(), domicilio = e === "caba" || e === "prov";
  const zonas = e === "prov" ? ZONAS_PROV : ZONAS_CABA;
  const zona = $("zona").value;
  let envio = 0, gratis = false;
  if (domicilio && zona) { envio = zonas[zona]; if (sub >= ENVIO_GRATIS_DESDE) { gratis = true; envio = 0; } }
  const rec = $("pago").value === "Link de pago" ? (sub + envio) * RECARGO_LINK : 0;
  return { lineas, sub, envio, gratis, rec, total: sub + envio + rec, domicilio, zona, e };
}

function render() {
  const n = Object.values(carrito).reduce((a, b) => a + b, 0);
  $("cuentaCarrito").textContent = n;
  $("zonaBox").hidden = $("dirBox").hidden = !["caba", "prov"].includes(entrega());
  const c = calcular();
  $("items").innerHTML = c.lineas.length ? c.lineas.map(l => `
    <div class="item">
      <img src="img/p/${l.p.img}.jpg" alt="">
      <div><b>${esc(l.p.nombre)}</b><small>${l.p.unidad} · ${fmt(l.p.precio)}</small>
        <div class="qty sm"><button data-menos="${l.p.id}" aria-label="Quitar uno">−</button><b>${l.q}</b><button data-mas="${l.p.id}" aria-label="Sumar uno">+</button></div></div>
      <div class="isub">${fmt(l.sub)}<button class="del" data-quitar="${l.p.id}" aria-label="Eliminar ${esc(l.p.nombre)}">Quitar</button></div>
    </div>`).join("") : `<p class="vacio">Tu carrito está vacío. Sumá productos desde el catálogo.</p>`;
  $("checkout").hidden = !c.lineas.length;
  document.querySelector(".dfoot").hidden = !c.lineas.length;
  if (c.lineas.length) $("listo").hidden = true;
  if (!c.lineas.length && !$("listo").hidden) $("items").innerHTML = "";
  $("tSub").textContent = fmt(c.sub);
  $("tEnv").textContent = !c.domicilio ? "Sin costo (retiro)" : c.gratis ? "¡Gratis!" : c.zona ? fmt(c.envio) : "Elegí tu zona";
  $("rowRec").hidden = !c.rec; $("tRec").textContent = fmt(c.rec);
  $("tTot").textContent = fmt(c.total);
  $("totalChico").textContent = fmt(c.sub);
  const falta = ENVIO_GRATIS_DESDE - c.sub;
  $("falta").textContent = c.domicilio && c.sub && falta > 0 ? `Te faltan ${fmt(falta)} para tener envío gratis.` : "";
  $("enviar").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje(c));
}

function problemasWeb(c) {
  const p = problemas(c); if (p) return p;
  if (!$("nombre").value.trim()) return "Completá tu nombre.";
  if (!$("email").value.trim()) return "Completá tu email para recibir la confirmación.";
  if ($("telefono").value.replace(/\D/g, "").length < 8) return "Completá tu celular para coordinar la entrega.";
  return "";
}

function problemas(c) {
  if (!c.lineas.length) return "Tu carrito está vacío.";
  if (c.domicilio && !c.zona) return "Elegí tu barrio o localidad para calcular el envío.";
  if (c.domicilio && !$("direccion").value.trim()) return "Completá la dirección de entrega.";
  if ($("pago").value === "Efectivo" && c.e !== "vdp") return "El efectivo es solo para retiro en Villa del Parque.";
  const m = $("email").value.trim();
  if (m && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(m)) return "Revisá tu email, parece incompleto.";
  return "";
}

function mensaje(c) {
  const ent = { caba: "Envío a domicilio (CABA)", prov: "Envío a domicilio (Provincia)", vdp: "Retiro en Villa del Parque, Lascano 2504 (mar y vie 15 a 19 hs)", pal: "Retiro en Palermo, French 3660 5° C (mié 10 a 13 / 14 a 17 hs)" }[c.e];
  const L = ["¡Hola Malodia! Quiero hacer este pedido:", ""];
  c.lineas.forEach(l => L.push(`• ${l.q} x ${l.p.nombre} (${l.p.unidad}) = ${fmt(l.sub)}`));
  L.push("", `Subtotal: ${fmt(c.sub)}`);
  L.push(`Entrega: ${ent}`);
  if (c.domicilio) {
    L.push(`Zona: ${c.zona || "a confirmar"}`);
    L.push(`Envío: ${c.gratis ? "gratis (compra desde " + fmt(ENVIO_GRATIS_DESDE) + ")" : fmt(c.envio)}`);
    L.push(`Dirección: ${$("direccion").value.trim()}`);
  }
  L.push(`Pago: ${$("pago").value}`);
  if (c.rec) L.push(`Recargo link de pago (10%): ${fmt(c.rec)}`);
  L.push(`*TOTAL: ${fmt(c.total)}*`);
  if ($("nombre").value.trim()) L.push("", `Nombre: ${$("nombre").value.trim()}`);
  if ($("email").value.trim()) L.push(`Email: ${$("email").value.trim()}`);
  if ($("notas").value.trim()) L.push(`Comentarios: ${$("notas").value.trim()}`);
  return L.join("\n");
}

$("enviar").addEventListener("click", e => {
  const p = problemas(calcular());
  $("err").textContent = p;
  if (p) { e.preventDefault(); return; }
  enviarPedido("whatsapp").catch(() => {});
});

// ---- finalizar pedido en la web (función /api/pedido en Vercel, manda los mails) ----
let ultimoEnvio = "";
function datosPedido(modo) {
  return {
    modo, items: carrito, entrega: entrega(), zona: $("zona").value, pago: $("pago").value,
    nombre: $("nombre").value, email: $("email").value.trim(), telefono: $("telefono").value,
    direccion: $("direccion").value, notas: $("notas").value, web: $("web").value
  };
}
async function enviarPedido(modo) {
  const datos = datosPedido(modo), firma = JSON.stringify(datos);
  if (modo === "whatsapp" && firma === ultimoEnvio) return null; // no repetir si tocan dos veces
  ultimoEnvio = firma;
  const r = await fetch("/api/pedido", { method: "POST", headers: { "Content-Type": "application/json" }, body: firma, keepalive: true });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || "No pudimos registrar el pedido.");
  return j;
}

$("confirmar").addEventListener("click", async () => {
  const c = calcular(), p = problemasWeb(c);
  $("err").textContent = p;
  if (p) return;
  const b = $("confirmar");
  b.disabled = true; b.textContent = "Enviando pedido…";
  try {
    const j = await enviarPedido("web");
    const email = $("email").value.trim();
    $("listo").innerHTML = `<div class="ok">✓</div><h3>¡Pedido confirmado!</h3>
      <p>Tu número de pedido es <b>${esc(j.numero)}</b>.</p>
      <p>Te enviamos la confirmación a <b>${esc(email)}</b>. Si no la ves, revisá la carpeta de spam.</p>
      <p>Total: <b>${fmt(c.total)}</b> · Pago: ${esc($("pago").value)}</p>
      <p class="small">En breve te contactamos para coordinar el pago y la entrega. Recordá que los pedidos se reservan una vez abonados.</p>
      <button class="btn out sm" id="seguir" type="button">Seguir comprando</button>`;
    $("listo").hidden = false;
    carrito = {}; guardar(); ultimoEnvio = ""; catalogo(); render();
    $("listo").scrollIntoView({ block: "start" });
  } catch (err) {
    $("err").textContent = err.message + " Probá de nuevo o finalizá tu pedido por WhatsApp.";
  } finally {
    b.disabled = false; b.textContent = "Confirmar pedido";
  }
});
document.addEventListener("click", e => { if (e.target.id === "seguir") { $("listo").hidden = true; cerrar(); } });

// ---- cajón del carrito ----
const abrir = () => { $("carrito").classList.add("on"); $("carrito").setAttribute("aria-hidden", "false"); $("overlay").hidden = false; $("cerrarCarrito").focus(); };
const cerrar = () => { $("carrito").classList.remove("on"); $("carrito").setAttribute("aria-hidden", "true"); $("overlay").hidden = true; };
$("abrirCarrito").addEventListener("click", abrir);
$("cerrarCarrito").addEventListener("click", cerrar);
$("overlay").addEventListener("click", cerrar);
addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });

// ---- recetas ----
$("recetasGrid").innerHTML = RECETAS.map(r => `
  <details class="rec">
    <summary>
      <img src="img/p/${r.img}.jpg" alt="" loading="lazy">
      <span class="rmeta">${r.origen === "malodia" ? "De nuestro Instagram" : "Idea"} · ${r.tiempo}</span>
      <h3>${esc(r.titulo)}</h3>
      <span class="ver">Ver receta</span>
    </summary>
    <div class="rbody">
      <h4>Ingredientes</h4><ul>${r.ing.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <h4>Preparación</h4><ol>${r.pasos.map(i => `<li>${esc(i)}</li>`).join("")}</ol>
    </div>
  </details>`).join("");

// ---- preguntas frecuentes ----
$("faq").innerHTML = FAQ.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

cargarZonas();
catalogo();
render();
}
