/* ==========================================================
   UTILS: funciones pequeñas que se usan en toda la tienda.
   ========================================================== */
import { CURRENCY } from "./config.js";

// Atajo para buscar un elemento por su id
export const $ = (id) => document.getElementById(id);

// Formatea un número como precio: 36 → "S/ 36.00"
export const money = (n) => `${CURRENCY} ${Number(n).toFixed(2)}`;

// "1 par" / "6 pares": recibe el número y [singular, plural]
export const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;

// Escapa texto del usuario antes de meterlo en HTML (evita inyección de código)
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

// Mensaje flotante breve en la parte inferior
export function toast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  document.body.append(el);
  setTimeout(() => el.remove(), 2300);
}
