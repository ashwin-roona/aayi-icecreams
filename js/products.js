/* ===== MILJO PRODUCTS DATA — 24 ITEMS ===== */
const PRODUCTS = [
  { id:1,  name:'Berry Burst',          flavor:'berry',   price:6.99, oldPrice:8.99, desc:'Mixed berries swirled into our signature slow-churned creamy base.', rating:4.9, reviews:128, badge:'bestseller', tag:'Berry',     emoji:'🫐' },
  { id:2,  name:'Choco Lava',           flavor:'choco',   price:7.49, oldPrice:null, desc:'Rich dark chocolate with a molten fudge swirl throughout.',          rating:4.8, reviews:95,  badge:'new',        tag:'Chocolate', emoji:'🍫' },
  { id:3,  name:'Mango Magic',          flavor:'mango',   price:5.99, oldPrice:null, desc:'Alphonso mango pulp churned into velvety tropical perfection.',       rating:4.7, reviews:74,  badge:null,         tag:'Mango',     emoji:'🥭' },
  { id:4,  name:'Vanilla Dream',        flavor:'vanilla', price:5.49, oldPrice:null, desc:'Classic Madagascar vanilla bean ice cream with a silky finish.',      rating:4.6, reviews:112, badge:null,         tag:'Vanilla',   emoji:'🍮' },
  { id:5,  name:'Strawberry Bliss',     flavor:'berry',   price:6.49, oldPrice:7.99, desc:'Fresh garden strawberries in every delightful creamy bite.',          rating:4.8, reviews:87,  badge:'sale',       tag:'Berry',     emoji:'🍓' },
  { id:6,  name:'Dark Choco Swirl',     flavor:'choco',   price:8.49, oldPrice:null, desc:'70% dark cacao single-origin chocolate with caramel ripple ribbons.', rating:4.9, reviews:63,  badge:'new',        tag:'Chocolate', emoji:'🍫' },
  { id:7,  name:'Mango Sorbet',         flavor:'mango',   price:4.99, oldPrice:null, desc:'Dairy-free mango sorbet — pure fruit, pure joy, zero guilt.',         rating:4.5, reviews:41,  badge:null,         tag:'Mango',     emoji:'🥭' },
  { id:8,  name:'French Vanilla',       flavor:'vanilla', price:6.29, oldPrice:7.49, desc:'Custard-style French vanilla with warm brown butter caramel notes.',  rating:4.7, reviews:98,  badge:'sale',       tag:'Vanilla',   emoji:'🍮' },
  { id:9,  name:'Blackberry Twist',     flavor:'berry',   price:7.29, oldPrice:null, desc:'Wild blackberries folded into lavender-infused cream.',               rating:4.8, reviews:52,  badge:'new',        tag:'Berry',     emoji:'🍇' },
  { id:10, name:'Choco Mint Chip',      flavor:'choco',   price:7.99, oldPrice:null, desc:'Cool peppermint meets rich chocolate chip crunch in every scoop.',    rating:4.6, reviews:79,  badge:null,         tag:'Chocolate', emoji:'🍫' },
  { id:11, name:'Mango Coconut',        flavor:'mango',   price:6.79, oldPrice:null, desc:'Tropical Alphonso mango meets toasted coconut cream.',                rating:4.9, reviews:34,  badge:'new',        tag:'Mango',     emoji:'🥥' },
  { id:12, name:'Vanilla Toffee',       flavor:'vanilla', price:7.19, oldPrice:8.49, desc:'Butter toffee brittle pieces in silky Madagascar vanilla gelato.',    rating:4.8, reviews:67,  badge:'bestseller', tag:'Vanilla',   emoji:'🍮' },
  { id:13, name:'Raspberry Ripple',     flavor:'berry',   price:6.89, oldPrice:null, desc:'Swirls of sharp raspberry coulis through cool vanilla cream.',        rating:4.7, reviews:88,  badge:null,         tag:'Berry',     emoji:'🫐' },
  { id:14, name:'Choco Hazelnut',       flavor:'choco',   price:8.99, oldPrice:null, desc:'Premium Piedmont hazelnuts folded through rich Belgian chocolate.',   rating:4.9, reviews:106, badge:'bestseller', tag:'Chocolate', emoji:'🍫' },
  { id:15, name:'Mango Passionfruit',   flavor:'mango',   price:7.49, oldPrice:null, desc:'Mango &amp; passionfruit duo — a tropical sunrise in every scoop.',   rating:4.8, reviews:45,  badge:'new',        tag:'Mango',     emoji:'🥭' },
  { id:16, name:'Vanilla Bean Royale',  flavor:'vanilla', price:7.99, oldPrice:9.49, desc:'Premium triple vanilla — bean, extract, and paste for depth.',        rating:4.9, reviews:78,  badge:'sale',       tag:'Vanilla',   emoji:'🍮' },
  { id:17, name:'Mixed Berry Sorbet',   flavor:'berry',   price:5.49, oldPrice:null, desc:'Dairy-free mixed berry sorbet with a zingy fresh tartness.',          rating:4.6, reviews:39,  badge:null,         tag:'Berry',     emoji:'🍓' },
  { id:18, name:'Triple Choco',         flavor:'choco',   price:9.49, oldPrice:null, desc:'White, milk, and dark chocolate layers in one epic scoop.',           rating:4.9, reviews:57,  badge:'new',        tag:'Chocolate', emoji:'🍫' },
  { id:19, name:'Alphonso Dream',       flavor:'mango',   price:8.29, oldPrice:null, desc:'100% premium Alphonso mango — as pure as it gets.',                  rating:4.9, reviews:62,  badge:'bestseller', tag:'Mango',     emoji:'🥭' },
  { id:20, name:'Salted Caramel',       flavor:'caramel', price:7.29, oldPrice:null, desc:'Brown butter caramel with a touch of Himalayan sea salt.',            rating:4.8, reviews:94,  badge:'bestseller', tag:'Caramel',   emoji:'🍯' },
  { id:21, name:'Caramel Pecan',        flavor:'caramel', price:8.19, oldPrice:null, desc:'Roasted pecans swirled through rich golden caramel cream.',           rating:4.7, reviews:51,  badge:null,         tag:'Caramel',   emoji:'🍯' },
  { id:22, name:'Mint Chocolate Chip',  flavor:'mint',    price:6.79, oldPrice:7.99, desc:'Fresh garden mint base loaded with dark chocolate chip chunks.',      rating:4.6, reviews:83,  badge:'sale',       tag:'Mint',      emoji:'🍃' },
  { id:23, name:'Mint Stracciatella',   flavor:'mint',    price:7.49, oldPrice:null, desc:'Italian-style mint gelato with chocolate shavings throughout.',       rating:4.8, reviews:46,  badge:'new',        tag:'Mint',      emoji:'🍃' },
  { id:24, name:'Pistachio Delight',    flavor:'vanilla', price:9.99, oldPrice:null, desc:'Sicilian pistachio paste in premium cream — a Mediterranean classic.',rating:4.9, reviews:72,  badge:'bestseller', tag:'Pistachio', emoji:'🟢' }
];

