/* ==========================================================
   PRICING: reglas de precio. Aquí NO hay precios escritos;
   todo sale de "pricing" de cada producto (data/products.js).
   ========================================================== */
import { money } from "./utils.js";

/**
 * Calcula el total de una cantidad de unidades de un producto.
 *  - bulk:   desde minQty unidades, TODAS salen al precio rebajado.
 *            (ej. medias: 5 pares = 5×10, 6 pares = 6×6 = 36, 7 = 42)
 *  - bundle: cada grupo de "size" sale a "price"; el resto al precio unitario.
 *            (ej. boxers: 3 = 60, 4 = 60+25 = 85, 6 = 120)
 */
export function calcTotal(pricing, qty) {
  if (qty <= 0) return 0;
  if (pricing.bulk && qty >= pricing.bulk.minQty) {
    return qty * pricing.bulk.unitPrice;
  }
  if (pricing.bundle) {
    const { size, price } = pricing.bundle;
    return Math.floor(qty / size) * price + (qty % size) * pricing.unitPrice;
  }
  return qty * pricing.unitPrice;
}

/** Texto de ayuda que invita al cliente a aprovechar la oferta. */
export function offerHint(product, qty) {
  const { pricing, unit } = product;
  const [one, many] = unit;

  if (pricing.bulk) {
    const { minQty, unitPrice } = pricing.bulk;
    if (qty === 0) return `Desde ${minQty} ${many}, cada ${one} sale a ${money(unitPrice)}.`;
    if (qty < minQty) {
      const missing = minQty - qty;
      return `Agrega ${missing} ${missing === 1 ? one : many} más y cada ${one} baja a ${money(unitPrice)}.`;
    }
    return `Precio por volumen aplicado: ${money(unitPrice)} cada ${one}.`;
  }

  if (pricing.bundle) {
    const { size, price } = pricing.bundle;
    const saving = size * pricing.unitPrice - price;
    if (qty === 0) return `Pack de ${size} por ${money(price)} (ahorras ${money(saving)}).`;
    const rest = qty % size;
    if (rest === 0) return `Precio de pack aplicado: ${money(price)} cada ${size}.`;
    return `Agrega ${size - rest} más y completas un pack de ${size} por ${money(price)}.`;
  }
  return "";
}

/** Frase corta de la oferta de un producto (para la sección "Ofertas por cantidad"). */
export function offerSummary(product) {
  const { pricing, unit } = product;
  if (pricing.bulk) {
    return `Desde ${pricing.bulk.minQty} ${unit[1]}: ${money(pricing.bulk.unitPrice)} cada ${unit[0]}. Por ${unit[0]} suelto: ${money(pricing.unitPrice)}.`;
  }
  if (pricing.bundle) {
    return `Pack de ${pricing.bundle.size} por ${money(pricing.bundle.price)}. Por ${unit[0]}: ${money(pricing.unitPrice)}.`;
  }
  return `${money(pricing.unitPrice)} por ${unit[0]}.`;
}
