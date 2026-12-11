/* ==========================================================
   ROUTER: decide qué vista mostrar según el # de la URL.
     #inicio           → inicio
     #categoria/medias → categoría
     #producto/medias  → ficha de producto
     #buscar/texto     → búsqueda
     #entregas         → inicio, bajando a "¿Cómo comprar?"
   ========================================================== */
import { renderHome } from "./views/home.js";
import { renderCategory } from "./views/category.js";
import { renderProduct } from "./views/product.js";
import { renderSearch } from "./views/search.js";
import { BRAND } from "./config.js";
import { getProduct } from "./data/products.js";
import { getCategory } from "./data/categories.js";
import { trackPage } from "./analytics.js";

// Decodifica el parámetro de la URL sin romperse con textos mal formados
function readParam(parts) {
  const raw = parts.join("/");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

// Título de la pestaña (ayuda a Google y a quien comparte el enlace)
function pageTitle(route, param) {
  const base = `${BRAND.name} ${BRAND.subtitle}`;
  const name = route === "producto" ? getProduct(param)?.name : route === "categoria" ? getCategory(param)?.name : null;
  return name ? `${name} · ${BRAND.name}` : base;
}

export function startRouter(app, onNavigate = () => {}) {
  function render() {
    const [route, ...rest] = location.hash.replace(/^#/, "").split("/");
    const param = readParam(rest);

    if (route === "categoria") renderCategory(app, param);
    else if (route === "producto") renderProduct(app, param);
    else if (route === "buscar") renderSearch(app, param);
    else renderHome(app);

    if (route === "entregas") document.getElementById("entregas")?.scrollIntoView();
    else window.scrollTo(0, 0);
    document.title = pageTitle(route, param);
    trackPage();
    onNavigate();
  }

  window.addEventListener("hashchange", render);
  render();
}