const BESTSELLER_IDS = [1, 6, 12, 14, 19, 20];
const FEATURED_IDS   = [1, 2, 3, 4, 5, 6, 7, 8];

/* ---- Premium SVG Ice Cream Illustrations ---- */
function _berryToppings() {
  return `<path d="M88,78 Q95,70 102,78 Q109,86 116,78" fill="none" stroke="#3D0A7A" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M76,90 Q83,83 90,90" fill="none" stroke="#5A0A96" stroke-width="2" stroke-linecap="round"/>
    <circle cx="70" cy="118" r="4.5" fill="#2D0860"/><circle cx="66" cy="132" r="3.2" fill="#4A0A8C"/>
    <circle cx="94" cy="112" r="5" fill="#2D0860"/><circle cx="86" cy="126" r="3.5" fill="#4A0A8C" opacity="0.75"/>
    <circle cx="71" cy="117" r="1.2" fill="rgba(255,255,255,0.9)"/><circle cx="95" cy="111" r="1.1" fill="rgba(255,255,255,0.9)"/>`;
}
function _chocoToppings() {
  return `<path d="M70,80 Q78,70 86,80 Q94,90 102,80 Q108,72 114,80" fill="none" stroke="#1A0A03" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M62,94 Q70,86 78,94 Q85,100 91,94" fill="none" stroke="#2D1507" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="72" cy="116" rx="5.5" ry="3" fill="#100603" transform="rotate(-15,72,116)"/>
    <ellipse cx="90" cy="108" rx="4.5" ry="2.8" fill="#100603" transform="rotate(12,90,108)"/>
    <ellipse cx="82" cy="130" rx="5" ry="2.8" fill="#1A0A03" transform="rotate(-5,82,130)"/>
    <ellipse cx="100" cy="120" rx="3.8" ry="2.2" fill="#100603" transform="rotate(22,100,120)"/>`;
}
function _mangoToppings() {
  return `<path d="M90,73 C97,65 112,70 109,81 C107,88 95,86 90,73 Z" fill="#FFB300" opacity="0.9"/>
    <path d="M92,76 C97,69 109,73 107,81 C105,86 95,84 92,76 Z" fill="#FFD54F" opacity="0.7"/>
    <line x1="95" y1="74" x2="106" y2="80" stroke="#FF8F00" stroke-width="1"/>
    <circle cx="74" cy="120" r="4" fill="#E65100" opacity="0.65"/>
    <circle cx="97" cy="112" r="3.5" fill="#FF8F00" opacity="0.55"/>
    <path d="M78,88 Q85,80 92,88" fill="none" stroke="#FF8F00" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M70,97 Q75,90 80,97" fill="none" stroke="#FFB300" stroke-width="2" stroke-linecap="round"/>`;
}
function _vanillaToppings() {
  return `<line x1="66" y1="113" x2="73" y2="117" stroke="#7A6245" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="80" y1="106" x2="86" y2="110" stroke="#8B7355" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="76" y1="126" x2="82" y2="130" stroke="#7A6245" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="93" y1="116" x2="98" y2="119" stroke="#8B7355" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="68" y1="128" x2="73" y2="132" stroke="#7A6245" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="88" y1="120" x2="92" y2="124" stroke="#7A6245" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M84,76 Q92,68 98,78 Q103,86 94,89" fill="none" stroke="#C97B2A" stroke-width="2.8" stroke-linecap="round"/>`;
}
function _caramelToppings() {
  return `<path d="M68,80 Q78,68 88,80 Q98,92 108,80 Q114,72 120,80" fill="none" stroke="#6B3A0A" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M64,95 Q74,85 84,95" fill="none" stroke="#7A4A12" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M86,87 L86,97" stroke="#6B3A0A" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M100,82 L100,93" stroke="#7A4A12" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="72" y="118" width="3.5" height="3.5" rx="0.6" fill="rgba(255,255,255,0.85)" transform="rotate(15,72,118)"/>
    <rect x="90" y="110" width="3" height="3" rx="0.6" fill="rgba(255,255,255,0.85)" transform="rotate(-10,90,110)"/>
    <rect x="80" y="130" width="3.5" height="3.5" rx="0.6" fill="rgba(255,255,255,0.75)" transform="rotate(25,80,130)"/>`;
}
function _mintToppings() {
  return `<path d="M93,72 C101,65 115,70 111,81 C109,88 96,86 93,72 Z" fill="#00695C" opacity="0.85"/>
    <path d="M95,75 C101,69 112,73 109,81 C107,87 96,84 95,75 Z" fill="#00897B" opacity="0.65"/>
    <line x1="97" y1="75" x2="108" y2="81" stroke="#004D40" stroke-width="0.9"/>
    <ellipse cx="70" cy="118" rx="5.5" ry="3" fill="#100603" transform="rotate(-10,70,118)"/>
    <ellipse cx="90" cy="110" rx="4.5" ry="2.8" fill="#100603" transform="rotate(16,90,110)"/>
    <ellipse cx="80" cy="132" rx="5" ry="2.8" fill="#1A0A03" transform="rotate(-5,80,132)"/>
    <ellipse cx="98" cy="123" rx="3.8" ry="2.2" fill="#100603" transform="rotate(20,98,123)"/>`;
}

