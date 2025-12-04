// Script para menú, smooth scroll y carrito de pedidos (persistente en localStorage)
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    const toggleNav = () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('is-open');
    };
    hamburger.addEventListener('click', toggleNav);
    // Permitir apertura con Enter o Space para accesibilidad
    hamburger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleNav();
      }
    });
  }

  // Smooth scroll para anchors internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ----------------- Carrito ----------------- */
  const CART_KEY = 'ebs_cart_v1';
  let cart = {}; // { id: { name, price, qty } }

  const cartToggle = document.querySelector('.cart-toggle');
  const cartPanel = document.querySelector('.cart-panel');
  const cartCountEl = document.querySelector('.cart-count');
  const cartItemsEl = document.querySelector('.cart-items');
  const cartTotalEl = document.querySelector('.cart-total');
  const cartCloseBtn = document.querySelector('.cart-close');
  const cartClearBtn = document.querySelector('.cart-clear');
  const cartCheckoutBtn = document.querySelector('.cart-checkout');

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      cart = raw ? JSON.parse(raw) : {};
    } catch (e) {
      cart = {};
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function formatPrice(n) {
    return `$${n} MXN`;
  }

  function updateCartCount() {
    const totalQty = Object.values(cart).reduce((s, it) => s + it.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalQty;
  }

  function renderCart() {
    if (!cartItemsEl || !cartTotalEl) return;
    cartItemsEl.innerHTML = '';
    let total = 0;
    Object.keys(cart).forEach(id => {
      const it = cart[id];
      total += it.price * it.qty;

      const li = document.createElement('li');
      li.className = 'cart-item';
      li.dataset.id = id;
      li.innerHTML = `
        <div class="item-info">
          <div class="item-name">${escapeHtml(it.name)}</div>
          <div class="item-price">${formatPrice(it.price)}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-decrease" aria-label="Disminuir cantidad">-</button>
          <span class="qty">${it.qty}</span>
          <button class="qty-increase" aria-label="Aumentar cantidad">+</button>
        </div>
      `;
      cartItemsEl.appendChild(li);
    });
    cartTotalEl.textContent = formatPrice(total);
    updateCartCount();
    saveCart();
  }

  function addItem(name, price) {
    // id generado simple a partir del name
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (!cart[id]) cart[id] = { name, price: Number(price), qty: 0 };
    cart[id].qty += 1;
    renderCart();
    openCart();
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    renderCart();
  }

  function clearCart() {
    cart = {};
    renderCart();
  }

  function openCart() {
    if (!cartPanel) return;
    cartPanel.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    if (!cartPanel) return;
    cartPanel.setAttribute('aria-hidden', 'true');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (s) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s];
    });
  }

  // Inicializar carrito desde storage
  loadCart();
  renderCart();

  // Evento: click en botones "+" de cada tarjeta del menú
  document.querySelectorAll('.menu-card .btn-small').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.menu-card');
      if (!card) return;
      const name = card.dataset.name || (card.querySelector('h3') && card.querySelector('h3').textContent.trim()) || 'Producto';
      const price = Number(card.dataset.price || card.querySelector('.price') && card.querySelector('.price').textContent.replace(/[^0-9.]/g, '') || 0);
      addItem(name, price);
    });
  });

  // Delegación eventos dentro del panel del carrito
  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const li = btn.closest('.cart-item');
      if (!li) return;
      const id = li.dataset.id;
      if (btn.classList.contains('qty-increase')) {
        changeQty(id, 1);
      } else if (btn.classList.contains('qty-decrease')) {
        changeQty(id, -1);
      }
    });
  }

  // Abrir/cerrar carrito
  if (cartToggle) {
    cartToggle.addEventListener('click', () => {
      const hidden = cartPanel && cartPanel.getAttribute('aria-hidden') === 'false';
      if (hidden) closeCart(); else openCart();
    });
    cartToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cartToggle.click();
      }
    });
  }

  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartClearBtn) cartClearBtn.addEventListener('click', () => { clearCart(); });
  if (cartCheckoutBtn) cartCheckoutBtn.addEventListener('click', () => {
    // Simulación de checkout: mostrar total, vaciar carrito y cerrar panel
    const total = Object.values(cart).reduce((s, it) => s + it.price * it.qty, 0);
    if (total === 0) {
      alert('Tu carrito está vacío. Agrega algún pedido.');
      return;
    }
    // Mensaje de confirmación (puedes reemplazar por un modal más adelante)
    alert(`Total a pagar: ${formatPrice(total)}\nGracias por tu pedido. El carrito se vaciará ahora.`);
    // Vaciar y cerrar
    clearCart();
    closeCart();
  });
});

// Cerrar menú cuando se hace click en un enlace (útil en móvil)
document.addEventListener('click', function (e) {
  const nav = document.querySelector('.nav-links');
  if (!nav) return;
  if (e.target.matches('.nav-links a')) {
    nav.classList.remove('open');
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) hamburger.classList.remove('is-open');
  }
});
