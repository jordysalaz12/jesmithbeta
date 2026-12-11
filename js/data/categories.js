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
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=85",
    description: "Revisa modelos disponibles y consulta tallas por WhatsApp.",
  },
  {
    id: "bibidis",
    name: "Bibidís",
    subtitle: "Una base para todos los días.",
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85",
    description: "Explora los básicos disponibles y consulta colores y tallas.",
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
