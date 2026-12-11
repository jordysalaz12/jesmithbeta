/* ==========================================================
   CART: la bolsa de compras (se guarda en el navegador).
   Hay UNA línea por producto; los colores se acumulan dentro.
   Ejemplo de línea: { productId: "medias", variants: { Blanco: 3, Negro: 3 } }
   ========================================================== */
import { CART_STORAGE_KEY } from "./config.js";
import { getProduct } from "./data/products.js";
import { calcTotal } from "./pricing.js";

let items = load();
const listeners = [];

/* ---------- Guardado ---------- */

// Lee la bolsa guardada. Si está dañada o hay productos que ya no existen, los descarta.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(saved)
      ? saved.filter((i) => i && i.variants && getProduct(i.productId))
      : [];
  } catch {
    return [];
  }
}

// Guarda y avisa a quien esté escuchando (para redibujar la bolsa)
function save() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* sin almacenamiento disponible: la bolsa funciona solo en esta visita */
  }
  listeners.forEach((fn) => fn());
}

export const onCartChange = (fn) => listeners.push(fn);

/* ---------- Consultas ---------- */

export const getItems = () => items;

// Unidades de una línea (suma de todos sus colores)
export const itemQty = (item) =>
  Object.values(item.variants).reduce((a, b) => a + b, 0);

export const totalUnits = () => items.reduce((s, i) => s + itemQty(i), 0);

// Total de una línea, aplicando las ofertas del producto
export const lineTotal = (item) =>
  calcTotal(getProduct(item.productId).pricing, itemQty(item));

export const cartTotal = () => items.reduce((s, i) => s + lineTotal(i), 0);

// "Blanco: 3, Negro: 3"
export const variantsText = (item) =>
  Object.entries(item.variants)
    .filter(([, qty]) => qty > 0)
    .map(([name, qty]) => `${name}: ${qty}`)
    .join(", ");

/* ---------- Cambios ---------- */

// Agrega colores a la bolsa; si el producto ya estaba, suma las cantidades
export function addItem(productId, variants) {
  const clean = Object.fromEntries(
    Object.entries(variants).filter(([, qty]) => qty > 0),
  );
  const existing = items.find((i) => i.productId === productId);
  if (existing) {
    for (const [name, qty] of Object.entries(clean)) {
      existing.variants[name] = (existing.variants[name] || 0) + qty;
    }
  } else {
    items.push({ productId, variants: clean });
  }
  save();
}

export function removeItem(productId) {
  items = items.filter((i) => i.productId !== productId);
  save();
}

export function clearCart() {
  items = [];
  save();
}
