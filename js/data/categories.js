/* ==========================================================
   CATEGORÍAS: las 3 secciones del catálogo.
   "id" debe coincidir con el "category" de cada producto.
   ========================================================== */

export const CATEGORIES = [
  {
    id: "medias",
    name: "Medias",
    subtitle: "Comodidad en cada paso.",
    image: "assets/img/medias-pack.jpg",
    description:
      "Packs y pares individuales. Elige tus colores y arma tu combinación.",
  },
  {
    id: "boxers",
    name: "Boxers",
    subtitle: "Básicos que acompañan tu ritmo.",
    image:
      "assets/img/boxer/boxertodos.webp",
    description: "Revisa modelos disponibles y consulta tallas por WhatsApp.",
  },
  {
    id: "bibidis",
    name: "Bibidís",
    subtitle: "Una base para todos los días.",
    image:
      "assets/img/bibidis/bibidimuestra.webp",
    description: "Explora los básicos disponibles y consulta colores y tallas.",
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
