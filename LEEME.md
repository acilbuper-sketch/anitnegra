# Sitio Anitnegra Acilbuper Editores — guía rápida

Archivos nuevos (van junto a tu carpeta `assets/`, que no se toca):

- `index.html`, `atlas.html` — las dos páginas
- `css/shop.css` — presentación, tienda y carrito
- `js/config.js` — **precios, formatos, medios de pago, bios de autores, colecciones**
- `js/books.js` — **catálogo de obras** (una sola fuente para index y atlas)
- `js/shop.js` — fichas de obra, carrito y pedido

## Agregar una obra
Copiá un bloque de `js/books.js` y cambiá `id`, `title`, `short`, `author`, `collection`, `type`, `year`,
`cover` (ej. `assets/mi-libro.png`; si no hay portada se genera una tipográfica), `description`, `quote`, `readLink`, `amazonLink`.
Con `readLink` la obra ofrece formato **navegable**. Para quitar el cartel "ficha en preparación" borrá `"draft":true`.

## Precios y formatos
En `js/config.js`: `SHOP.formats` (precio base por formato) y `SHOP.defaultStatus` (`available` / `soon` / `none`).
Por obra se puede pisar: `"prices":{"ebook":4900}` o `"formats":{"audiolibro":"available"}`.
**Los precios actuales son provisorios.**

## Cómo funciona el pedido y el cobro
El carrito se guarda en el navegador. Al "Enviar pedido" se registra con Netlify Forms (formulario `pedido`, aparece en Forms del panel de Netlify, con el detalle y el total).
Si el cliente elige **Mercado Pago**, la pantalla de confirmación le muestra un botón "Pagar ... con Mercado Pago" que abre el link de pago. Con otro medio de pago (o sin link cargado) se le avisa que le escribís con los datos.
Los links se cargan en `js/config.js`:
- `paymentLinksByFormat`: un link genérico por formato (hoy ebook y audiolibro, ambos $ 6.500, con el mismo link "Compra Ebook EPUB + PDF"). Sólo se muestra el botón si el precio del libro coincide con `price`; si cambiás un precio, recreá el link y actualizá `price` y `url`.
- `paymentLinks`: links por obra (opcional, clave `idObra:formato`); tienen prioridad sobre el genérico.
El pago no se confirma solo: cuando Mercado Pago te avise, cruzalo con el mail del pedido y enviá los archivos. Si el envío del formulario falla, se ofrece un correo prellenado a acilbuper@gmail.com.
"Consultar" (edición impresa) llega al formulario `aviso-formato`.
Los audiolibros están a la venta en todas las obras; para dejar uno como "consultar" usá `"formats":{"audiolibro":"soon"}` en esa obra de `js/books.js`.

## Libro navegable: lectura gratuita
El formato navegable es gratis. En la ficha de cada obra con `readLink`, la fila "Libro navegable" no muestra precio
y tiene el botón **Leer gratis ahora**, que abre el mismo enlace que "Lectura digital". No pasa por el carrito.
Se controla con `free: true` en `SHOP.formats.navegable` (`js/config.js`).

## Compartir
- Franja superior de la portada y barra en la parte de arriba de cada ficha: WhatsApp, Facebook, X, Telegram, correo, copiar enlace y, en celulares, el menú nativo de compartir.
- Cada obra tiene enlace directo: `https://anitnegra.netlify.app/#obra=ID` (el `id` de `js/books.js`). Al abrirlo se muestra la ficha.
- La dirección base se configura en `SHOP.siteUrl` (`js/config.js`). Si cambia el dominio, actualizala ahí y en las etiquetas `og:` de `index.html`.
- La vista previa al pegar un enlace usa los datos de la portada: título, descripción y sitio. Una vista previa propia por obra requeriría una página por obra.

## Página propia por obra
- Cada obra con página vive en `obra/<id>/index.html` (por ejemplo `https://anitnegra.netlify.app/obra/lo-que-no-va/`). Tiene título, descripción, portada y datos para la vista previa al compartir, además de la ficha con formatos, el carrito y el enlace de lectura gratuita.
- Las obras con página figuran en `OBRAS_CON_PAGINA` (al final de `js/config.js`). Para esas obras, los botones de compartir usan la página propia; para las demás, el enlace directo `#obra=ID`.
- `sitemap.xml` lista la portada, el Atlas y las páginas de obra. Conviene enviarlo a Google Search Console.
- Las páginas se generan a partir de `js/books.js`, `js/config.js`, el encabezado y el pie de `index.html`. Si cambiás datos de una obra, hay que regenerar su página.
