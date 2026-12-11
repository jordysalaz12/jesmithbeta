/* ==========================================================
   VISTA: Resultados de búsqueda.
   El texto buscado se "escapa" porque viene de la URL.
   ========================================================== */
import { PRODUCTS } from "../data/products.js";
import { esc } from "../utils.js";
import { productCard } from "./productCard.js";

export function renderSearch(app, query) {
  const q = query.toLowerCase();
  const list = PRODUCTS.filter((p) =>
    `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q),
  );

  app.innerHTML = `
  <section class="category-page">
    <div class="breadcrumbs"><a href="#inicio">Inicio</a> / Búsqueda</div>
    <span class="eyebrow">RESULTADOS</span>
    <h1 class="page-title">Buscaste: ${esc(query)}</h1>
    <div class="product-grid" style="margin-top:30px">
      ${list.length ? list.map(productCard).join("") : '<p class="muted">No encontramos productos con ese nombre.</p>'}
    </div>
  </section>`;
}
