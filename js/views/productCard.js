/* ==========================================================
   Tarjeta de producto: se reutiliza en inicio, categorías,
   búsqueda y "También puede interesarte".
   ========================================================== */

export function productCard(p) {
  return `<article class="product-card" data-product="${p.id}" tabindex="0" role="link" aria-label="Ver ${p.name}">
    <div class="product-image">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      ${p.images?.[1] ? `<img class="alt" src="${p.images[1]}" alt="" loading="lazy">` : ""}
      <span class="tag">${p.tag}</span>
    </div>
    <div class="product-meta">
      <h3>${p.name}</h3>
      <p>${p.note}</p>
      <span class="product-price">${p.priceLabel}</span>
    </div>
  </article>`;
}
