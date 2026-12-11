/* ==========================================================
   VISTA: Ficha de producto (colores, cantidades, total).
   Los precios salen de pricing.js; aquí no hay números fijos.
   ========================================================== */
import { PRODUCTS, getProduct } from "../data/products.js";
import { getCategory } from "../data/categories.js";
import { calcTotal, offerHint } from "../pricing.js";
import { addItem } from "../cart.js";
import { inquiryMessage, openWhatsApp } from "../whatsapp.js";
import { openCart } from "../ui.js";
import { $, money, plural, toast } from "../utils.js";
import { track } from "../analytics.js";
import { productCard } from "./productCard.js";
import { renderHome } from "./home.js";

// HTML de la página (los colores se dibujan aparte en drawColors)
function template(p) {
  const images = p.images?.length ? p.images : [p.image];
  const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3);

  return `
  <section class="product-page">
    <div class="breadcrumbs"><a href="#inicio">Inicio</a> / <a href="#categoria/${p.category}">${getCategory(p.category).name}</a> / ${p.name}</div>
    <div class="product-layout">
      <div>
        <div class="gallery-main"><img id="mainProductImage" src="${images[0]}" alt="${p.name}"></div>
        <div class="gallery-thumbs">
          ${images.map((src, i) => `<button data-img="${src}"><img src="${src}" alt="Vista ${i + 1}"></button>`).join("")}
        </div>
      </div>
      <div class="detail-copy">
        <span class="eyebrow">${p.tag}</span>
        <h1>${p.name}</h1>
        <div class="detail-price">${p.priceDetail}</div>
        <p class="detail-desc">${p.description}</p>
        ${p.specs?.length ? `<ul class="specs">${p.specs.map((s) => `<li>${s}</li>`).join("")}</ul>` : ""}
        ${p.sizes ? `<span class="option-label">TALLA</span>
        <div class="mode-switch" id="sizeOptions">${p.sizes.map((s, i) => `<button data-size="${s}" class="${i === 0 ? "active" : ""}">${s}</button>`).join("")}</div>` : ""}
        <span class="option-label">ELIGE TUS COLORES</span>
        <div id="colorOptions"></div>
        <p class="selection-note" id="selectionList"></p>
        <p class="selection-note" id="selectionNote"></p>
        <div class="detail-total"><span id="selectionSummary"></span><strong id="selectionTotal"></strong></div>
        <div class="detail-actions">
          <button class="btn btn-dark full" id="addToCart">Agregar a la bolsa <span>＋</span></button>
          <button class="secondary-btn" id="buyNow" title="Consultar por WhatsApp" aria-label="Consultar por WhatsApp">↗</button>
        </div>
        <p class="notice">El envío no se cobra en esta página. Confirmaremos contigo el costo según tu distrito o agencia de destino.</p>
      </div>
    </div>
  </section>
  <section class="section related">
    <div class="section-head"><div><span class="eyebrow">SIGUE EXPLORANDO</span><h2>También puede interesarte.</h2></div></div>
    <div class="product-grid">${related.map(productCard).join("")}</div>
  </section>`;
}

export function renderProduct(app, id) {
  const p = getProduct(id);
  if (!p) return renderHome(app);

  // Cantidad elegida por variante. Sin tallas: { Blanco: 2 }. Con tallas: { "Negro · M": 2 }
  const selection = {};
  let size = p.sizes?.[0] ?? null; // talla activa (solo productos con tallas)
  const keyOf = (color) => (size ? `${color} · ${size}` : color);
  const qtyOf = () => Object.values(selection).reduce((a, b) => a + b, 0);

  app.innerHTML = template(p);

  // Redibuja filas de colores, total, aviso de oferta y estado del botón
  function refresh() {
    $("colorOptions").innerHTML = p.colors
      .map(
        (c) => `<div class="color-row">
          <span class="color-name">${c}</span>
          <div class="color-controls">
            <button class="qty-btn" data-color="${c}" data-delta="-1" aria-label="Quitar ${c}">−</button>
            <span class="qty-value">${selection[keyOf(c)] || 0}</span>
            <button class="qty-btn" data-color="${c}" data-delta="1" aria-label="Agregar ${c}">＋</button>
          </div>
        </div>`,
      )
      .join("") +
      (p.outOfStock || [])
        .map((c) => `<div class="color-row is-off"><span class="color-name">${c}</span><span class="stock-off">No disponible por ahora</span></div>`)
        .join("");

    const qty = qtyOf();
    $("selectionSummary").textContent = `Tu selección: ${plural(qty, p.unit)}`;
    const chosen = Object.entries(selection).filter(([, n]) => n > 0);
    $("selectionList").textContent = p.sizes && chosen.length ? chosen.map(([k, n]) => `${k} ×${n}`).join("  ·  ") : "";
    $("selectionTotal").textContent = money(calcTotal(p.pricing, qty));
    $("selectionNote").textContent = offerHint(p, qty);
    $("addToCart").disabled = qty === 0;
    $("addToCart").style.opacity = qty === 0 ? ".45" : "1";
  }
  refresh();

  // Botones + / − de cada color
  $("colorOptions").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-color]");
    if (!btn) return;
    const key = keyOf(btn.dataset.color);
    selection[key] = Math.max(0, (selection[key] || 0) + Number(btn.dataset.delta));
    refresh();
  });

  // Selector de talla (solo boxers y bibidís)
  $("sizeOptions")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-size]");
    if (!btn) return;
    size = btn.dataset.size;
    document.querySelectorAll("#sizeOptions button").forEach((b) => b.classList.toggle("active", b === btn));
    refresh();
  });

  // Agregar a la bolsa
  $("addToCart").addEventListener("click", () => {
    if (!qtyOf()) return toast("Selecciona al menos una unidad.");
    addItem(p.id, selection);
    track("add_to_cart", { id: p.id, name: p.name, qty: qtyOf(), value: calcTotal(p.pricing, qtyOf()) });
    toast("Producto agregado a tu bolsa.");
    openCart();
  });

  // Consulta directa por WhatsApp
  $("buyNow").addEventListener("click", () => openWhatsApp(inquiryMessage(p)));

  // Cambiar foto principal al tocar una miniatura
  document.querySelectorAll(".gallery-thumbs button").forEach((b) =>
    b.addEventListener("click", () => ($("mainProductImage").src = b.dataset.img)),
  );
}
