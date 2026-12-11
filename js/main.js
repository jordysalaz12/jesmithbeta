/* ==========================================================
   MAIN: punto de entrada. Solo conecta las piezas.
   Orden: 1) bolsa  2) eventos  3) vistas según la URL
   ========================================================== */
import { onCartChange } from "./cart.js";
import { initUI, renderCart } from "./ui.js";
import { startRouter } from "./router.js";
import { initAnalytics } from "./analytics.js";
import { $ } from "./utils.js";

initAnalytics(); // solo hace algo si pusiste un ID en config.js
$("year").textContent = new Date().getFullYear();

onCartChange(renderCart); // redibuja la bolsa cada vez que cambia
renderCart();
initUI();
startRouter($("app"), () => $("mainNav").classList.remove("open"));
