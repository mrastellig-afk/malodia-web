# Malodia Congelados

Sitio web estático de Malodia: catálogo de frutas, verduras y caserito congelados, carrito con costo de envío por zona y pedido por WhatsApp.

- `index.html`: estructura de la página.
- `estilos.css`: diseño.
- `datos.js`: **precios, productos, zonas de envío, recetas y preguntas frecuentes** (editar acá para actualizar).
- `app.js`: catálogo, carrito y mensaje de WhatsApp.
- `img/`: logo, fotos y mapas.

No necesita compilación: en Vercel se importa como proyecto "Other" sin build.

## Mails de confirmación (Resend)

Al tocar "Enviar pedido por WhatsApp", la web también llama a `api/pedido.js` (función de Vercel), que manda:

- al cliente, si dejó su email: "Recibimos tu pedido", con el detalle y el total;
- al vendedor: "Nuevo pedido", con los datos del cliente, la entrega y el detalle.

Los precios se recalculan en el servidor con `datos.js`.

Configuración (una sola vez):

1. Crear una cuenta en https://resend.com (plan gratis: 3.000 mails por mes, 100 por día).
2. En Resend > Domains, agregar el dominio (ej. `malodiacongelados.com.ar`) y cargar en el DNS los registros que indica. Sin dominio verificado, Resend solo deja mandar desde `onboarding@resend.dev` al mail del dueño de la cuenta (sirve para probar el mail del vendedor, no el del cliente).
3. En Resend > API Keys, crear una clave con permiso de envío.
4. En Vercel > Project > Settings > Environment Variables, cargar:
   - `RESEND_API_KEY` = la clave (`re_...`)
   - `MAIL_FROM` = `Malodia Congelados <pedidos@malodiacongelados.com.ar>` (o `Malodia <onboarding@resend.dev>` para probar)
   - `MAIL_ADMIN` = el mail que recibe los pedidos (varios, separados por coma)
5. Volver a desplegar (Deployments > Redeploy) para que tome las variables.

Si las variables no están cargadas, la web funciona igual y solo se saltea el mail.
