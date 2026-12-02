# Tyba — sitio web de ventas

Página de ventas de Tyba, solidificador de aceite de cocina usado. Es un sitio estático (HTML, CSS y JavaScript), sin servidor ni base de datos, listo para GitHub Pages.

## Qué editar

Todo lo que cambia (precios, productos, WhatsApp, correo, link de pago) está en un solo archivo: `js/config.js`. Cada línea que debes cambiar está marcada con `<-- CAMBIAR`.

| Dato | Dónde | Estado actual |
|---|---|---|
| Número de WhatsApp | `whatsapp` | De ejemplo |
| Correo de pedidos | `email` | De ejemplo |
| Link de pago (Wompi, Mercado Pago, Bold) | `linkDePago` | Vacío |
| Precios y productos | `productos` | De ejemplo |

## Publicar en GitHub Pages

1. En GitHub, crea un repositorio nuevo y público (por ejemplo `tyba`).
2. Sube todo el contenido de esta carpeta (`index.html`, `css`, `js`, `img`).
3. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/tyba/`.

## Estructura

```
index.html      Página completa
css/styles.css  Diseño
js/config.js    Datos editables (precios, contacto)
js/flora.js     Plantas del empaque en los bordes de las secciones (solo adorno)
js/rio.js       Escena del río (desagüe frente a Tyba) ligada al pedido
js/fauna.js     Colibríes, mariposas, peces, hojas y olas en movimiento (solo adorno)
js/app.js       Galería, selector de presentación, carrito y envío del pedido
img/            Fotografías del producto
```
