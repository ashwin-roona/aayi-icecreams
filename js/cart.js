/* ===== CART MANAGEMENT ===== */
let cart = JSON.parse(localStorage.getItem('miljoCart') || '[]');
let promoDiscount = 0;
let deliveryFee = 2.99;
let currentQv = null;
let currentQvQty = 1;
let currentQvSize = 'small';

const PROMOS = { 'MILJO10': 10, 'BERRY20': 20, 'SWEET15': 15 };

function saveCart() {
  localStorage.setItem('miljoCart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty = 1, size = 'medium') {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty, size, name: product.name, price: product.price, img: product.img, flavor: product.flavor });
  }
  saveCart();
  showToast(`${product.name} added to cart! 🍦`);
  animateCartIcon();
}

function removeFromCart(productId, size) {
  cart = cart.filter(i => !(i.id === productId && i.size === size));
  saveCart();
}

function updateCartQty(productId, size, delta) {
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
}

function getCartSubtotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getCartTotal() {
  const sub = getCartSubtotal();
  const disc = (sub * promoDiscount) / 100;
  return Math.max(0, sub + deliveryFee - disc);
}

function applyPromo() {
  const code = (document.getElementById('promoCode')?.value || '').trim().toUpperCase();
  if (PROMOS[code]) {
    promoDiscount = PROMOS[code];
    showToast(`Promo applied! ${promoDiscount}% off 🎉`);
    updateSummaryUI();
  } else {
    showToast('Invalid promo code');
  }
}

function updateDelivery(fee, type) {
  deliveryFee = fee;
  updateSummaryUI();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('visible', count > 0);
  }
  const itemCountEl = document.getElementById('cartItemCount');
  if (itemCountEl) itemCountEl.textContent = `(${count})`;

  renderCartSidebar();
  updateSummaryUI();
}

function renderCartSidebar() {
  const list = document.getElementById('cartItemsList');
  const empty = document.getElementById('cartEmpty');
  const footer = document.getElementById('cartFooter');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '';
    list.appendChild(empty || document.createElement('div'));
    if (empty) empty.style.display = 'block';
    if (footer) footer.style.display = 'none';
    return;
  }

  if (empty) empty.style.display = 'none';
  if (footer) footer.style.display = 'block';

  const itemsHtml = cart.map(item => `
    <div class="cart-item" id="sideItem-${item.id}-${item.size}">
      <div style="font-size:2.8rem; width:70px; text-align:center; flex-shrink:0;">${getEmojiImg(item.flavor)}</div>
      <div class="cart-item-info">
        <h6>${item.name}</h6>
        <span>${item.size}</span>
        <div class="cart-item-qty">
          <button class="cart-qty-btn" onclick="updateCartQty(${item.id},'${item.size}',-1)">-</button>
          <span>${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateCartQty(${item.id},'${item.size}',1)">+</button>
        </div>
      </div>
      <div class="d-flex flex-column align-items-end gap-2">
        <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id},'${item.size}')">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>`).join('');

  list.innerHTML = itemsHtml + (empty ? empty.outerHTML.replace('style="display:block"','style="display:none"') : '');

  const total = document.getElementById('cartTotal');
  if (total) total.textContent = `$${getCartTotal().toFixed(2)}`;
}

function updateSummaryUI() {
  const sub = getCartSubtotal();
  const disc = (sub * promoDiscount) / 100;
  const total = getCartTotal();

  const fields = {
    summarySubtotal: `$${sub.toFixed(2)}`,
    summaryDelivery: deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`,
    summaryDiscount: `-$${disc.toFixed(2)}`,
    summaryTotal: `$${total.toFixed(2)}`,
    s2Subtotal: `$${sub.toFixed(2)}`,
    s2Delivery: deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`,
    s2Discount: `-$${disc.toFixed(2)}`,
    s2Total: `$${total.toFixed(2)}`,
    s3Subtotal: `$${sub.toFixed(2)}`,
    s3Delivery: deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`,
    s3Discount: `-$${disc.toFixed(2)}`,
    s3Total: `$${total.toFixed(2)}`
  };
  Object.entries(fields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

function openCart() {
  document.getElementById('cartSidebar')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('active');
  document.documentElement.style.overflowY = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('active');
  document.documentElement.style.overflowY = '';
}

function animateCartIcon() {
  const icon = document.getElementById('cartToggle');
  if (!icon) return;
  icon.style.transform = 'scale(1.3)';
  setTimeout(() => icon.style.transform = '', 300);
}

function showToast(msg) {
  const el = document.getElementById('miljoToast');
  const msgEl = document.getElementById('toastMsg');
  if (!el || !msgEl) return;
  msgEl.textContent = msg;
  const toast = bootstrap.Toast.getOrCreateInstance(el, { delay: 2500 });
  toast.show();
}

function filterProducts(flavor) {
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === flavor);
  });
  document.querySelectorAll('#productsGrid [data-flavor]').forEach(card => {
    const match = flavor === 'all' || card.dataset.flavor === flavor;
    if (match) {
      card.classList.remove('hidden');
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
      }
    } else {
      card.classList.add('hidden');
    }
  });
  document.querySelectorAll('.cat-card').forEach(c => {
    c.classList.toggle('active', c.dataset.flavor === flavor);
  });
}

function getProductColor(flavor) {
  return { berry:'#6B0AC9', choco:'#4A1942', mango:'#FF9800', vanilla:'#F5A623', caramel:'#C97B2A', mint:'#00BFA5' }[flavor] || '#6B0AC9';
}

function toggleWishlist(productId, btn) {
  const icon = btn.querySelector('i');
  icon.classList.toggle('far');
  icon.classList.toggle('fas');
  icon.style.color = icon.classList.contains('fas') ? '#e040fb' : '';
  showToast(icon.classList.contains('fas') ? 'Added to wishlist ❤️' : 'Removed from wishlist');
}

let currentModal = null;

function openQuickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  currentModal = p;
  currentQvQty = 1;
  currentQvSize = 'small';

  document.getElementById('qvTag').textContent = p.tag;
  document.getElementById('qvName').textContent = p.name;
  document.getElementById('qvRating').innerHTML = `${buildStars(p.rating)} <span>(${p.reviews} reviews)</span>`;
  document.getElementById('qvDesc').textContent = p.desc;
  document.getElementById('qvPrice').textContent = `$${p.price.toFixed(2)}`;
  document.getElementById('qvQty').textContent = 1;

  const imgWrap = document.getElementById('qvImgWrap');
  if (imgWrap) {
    imgWrap.style.background = `linear-gradient(135deg, ${getProductColor(p.flavor)}25, ${getProductColor(p.flavor)}10)`;
  }
  const emojiEl = document.getElementById('qvEmoji');
  if (emojiEl) emojiEl.innerHTML = getIceCreamSVG(p);

  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.size-btn')?.classList.add('active');

  new bootstrap.Modal(document.getElementById('quickViewModal')).show();
}

function selectSize(btn, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentQvSize = size;
}

function changeQty(delta) {
  currentQvQty = Math.max(1, currentQvQty + delta);
  document.getElementById('qvQty').textContent = currentQvQty;
}

function addFromModal() {
  if (!currentModal) return;
  addToCart(currentModal.id, currentQvQty, currentQvSize);
  bootstrap.Modal.getInstance(document.getElementById('quickViewModal'))?.hide();
  setTimeout(openCart, 400);
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('cartToggle');
  if (toggle) toggle.addEventListener('click', openCart);
  updateCartUI();
});
