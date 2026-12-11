/* ==========================================================
   WHATSAPP: arma los mensajes y abre el chat.
   ========================================================== */
import { BRAND, WHATSAPP_NUMBER } from "./config.js";
import { getProduct } from "./data/products.js";
import { itemQty, lineTotal, variantsText, cartTotal } from "./cart.js";
import { money, plural } from "./utils.js";

// Abre WhatsApp con el mensaje listo. Devuelve false si el navegador bloqueó la ventana.
export function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  return Boolean(win);
}

// Consulta rápida por un producto (botón ↗ de la ficha)
export const inquiryMessage = (product) =>
  `Hola ${BRAND.name}, quisiera consultar por ${product.name}. ¿Me pueden confirmar disponibilidad y precio?`;

// Mensaje completo del pedido con productos y datos del cliente
export function orderMessage(items, customer) {
  const lines = items
    .map((item, i) => {
      const p = getProduct(item.productId);
      return `${i + 1}. ${p.name}\n   Detalle: ${variantsText(item)}\n   Cantidad: ${plural(itemQty(item), p.unit)}\n   Importe: ${money(lineTotal(item))}`;
    })
    .join("\n");

  return (
    `¡Hola ${BRAND.name}! Quiero realizar este pedido:\n\n${lines}\n\n` +
    `Subtotal referencial: ${money(cartTotal())}\n\n` +
    `DATOS DEL CLIENTE\n` +
    `Nombre: ${customer.name}\n` +
    `Celular: ${customer.phone}\n` +
    `Distrito/ciudad: ${customer.district}\n` +
    `Dirección/agencia: ${customer.address || "Por coordinar"}\n` +
    `Entrega: ${customer.delivery}\n` +
    `Nota: ${customer.note || "Sin nota"}\n\n` +
    `Por favor, confirmar disponibilidad, tallas y costo de envío. ¡Gracias!`
  );
}