function getIceCreamSVG(product) {
  const id = product.id;
  const cfg = {
    berry:   { l:'#D4A8F5', m:'#8B2FC9', d:'#40087A', cup:'#E8D0F5', cup2:'#C4A0E0', toppings:_berryToppings() },
    choco:   { l:'#9B6B3A', m:'#5C2D0E', d:'#2D1507', cup:'#D4A574', cup2:'#B88050', toppings:_chocoToppings() },
    mango:   { l:'#FFE082', m:'#FF9800', d:'#E65100', cup:'#FFE0A3', cup2:'#FFBB56', toppings:_mangoToppings() },
    vanilla: { l:'#FFF5CC', m:'#F0D878', d:'#C4A030', cup:'#FFF0C8', cup2:'#EED870', toppings:_vanillaToppings() },
    caramel: { l:'#FFD97D', m:'#C97B2A', d:'#7A4B12', cup:'#F0D090', cup2:'#D4A850', toppings:_caramelToppings() },
    mint:    { l:'#A8ECD4', m:'#00BFA5', d:'#006D5B', cup:'#C8F5EA', cup2:'#80D8C8', toppings:_mintToppings() },
  };
  const c = cfg[product.flavor] || cfg.vanilla;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" width="200" height="260">
  <defs>
    <radialGradient id="sg${id}" cx="32%" cy="26%" r="72%">
      <stop offset="0%" stop-color="${c.l}"/><stop offset="52%" stop-color="${c.m}"/><stop offset="100%" stop-color="${c.d}"/>
    </radialGradient>
    <radialGradient id="sg2${id}" cx="36%" cy="28%" r="68%">
      <stop offset="0%" stop-color="${c.l}"/><stop offset="58%" stop-color="${c.m}"/><stop offset="100%" stop-color="${c.d}"/>
    </radialGradient>
    <radialGradient id="sh${id}" cx="38%" cy="28%" r="48%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.72)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
    <radialGradient id="sh2${id}" cx="35%" cy="28%" r="45%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.4)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
    <radialGradient id="sdw${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(0,0,0,0.22)"/><stop offset="100%" stop-color="rgba(0,0,0,0)"/>
    </radialGradient>
    <linearGradient id="cup${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${c.cup2}"/><stop offset="45%" stop-color="rgba(255,255,255,0.55)"/><stop offset="100%" stop-color="${c.cup2}"/>
    </linearGradient>
    <filter id="blur${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
    <filter id="softblur${id}"><feGaussianBlur stdDeviation="1.2"/></filter>
  </defs>
  <!-- Ground shadow -->
  <ellipse cx="100" cy="252" rx="54" ry="7" fill="url(#sdw${id})" filter="url(#blur${id})"/>
  <!-- Cup body -->
  <path d="M60,182 L50,242 L150,242 L140,182 Z" fill="${c.cup}"/>
  <path d="M60,182 L50,242 L150,242 L140,182 Z" fill="url(#cup${id})" opacity="0.75"/>
  <line x1="79" y1="182" x2="71" y2="242" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>
  <line x1="100" y1="182" x2="100" y2="242" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>
  <line x1="121" y1="182" x2="129" y2="242" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>
  <!-- Cup rim -->
  <ellipse cx="100" cy="182" rx="40" ry="10" fill="${c.cup}"/>
  <ellipse cx="100" cy="180" rx="38" ry="7.5" fill="rgba(255,255,255,0.4)"/>
  <!-- Brand on cup -->
  <text x="100" y="214" text-anchor="middle" fill="rgba(80,40,0,0.35)" font-size="7.5" font-family="'Playfair Display',serif" font-weight="700" letter-spacing="2">MILJO</text>
  <text x="100" y="222" text-anchor="middle" fill="rgba(80,40,0,0.2)" font-size="5" font-family="sans-serif" letter-spacing="1">ICE CREAMS</text>
  <!-- Back scoop (right) -->
  <circle cx="120" cy="126" r="42" fill="url(#sg2${id})"/>
  <circle cx="108" cy="110" r="5" fill="rgba(255,255,255,0.07)"/>
  <circle cx="130" cy="118" r="3.5" fill="rgba(255,255,255,0.06)"/>
  <circle cx="118" cy="138" r="5.5" fill="rgba(0,0,0,0.06)"/>
  <!-- Front scoop (main) -->
  <circle cx="84" cy="134" r="55" fill="url(#sg${id})"/>
  <circle cx="66" cy="115" r="6.5" fill="rgba(255,255,255,0.07)"/>
  <circle cx="97" cy="110" r="4.5" fill="rgba(255,255,255,0.06)"/>
  <circle cx="72" cy="146" r="8" fill="rgba(0,0,0,0.05)"/>
  <circle cx="102" cy="140" r="5.5" fill="rgba(0,0,0,0.04)"/>
  <!-- Toppings -->
  ${c.toppings}
  <!-- Main scoop shine -->
  <ellipse cx="66" cy="110" rx="26" ry="18" fill="url(#sh${id})" transform="rotate(-28,66,110)"/>
  <!-- Back scoop shine -->
  <ellipse cx="108" cy="108" rx="16" ry="11" fill="url(#sh2${id})" transform="rotate(-22,108,108)"/>
</svg>`;
}

/* ---- Helpers ---- */
function buildStars(rating) {
  const full = Math.floor(rating);
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (rating % 1 >= 0.5) s += '½';
  return s;
}

function getBadgeHtml(badge) {
  if (!badge) return '';
  const cls = { bestseller:'bestseller-badge', new:'new-badge', sale:'sale-badge' };
  const lbl = { bestseller:'Best Seller', new:'NEW', sale:'SALE' };
  return `<div class="product-badge ${cls[badge]}">${lbl[badge]}</div>`;
}

function getEmojiImg(flavor) {
  const map = { berry:'🫐', choco:'🍫', mango:'🥭', vanilla:'🍮', caramel:'🍯', mint:'🍃' };
  return map[flavor] || '🍦';
}

function createProductCard(product, animated = true) {
  const oldPriceHtml = product.oldPrice
    ? `<span class="product-price-old">$${product.oldPrice.toFixed(2)}</span>` : '';
  const delay = animated ? `data-aos-delay="${(product.id % 4) * 100}"` : '';

  return `
    <div class="col-sm-6 col-md-4 col-lg-3"
         data-aos="${animated ? 'fade-up' : ''}" ${delay}
         data-flavor="${product.flavor}"
         data-id="${product.id}"
         data-price="${product.price}"
         data-rating="${product.rating}"
         data-name="${product.name}">
      <div class="product-card" onclick="openQuickView(${product.id})">
        <div class="product-card-img" style="background:linear-gradient(135deg,hsl(${getHue(product.flavor)},60%,96%),hsl(${getHue(product.flavor)},40%,98%))">
          ${getBadgeHtml(product.badge)}
          <div class="product-actions">
            <button class="product-action-btn" onclick="event.stopPropagation();addToCart(${product.id})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
            <button class="product-action-btn" onclick="event.stopPropagation();openQuickView(${product.id})" title="Quick View"><i class="fas fa-eye"></i></button>
            <button class="product-action-btn" onclick="event.stopPropagation();toggleWishlist(${product.id},this)" title="Wishlist"><i class="far fa-heart"></i></button>
          </div>
          <div class="prod-svg">${getIceCreamSVG(product)}</div>
        </div>
        <div class="product-card-body">
          <div class="product-rating">${buildStars(product.rating)} <span>(${product.reviews})</span></div>
          <h5>${product.name}</h5>
          <p class="product-desc">${product.desc.replace(/&amp;/g,'&')}</p>
          <div class="product-footer">
            <div><span class="product-price">$${product.price.toFixed(2)}</span>${oldPriceHtml}</div>
            <button class="btn-add" onclick="event.stopPropagation();addToCart(${product.id})"><i class="fas fa-plus"></i></button>
          </div>
        </div>
      </div>
    </div>`;
}

function getHue(flavor) {
  return { berry:270, choco:20, mango:40, vanilla:45, caramel:38, mint:160 }[flavor] || 270;
}

/* ---- Page-level render helpers (used on index.html) ---- */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const items = PRODUCTS.filter(p => FEATURED_IDS.includes(p.id));
  grid.innerHTML = items.map(p => createProductCard(p)).join('');
}

function renderBestsellers() {
  const grid = document.getElementById('bestsellerGrid');
  if (!grid) return;
  const items = PRODUCTS.filter(p => BESTSELLER_IDS.includes(p.id));
  grid.innerHTML = items.map(p => createProductCard(p)).join('');
}

/* ---- Search helper ---- */
function searchProducts(query) {
  const container = document.getElementById('searchResults');
  if (!container) return;
  if (!query || query.length < 2) { container.innerHTML = ''; return; }
  const q = query.toLowerCase();
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.flavor.toLowerCase().includes(q) ||
    p.tag.toLowerCase().includes(q)
  ).slice(0, 8);
  container.innerHTML = results.map(p =>
    `<div class="sr-item" onclick="addToCart(${p.id});closeSearch()">
      ${p.emoji || getEmojiImg(p.flavor)} ${p.name} — $${p.price.toFixed(2)}
    </div>`
  ).join('') || '<div class="sr-item" style="cursor:default;opacity:0.5">No results found</div>';
}

/* ---- Filter (works on both pages) ---- */
function filterProducts(flavor) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === flavor || (flavor === 'all' && b.dataset.filter === 'all')));
  document.querySelectorAll('[data-flavor]').forEach(card => {
    const match = flavor === 'all' || flavor === 'new' || card.dataset.flavor === flavor;
    const isNew = flavor === 'new' ? !card.querySelector('.product-badge.new-badge') : false;
    if (match && !isNew) {
      card.classList.remove('hidden');
      if (typeof gsap !== 'undefined') gsap.fromTo(card, { opacity:0, y:18 }, { opacity:1, y:0, duration:0.4, ease:'power2.out' });
    } else {
      card.classList.add('hidden');
    }
  });
  const visible = document.querySelectorAll('[data-flavor]:not(.hidden)').length;
  const noResults = document.getElementById('noResults');
  if (noResults) noResults.style.display = visible === 0 ? 'flex' : 'none';
  document.querySelectorAll('.cat-card').forEach(c => c.classList.toggle('active', c.dataset.flavor === flavor));
  const countEl = document.getElementById('productsCount');
  if (countEl) countEl.innerHTML = `Showing <strong>${visible}</strong> products`;
}
