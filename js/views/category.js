/* ==========================================================
   VISTA: Categoría (Medias, Boxers, Bibidís).
   ========================================================== */
import { BRAND } from "../config.js";
import { getCategory } from "../data/categories.js";
import { PRODUCTS } from "../data/products.js";
import { productCard } from "./productCard.js";
import { renderHome } from "./home.js";

export function renderCategory(app, id) {
  const c = getCategory(id);
  if (!c) return renderHome(app);
  const list = PRODUCTS.filter((p) => p.category === id);

  app.innerHTML = `
  <section class="category-page">
    <div class="breadcrumbs"><a href="#inicio">Inicio</a> / ${c.name}</div>
    <div class="category-banner">
      <div><span class="eyebrow">CATÁLOGO ${BRAND.name}</span><h1 class="page-title">${c.name}</h1></div>
      <p>${c.description}</p>
    </div>
    <div class="section-head">
      <div><span class="eyebrow">DISPONIBLES</span><h2>${c.subtitle}</h2></div>
      <p>${list.length} ${list.length === 1 ? "producto" : "productos"}</p>
    </div>
    <div class="product-grid">${list.map(productCard).join("")}</div>
  </section>`;
}
