/* ==========================================================
   UI: elementos fijos de la página (bolsa, formulario de
   pedido, menú, buscador) y sus eventos.
   ========================================================== */
import { BRAND, BUSINESS_HOURS, SOCIAL } from "./config.js";
import { track } from "./analytics.js";
import { getProduct } from "./data/products.js";
import {
  getItems, itemQty, lineTotal, variantsText, totalUnits, cartTotal,
  removeItem, clearCart,
} from "./cart.js";
import { openWhatsApp, orderMessage } from "./whatsapp.js";
import { $, money, plural, toast } from "./utils.js";

/* ---------- Bolsa (cajón lateral) ---------- */

export function openCart() {
  $("overlay").classList.remove("hidden");
  $("cartDrawer").classList.add("open");
}

export function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("overlay").classList.add("hidden");
}

// Dibuja una línea de la bolsa
function cartLine(item) {
  const p = getProduct(item.productId);
  return `<div class="cart-line">
    <img src="${p.image}" alt="">
    <div>
      <h3>${p.name}</h3>
      <p>${variantsText(item)}</p>
      <p>${plural(itemQty(item), p.unit)}</p>
      <button class="remove" data-remove="${item.productId}">Eliminar</button>
    </div>
    <strong style="font-size:11px">${money(lineTotal(item))}</strong>
  </div>`;
}

// Redibuja contador, subtotal y líneas. Se llama cada vez que cambia la bolsa.
export function renderCart() {
  $("cartCount").textContent = totalUnits();
  $("cartSubtotal").textContent = money(cartTotal());
  const items = getItems();
  $("cartItems").innerHTML = items.length
    ? items.map(cartLine).join("")
    : `<div class="empty-state"><h3>Tu bolsa está vacía.</h3><p>Descubre tus básicos favoritos.</p><a class="plain-link" href="#categoria/medias">Explorar medias →</a></div>`;
}

/* ---------- Formulario de pedido (modal) ---------- */

function openCheckout() {
  if (!getItems().length) return toast("Tu bolsa está vacía.");
  closeCart();
  $("checkoutModal").classList.remove("hidden");
  $("overlay").classList.remove("hidden");
}

function closeCheckout() {
  $("checkoutModal").classList.add("hidden");
  $("overlay").classList.add("hidden");
}

// Cierra todo lo que esté abierto (clic fuera o tecla Escape)
function closeAll() {
  closeCart();
  closeCheckout();
}

// Envía el pedido a WhatsApp. La bolsa solo se vacía si WhatsApp realmente se abrió.
function submitOrder(event) {
  event.preventDefault();
  const items = getItems();
  if (!items.length) {
    toast("Tu bolsa está vacía.");
    return closeCheckout();
  }
  const customer = Object.fromEntries(new FormData(event.target));
  const value = cartTotal();
  if (openWhatsApp(orderMessage(items, customer))) {
    track("send_order", { value });
    clearCart();
    event.target.reset();
    closeCheckout();
    toast("Pedido enviado a WhatsApp.");
  } else {
    toast("No se pudo abrir WhatsApp. Permite las ventanas emergentes e inténtalo otra vez.");
  }
}

/* ---------- Eventos globales ---------- */

export function initUI() {
  // Bolsa
  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("continueShopping").addEventListener("click", closeCart);
  $("overlay").addEventListener("click", closeAll);
  $("cartItems").addEventListener("click", (e) => {
    const remove = e.target.closest("[data-remove]");
    if (remove) removeItem(remove.dataset.remove);
    else if (e.target.closest("a")) closeCart(); // enlace "Explorar medias"
  });

  // Pedido
  $("checkoutOpen").addEventListener("click", openCheckout);
  $("checkoutClose").addEventListener("click", closeCheckout);
  $("checkoutForm").addEventListener("submit", submitOrder);

  // Tecla Escape cierra bolsa y formulario
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  // Menú móvil
  $("mobileMenu").addEventListener("click", () => $("mainNav").classList.toggle("open"));

  // Buscador
  const go = () => {
    const q = $("searchInput").value.trim();
    if (q) location.hash = "buscar/" + encodeURIComponent(q);
  };
  $("searchToggle").addEventListener("click", () => $("searchBar").classList.toggle("hidden"));
  $("searchGo").addEventListener("click", go);
  $("searchInput").addEventListener("keydown", (e) => e.key === "Enter" && go());

  // Horario y redes en el footer (solo si los llenaste en config.js)
  const links = Object.entries(SOCIAL).filter(([, url]) => url);
  $("footerExtra").innerHTML =
    (BUSINESS_HOURS ? `<p>${BUSINESS_HOURS}</p>` : "") +
    links.map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener">${name}</a>`).join("");

  // Botón flotante de WhatsApp
  $("waFloat").addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp(`Hola ${BRAND.name}, quisiera información sobre sus productos.`);
  });

  // Enlace de WhatsApp del footer
  $("footerWhats").addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp(`Hola, quisiera información sobre los productos ${BRAND.name}.`);
  });

  // Tarjetas de producto: abrir con clic o con Enter (teclado)
  const openCard = (e) => {
    const card = e.target.closest("[data-product]");
    if (card && !e.target.closest("a")) location.hash = `producto/${card.dataset.product}`;
  };
  document.addEventListener("click", openCard);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("[data-product]")) openCard(e);
  });
}
