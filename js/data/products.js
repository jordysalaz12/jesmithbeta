/* ==========================================================
   PRODUCTOS: EDITA ESTE ARCHIVO para cambiar productos,
   precios, textos y fotografías. Es la única fuente de precios.

   Campos principales
   - id / category: identificadores (category = id de la categoría)
   - unit:          [singular, plural] para los textos ("par", "pares")
   - colors:        opciones que el cliente puede repartir
   - pricing:       reglas de precio (ver js/pricing.js), una de dos:
       • bulk:   { minQty, unitPrice }  → desde N unidades baja el precio
       • bundle: { size, price }        → cada grupo de N sale a un precio fijo
     y siempre "unitPrice" (precio por unidad suelta).
   - priceLabel:    texto corto en las tarjetas
   - priceDetail:   texto de precios en la ficha del producto
   - note:          línea pequeña bajo el nombre en las tarjetas
   - outOfStock:    colores sin stock (se ven tachados y no se pueden elegir)
   - sizes:         tallas disponibles (si no existe, el producto no pide talla)
   - specs:         lista corta de características que se muestra en la ficha
   - image/images:  fotos (archivos en assets/img/). "image" es la principal;
                    "images" son las de la galería de la ficha.
   ========================================================== */

export const PRODUCTS = [
  {
    id: "medias",
    category: "medias",
    name: "Medias tobilleras",
    unit: ["par", "pares"],
    pricing: { unitPrice: 10, bulk: { minQty: 6, unitPrice: 6 } },
    priceLabel: "Desde S/ 6 el par",
    priceDetail: "Por par S/ 10 · Desde 6 pares S/ 6 cada uno (pack x6: S/ 36)",
    description:
      "Medias tobilleras para uso diario. Compra por par o llévate desde 6 pares a precio especial. Combina blanco, negro y plomo.",
    tag: "MÁS PEDIDO",
    note: "Colores: blanco, negro y plomo",
    colors: ["Blanco", "Negro", "Plomo"],
    image:
      "assets/img/medias-pack.jpg",
    images: [
      "assets/img/medias-pack.jpg",
      "assets/img/medias-uso.jpg",
      "assets/img/medias-detalles.jpg",
      "assets/img/medias-refuerzo.jpg",
      "assets/img/medias-composicion.jpg",
    ],
    outOfStock: ["Azul oscuro"], // se muestra como "No disponible por ahora"
    specs: ["Marca Bransten", "90% algodón · 5% nylon · 5% elástico", "Talón y puntera reforzados", "Tejido respirable", "Talla estándar", "Producto peruano"],
  },
  {
    id: "boxers-boston",
    category: "boxers",
    name: "Boxers para hombre",
    unit: ["unidad", "unidades"],
    pricing: { unitPrice: 25, bundle: { size: 3, price: 60 } },
    priceLabel: "S/ 25 · Pack x3 S/ 60",
    priceDetail: "Unidad S/ 25 · Pack x3 S/ 60",
    description:
      "Boxers básicos para hombre. Consulta modelos, tallas y disponibilidad antes de confirmar tu pedido.",
    tag: "BÁSICOS",
    note: "Consulta disponibilidad y tallas",
    colors: ["Negro", "Plomo", "Azul"],
    sizes: ["M", "L", "XL"],
    image:
      "assets/img/boxer/boxertodos.webp",
      images: [
      "assets/img/boxer/boxertodos.webp",
      "assets/img/boxer/modelo1.webp",
      "assets/img/boxer/modelo2.webp",
      "assets/img/boxer/modelo3.webp",
    ],
  },
  {
    id: "bibidis",
    category: "bibidis",
    name: "Bibidís",
    unit: ["unidad", "unidades"],
    pricing: { unitPrice: 25, bundle: { size: 3, price: 60 } },
    priceLabel: "S/ 25 · Pack x3 S/ 60",
    priceDetail: "Unidad S/ 25 · Pack x3 S/ 60",
    description:
      "Prendas básicas para el día a día. Consulta colores, tallas y disponibilidad.",
    tag: "ESENCIALES",
    note: "Consulta disponibilidad y tallas",
    colors: ["Blanco", "Negro", "Plomo"],
    sizes: ["M", "L", "XL"],
    image:
      "assets/img/bibidis/bibidimuestra.webp",
    images: [
      "assets/img/bibidis/bibidimuestra.webp",
      "assets/img/bibidis/bibidi1.webp",
      "assets/img/bibidis/bibidi2.webp",
      "assets/img/bibidis/bibidi4.webp",
      "assets/img/bibidis/bibidi3.webp",
    ],  
  },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
