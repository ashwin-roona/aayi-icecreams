/* ===== CHECKOUT JS ===== */
let currentStep = 1;
let orderDeliveryFee = 2.99;
let orderPromoDiscount = 0;

/* ---- Step navigation ---- */
function goToStep(step) {
  if (step === 2 && cart.length === 0) {
    showCheckoutToast('Add items to your cart first!');
    return;
  }
  gsap.to(`#step${currentStep}`, {
    opacity: 0, x: -30, duration: 0.3, ease: 'power2.in',
    onComplete: () => {
      document.getElementById(`step${currentStep}`).style.display = 'none';
      currentStep = step;
      const next = document.getElementById(step === 'success' ? 'stepSuccess' : `step${step}`);
      if (!next) return;
      next.style.display = 'block';
      gsap.from(next, { opacity: 0, x: 30, duration: 0.4, ease: 'power2.out' });
      updateStepNav(step);
      if (step === 2) renderMiniItems('checkoutMiniItems');
      if (step === 3) {
        renderMiniItems('checkoutFinalItems');
        setTimeout(initCardScene, 100);
      }
    }
  });
}

function updateStepNav(step) {
  [1, 2, 3].forEach(s => {
    const nav = document.getElementById(`stepNav${s}`);
    if (!nav) return;
    nav.classList.toggle('active', s === step);
    nav.classList.toggle('completed', s < step);
  });
}

/* ---- Render checkout cart items ---- */
function renderCheckoutCart() {
  const container = document.getElementById('checkoutCartItems');
  const empty = document.getElementById('checkoutEmpty');
  if (!container) return;

  if (cart.length === 0) {
    if (empty) empty.style.display = 'block';
    return;
  }
  if (empty) empty.style.display = 'none';

  container.innerHTML = cart.map(item => `
    <div class="checkout-cart-item">
      <div style="font-size:4rem;width:90px;text-align:center;flex-shrink:0;">${getEmojiImg(item.flavor)}</div>
      <div class="checkout-item-info">
        <h6>${item.name}</h6>
        <small>${item.size} size</small>
        <div class="checkout-item-qty">
          <button class="co-qty-btn" onclick="checkoutUpdateQty(${item.id},'${item.size}',-1)">-</button>
          <span class="co-qty-val" id="coQty-${item.id}-${item.size}">${item.qty}</span>
          <button class="co-qty-btn" onclick="checkoutUpdateQty(${item.id},'${item.size}',1)">+</button>
        </div>
      </div>
      <div class="d-flex flex-column align-items-end gap-2">
        <span class="checkout-item-price" id="coPrice-${item.id}-${item.size}">$${(item.price * item.qty).toFixed(2)}</span>
        <button class="checkout-item-remove" onclick="checkoutRemove(${item.id},'${item.size}')">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>`).join('');

  updateCheckoutSummary();
}

function checkoutUpdateQty(id, size, delta) {
  updateCartQty(id, size, delta);
  const item = cart.find(i => i.id === id && i.size === size);
  if (item) {
    const qtyEl = document.getElementById(`coQty-${id}-${size}`);
    const priceEl = document.getElementById(`coPrice-${id}-${size}`);
    if (qtyEl) qtyEl.textContent = item.qty;
    if (priceEl) priceEl.textContent = `$${(item.price * item.qty).toFixed(2)}`;
  }
  updateCheckoutSummary();
}

function checkoutRemove(id, size) {
  removeFromCart(id, size);
  renderCheckoutCart();
}

function updateCheckoutSummary() {
  const sub = getCartSubtotal();
  const disc = (sub * orderPromoDiscount) / 100;
  const total = sub + orderDeliveryFee - disc;

  ['summarySubtotal','s2Subtotal','s3Subtotal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `$${sub.toFixed(2)}`;
  });
  ['summaryDelivery','s2Delivery','s3Delivery'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = orderDeliveryFee === 0 ? 'Free' : `$${orderDeliveryFee.toFixed(2)}`;
  });
  ['summaryDiscount','s2Discount','s3Discount'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `-$${disc.toFixed(2)}`;
  });
  ['summaryTotal','s2Total','s3Total'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `$${Math.max(0, total).toFixed(2)}`;
  });
}

function renderMiniItems(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = cart.map(item => `
    <div class="mini-item">
      <div style="font-size:2rem;width:50px;text-align:center;">${getEmojiImg(item.flavor)}</div>
      <div class="mini-item-info">
        ${item.name}
        <small>${item.size} × ${item.qty}</small>
      </div>
      <span class="mini-item-price">$${(item.price * item.qty).toFixed(2)}</span>
    </div>`).join('');
  updateCheckoutSummary();
}

/* ---- Delivery update ---- */
function updateDelivery(fee, type) {
  orderDeliveryFee = fee;
  updateCheckoutSummary();
}

