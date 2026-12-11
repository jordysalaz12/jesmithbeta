/* ==========================================================
   CONFIG: datos generales de la tienda.
   Aquí cambias tu número de WhatsApp y el nombre de la marca.
   ========================================================== */

// Marca (se usa en textos de la página y en los mensajes de WhatsApp)
export const BRAND = {
  name: "JESMITH",
  subtitle: "Underwear & Basics",
};

// Número de WhatsApp: código de país + número, sin +, espacios ni guiones.
export const WHATSAPP_NUMBER = "51959415624";

// Moneda que se muestra antes de cada precio
export const CURRENCY = "S/";

// Clave donde se guarda la bolsa en el navegador del cliente
export const CART_STORAGE_KEY = "jesmith_cart";

// Horario de atención (texto libre). Déjalo "" para ocultarlo. Ej.: "Lun a Sáb · 9:00 a 20:00"
export const BUSINESS_HOURS = "";

// Redes sociales: pega el enlace completo. Las que dejes "" no se muestran.
export const SOCIAL = {
  Facebook: "",
  Instagram: "",
  TikTok: "",
};

// Analítica (opcional). Pega tu ID para activarla; si queda "" no se carga nada.
//  - metaPixelId: ID numérico del Pixel de Meta (Facebook/Instagram)
//  - gaId: ID de Google Analytics 4, formato "G-XXXXXXXXXX"
export const ANALYTICS = {
  metaPixelId: "",
  gaId: "",
};
