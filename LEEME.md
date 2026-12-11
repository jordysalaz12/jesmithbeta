# Tienda JESMITH · Guía rápida

Sitio estático (HTML + CSS + JS). Se sube tal cual a tu hosting.
> Los módulos JS **no funcionan abriendo `index.html` con doble clic**; necesitan hosting o un servidor local
> (por ejemplo `python3 -m http.server` dentro de esta carpeta y abrir `http://localhost:8000`).

## Estructura
```
index.html            Esqueleto de la página (header, footer, bolsa, formulario)
css/
  variables.css       Colores y tipografías de la marca (cambia el look aquí)
  base.css            Reinicio y utilidades
  layout.css          Estructura: header, hero, secciones, footer
  components.css      Botones, tarjetas, ficha, bolsa, modal
  responsive.css      Ajustes para celular
js/
  config.js           Marca, WhatsApp, moneda, horario, redes, IDs de analítica
  analytics.js        Meta Pixel / Google Analytics (solo si pones el ID)
  data/products.js    Productos y PRECIOS (único lugar)
  data/categories.js  Categorías
  data/faq.js         Preguntas frecuentes
  data/reviews.js     Reseñas de clientes (vacío: la sección se oculta)
  pricing.js          Cálculo de ofertas (por volumen y por pack)
  cart.js             Bolsa de compras
  whatsapp.js         Mensajes y apertura de WhatsApp
  ui.js               Bolsa lateral, formulario de pedido, menú, buscador
  router.js           Qué vista se muestra según la URL (#...)
  views/              Inicio, categoría, producto, búsqueda, tarjeta
  main.js             Arranque
assets/img/           Fotos de las medias (agrega aquí las de boxers y bibidís)
```

## Tareas comunes
- **Cambiar mi WhatsApp o la marca:** `js/config.js`.
- **Cambiar un precio:** `js/data/products.js`, campo `pricing` (y los textos `priceLabel` / `priceDetail`).
  - Medias: `unitPrice` (par suelto) y `bulk: { minQty, unitPrice }` (desde 6 pares, precio rebajado).
  - Boxers y bibidís: `unitPrice` y `bundle: { size, price }` (cada grupo de 3 a S/ 60).
- **Agregar un producto:** copia un bloque de `PRODUCTS` en `js/data/products.js`, cambia `id` y datos. Aparece solo.
- **Poner mis fotos:** sube las imágenes a `assets/img/` y en `products.js` usa `image: "assets/img/medias-1.jpg"`.
- **Cambiar colores del diseño:** `css/variables.css`.
- **Cambiar textos del inicio:** `js/views/home.js` (una función por sección).

## Reglas de precio actuales
| Producto | Regla | Ejemplos |
|---|---|---|
| Medias | 1–5 pares a S/ 10; desde 6 pares, S/ 6 cada uno | 5 = S/ 50 · 6 = S/ 36 · 7 = S/ 42 · 12 = S/ 72 |
| Boxers / Bibidís | S/ 25 por unidad; cada grupo de 3 a S/ 60 | 2 = S/ 50 · 3 = S/ 60 · 4 = S/ 85 · 6 = S/ 120 |

La bolsa suma por producto: 3 pares blancos + 3 negros en la misma bolsa cuentan como 6 pares.

## Fase 2 y 3: cosas nuevas
- **Colores sin stock:** en `products.js`, campo `outOfStock: ["Azul oscuro"]`. Se muestra tachado como "No disponible por ahora".
  Cuando vuelva, bórralo de esa lista y agrégalo a `colors`.
- **Tallas:** campo `sizes: ["M", "L", "XL"]`. Si un producto no lo tiene (medias), no pide talla.
- **Segunda foto al pasar el mouse:** se usa la 2.ª imagen de `images` de cada producto.
- **Reseñas:** agrega comentarios reales en `js/data/reviews.js` y la sección aparece sola.
- **Preguntas frecuentes:** `js/data/faq.js`.
- **Horario y redes:** `js/config.js` (`BUSINESS_HOURS`, `SOCIAL`); lo que dejes vacío no se muestra.
- **Analítica:** pon tu `metaPixelId` y/o `gaId` en `js/config.js`. Registra vistas, "agregar a la bolsa" y "pedido enviado".
- **Vista previa al compartir el enlace:** en `index.html` hay un comentario con la línea `og:image`; actívala con tu dominio real.
- **Favicon:** `assets/favicon.svg`.