/* ---- Promo (checkout page) ---- */
function applyPromo() {
  const PROMOS = { 'MILJO10': 10, 'BERRY20': 20, 'SWEET15': 15 };
  const code = (document.getElementById('promoCode')?.value || '').trim().toUpperCase();
  if (PROMOS[code]) {
    orderPromoDiscount = PROMOS[code];
    showCheckoutToast(`Promo applied! ${orderPromoDiscount}% off 🎉`);
    updateCheckoutSummary();
  } else {
    showCheckoutToast('Invalid promo code');
  }
}

/* ---- Details form validation & continue ---- */
function submitDetailsAndContinue() {
  const required = ['firstName','lastName','email','phone','address','city','zip'];
  let valid = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (!el.value.trim()) {
      el.style.borderColor = '#f44336';
      gsap.to(el, { x: -6, duration: 0.08, yoyo: true, repeat: 5, ease: 'power2.inOut',
        onComplete: () => { el.style.borderColor = ''; gsap.to(el, {x:0}); } });
      valid = false;
    } else {
      el.style.borderColor = '#00BFA5';
    }
  });
  if (valid) goToStep(3);
}

/* ---- Payment methods ---- */
function selectPayMethod(btn, method) {
  document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  ['payCardForm','payPaypalForm','payAppleForm','payCryptoForm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const map = { card: 'payCardForm', paypal: 'payPaypalForm', apple: 'payAppleForm', crypto: 'payCryptoForm' };
  const target = document.getElementById(map[method]);
  if (target) {
    target.style.display = 'block';
    gsap.from(target, { opacity: 0, y: 15, duration: 0.4, ease: 'power2.out' });
  }
}

/* ---- Credit card live updates ---- */
function formatCardNum(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
  const display = document.getElementById('ccDisplayNum');
  if (display) display.textContent = (input.value || '').padEnd(19, '·').replace(/ /g, ' ') || '•••• •••• •••• ••••';
  updateCardLogo(v);
}

function updateCardDisplay() {
  const name = document.getElementById('cardName')?.value || '';
  const display = document.getElementById('ccDisplayName');
  if (display) display.textContent = name.toUpperCase() || 'YOUR NAME';
}

function formatExpiry(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2,4);
  input.value = v;
  const display = document.getElementById('ccDisplayExp');
  if (display) display.textContent = input.value || 'MM/YY';
}

function updateCvv(input) {
  const display = document.getElementById('ccDisplayCvv');
  if (display) display.textContent = input.value || '•••';
}

function flipCard(flip) {
  document.getElementById('creditCard3D')?.classList.toggle('flipped', flip);
}

function updateCardLogo(number) {
  const logo = document.querySelector('.cc-logo i');
  if (!logo) return;
  if (number.startsWith('4')) logo.className = 'fab fa-cc-visa';
  else if (number.startsWith('5')) logo.className = 'fab fa-cc-mastercard';
  else if (number.startsWith('3')) logo.className = 'fab fa-cc-amex';
  else logo.className = 'fas fa-credit-card';
}

/* ---- Apple Pay mock ---- */
function processApplePay() {
  showCheckoutToast('Processing Apple Pay... 🍎');
  setTimeout(() => placeOrder(), 1500);
}

/* ---- Place order ---- */
function placeOrder() {
  const btn = document.querySelector('.btn-place-order');
  if (!btn) return;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
  btn.disabled = true;

  setTimeout(() => {
    const orderId = 'MLJ-' + String(Math.floor(Math.random()*90000)+10000);
    const orderIdEl = document.getElementById('orderIdDisplay');
    if (orderIdEl) orderIdEl.textContent = orderId;
    cart = [];
    localStorage.setItem('miljoCart', '[]');
    gsap.to(`#step${currentStep}`, {
      opacity: 0, scale: 0.95, duration: 0.4, ease: 'power2.in',
      onComplete: () => {
        document.getElementById(`step${currentStep}`).style.display = 'none';
        const success = document.getElementById('stepSuccess');
        if (!success) return;
        success.style.display = 'block';
        gsap.from(success, { opacity: 0, scale: 0.9, duration: 0.6, ease: 'back.out(1.5)' });
        initSuccessScene();
        gsap.from('.track-step', {
          opacity: 0, y: 20, stagger: 0.2, duration: 0.5, delay: 0.5, ease: 'back.out(1.5)'
        });
      }
    });
  }, 2000);
}

/* ---- Toast for checkout ---- */
function showCheckoutToast(msg) {
  const existing = document.getElementById('coToast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'coToast';
  toast.style.cssText = `
    position:fixed; bottom:20px; right:20px; z-index:9999;
    background:var(--text-dark); color:#fff;
    padding:14px 24px; border-radius:12px;
    font-weight:700; font-size:0.9rem;
    box-shadow:0 10px 40px rgba(0,0,0,0.3);
    animation: slideUp 0.3s ease;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 2500);
}

/* ---- Init checkout ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderCheckoutCart();
  updateCheckoutSummary();
  gsap.from('.checkout-main', { opacity: 0, duration: 0.6, ease: 'power2.out' });
  gsap.from('.step-title', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out', delay: 0.2 });
});
