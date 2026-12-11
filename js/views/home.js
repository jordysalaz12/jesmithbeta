/* ==========================================================
   VISTA: Inicio. Cada sección es una función para ubicar
   rápido el texto que quieres cambiar.
   ========================================================== */
import { BRAND } from "../config.js";
import { CATEGORIES } from "../data/categories.js";
import { PRODUCTS } from "../data/products.js";
import { FAQ } from "../data/faq.js";
import { REVIEWS } from "../data/reviews.js";
import { offerSummary } from "../pricing.js";
import { esc } from "../utils.js";
import { productCard } from "./productCard.js";

const hero = () => `
<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow">${BRAND.name} · ${BRAND.subtitle}</span>
    <h1>Menos, pero<br><em>mejor elegido.</em></h1>
    <p>Medias, boxers y bibidís para acompañarte todos los días. Arma tu pedido en minutos y recíbelo coordinado por WhatsApp.</p>
    <div class="hero-actions">
      <a class="btn btn-dark" href="#categoria/medias">Explorar colección →</a>
      <a class="plain-link" href="#entregas">Cómo comprar</a>
    </div>
  </div>
  <div>
    <div class="hero-image" role="img" aria-label="Fotografía de prendas básicas"></div>
    <div class="hero-caption">COLECCIÓN ESENCIAL / ${BRAND.name}</div>
  </div>
</section>`;

const trustStrip = () => `
<div class="trust-strip">
  <div><b>01</b> Atención directa y personalizada</div>
  <div><b>02</b> Yape · Plin · Efectivo</div>
  <div><b>03</b> Envíos a Lima y provincias</div>
</div>`;

const categories = () => `
<section class="section">
  <div class="section-head">
    <div><span class="eyebrow">DESCUBRE ${BRAND.name}</span><h2>Compra por categoría.</h2></div>
    <p>Encuentra lo que necesitas<br>sin complicaciones.</p>
  </div>
  <div class="category-grid">
    ${CATEGORIES.map((c) => `
    <a class="category-card" href="#categoria/${c.id}">
      <img src="${c.image}" alt="${c.name}" loading="lazy">
      <div class="category-copy"><span>VER COLECCIÓN ↗</span><h3>${c.name}</h3><p>${c.subtitle}</p></div>
    </a>`).join("")}
  </div>
</section>`;

const offers = () => `
<section class="section">
  <div class="section-head">
    <div><span class="eyebrow">AHORRA MÁS</span><h2>Ofertas por cantidad.</h2></div>
    <p>El total se calcula solo<br>al elegir tus cantidades.</p>
  </div>
  <div class="delivery-info">
    ${PRODUCTS.map((p) => `<article><b>${p.tag}</b><h3>${p.name}</h3><p>${offerSummary(p)}</p><a class="plain-link" href="#producto/${p.id}">Ver producto →</a></article>`).join("")}
  </div>
</section>`;

// Solo aparece si hay reseñas en js/data/reviews.js
const reviews = () =>
  REVIEWS.length
    ? `<section class="section">
  <div class="section-head"><div><span class="eyebrow">CLIENTES</span><h2>Lo que dicen de nosotros.</h2></div></div>
  <div class="delivery-info">
    ${REVIEWS.map((r) => `<article><p>“${esc(r.text)}”</p><h3>${esc(r.name)}${r.place ? ` · ${esc(r.place)}` : ""}</h3></article>`).join("")}
  </div>
</section>`
    : "";

const faq = () => `
<section class="section faq" id="preguntas">
  <div class="section-head"><div><span class="eyebrow">AYUDA</span><h2>Preguntas frecuentes.</h2></div></div>
  ${FAQ.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
</section>`;

const favorites = () => `
<section class="section">
  <div class="section-head">
    <div><span class="eyebrow">SELECCIÓN ${BRAND.name}</span><h2>Favoritos de la tienda.</h2></div>
    <a class="plain-link" href="#categoria/medias">Ver catálogo completo →</a>
  </div>
  <div class="product-grid">${PRODUCTS.map(productCard).join("")}</div>
</section>`;

const story = () => `
<section class="section story">
  <img src="assets/img/medias-detalles.jpg" alt="Detalles de las medias: puño elástico, tejido respirable y ajuste cómodo">
  <div>
    <span class="eyebrow">COMPRA A TU MANERA</span>
    <h2>Lo esencial<br>está en los detalles.</h2>
    <p>Selecciona colores, combina cantidades y arma tu pedido. Nosotros confirmamos disponibilidad y coordinamos contigo la entrega.</p>
    <a class="btn btn-dark" href="#categoria/medias">Elegir mis básicos →</a>
  </div>
</section>`;

const howToBuy = () => `
<section class="section" id="entregas">
  <div class="section-head"><div><span class="eyebrow">FÁCIL Y DIRECTO</span><h2>¿Cómo comprar?</h2></div></div>
  <div class="delivery-info">
    <article><b>01</b><h3>Elige tus productos</h3><p>Explora categorías, selecciona colores y cantidades y agrégalos a tu bolsa.</p></article>
    <article><b>02</b><h3>Envía tu pedido</h3><p>Completa tus datos y recibe el resumen de compra directamente en WhatsApp.</p></article>
    <article><b>03</b><h3>Coordinamos la entrega</h3><p>Delivery gratis en Los Olivos. Otros destinos y provincias: costo por confirmar según dirección o agencia.</p></article>
  </div>
</section>`;

export function renderHome(app) {
  app.innerHTML = [hero(), trustStrip(), categories(), offers(), favorites(), reviews(), story(), howToBuy(), faq()].join("");
}
