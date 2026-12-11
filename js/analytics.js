/* ==========================================================
   ANALYTICS: Meta Pixel y Google Analytics (opcionales).
   Solo se cargan si pones el ID en js/config.js.
   Eventos que registra: vista de página, agregar a la bolsa
   y envío del pedido por WhatsApp.
   ========================================================== */
import { ANALYTICS } from "./config.js";

function loadMetaPixel(id) {
  const fbq = (window.fbq = function () {
    fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
  });
  window._fbq = fbq;
  Object.assign(fbq, { push: fbq, loaded: true, version: "2.0", queue: [] });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(s);
  fbq("init", id);
}

function loadGoogle(id) {
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false });
}

export function initAnalytics() {
  if (ANALYTICS.metaPixelId) loadMetaPixel(ANALYTICS.metaPixelId);
  if (ANALYTICS.gaId) loadGoogle(ANALYTICS.gaId);
}

// Se llama en cada cambio de página (la tienda es de una sola página)
export function trackPage() {
  try {
    window.fbq?.("track", "PageView");
    window.gtag?.("event", "page_view", { page_location: location.href });
  } catch {}
}

// Eventos: "add_to_cart" y "send_order". data: { id, name, qty, value }
export function track(event, data = {}) {
  try {
    const meta = { add_to_cart: "AddToCart", send_order: "Lead" }[event];
    window.fbq?.("track", meta, {
      content_ids: data.id ? [data.id] : undefined,
      value: data.value,
      currency: "PEN",
    });
    window.gtag?.("event", event === "send_order" ? "generate_lead" : event, {
      value: data.value,
      currency: "PEN",
      items: data.id ? [{ item_id: data.id, item_name: data.name, quantity: data.qty }] : undefined,
    });
  } catch {}
}
