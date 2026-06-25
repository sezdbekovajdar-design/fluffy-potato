// ===== ДАННЫЕ ТОВАРОВ =====
const PRODUCTS = [
  {
    id: 'sku-0147',
    name: 'Aero X1',
    cat: 'audio',
    catLabel: 'Аудио',
    icon: '🎧',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80&fit=crop',
    price: 990,
    stock: 'В наличии',
    specs: ['Bluetooth 5.3', 'До 28ч от кейса', 'ANC активный'],
  },
  {
    id: 'sku-0212',
    name: 'Pulse Watch SE',
    cat: 'wearable',
    catLabel: 'Носимые',
    icon: '⌚',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop',
    price: 1490,
    stock: 'В наличии',
    specs: ['AMOLED 1.4"', 'IP68', 'До 9 дней автономно'],
  },
  {
    id: 'sku-0335',
    name: 'Keytron Mech 75',
    cat: 'input',
    catLabel: 'Периферия',
    icon: '⌨️',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80&fit=crop',
    price: 290,
    stock: '3 шт. на складе',
    specs: ['Hot-swap свитчи', 'RGB подсветка', 'USB-C съёмный'],
  },
  {
    id: 'sku-0418',
    name: 'Orbit Mouse Lite',
    cat: 'input',
    catLabel: 'Периферия',
    icon: '🖱️',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80&fit=crop',
    price: 190,
    stock: 'В наличии',
    specs: ['26000 DPI', '70ч на одном заряде', '79 г'],
  },
  {
    id: 'sku-0501',
    name: 'Halo Buds Mini',
    cat: 'audio',
    catLabel: 'Аудио',
    icon: '🎵',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500&q=80&fit=crop',
    price: 100,
    stock: 'В наличии',
    specs: ['Bluetooth 5.2', 'До 20ч от кейса', 'Влагозащита IPX4'],
  },
  {
    id: 'sku-0577',
    name: 'NovaBand Fit',
    cat: 'wearable',
    catLabel: 'Носимые',
    icon: '📿',
    image: 'https://images.unsplash.com/photo-1575311373937-aa1d8b3a4c5e?w=500&q=80&fit=crop',
    price: 290,
    stock: '5 шт. на складе',
    specs: ['Пульс 24/7', 'IP67', 'До 14 дней автономно'],
  },
  {
    id: 'sku-0640',
    name: 'IPhone 12 pro max',
    cat: 'mobile',
    catLabel: 'Мобильные',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80&fit=crop',
    price: 4990,
    stock: 'В наличии',
    specs: ['6.1" OLED 120Hz', '128 ГБ', 'Камера 50 Мп'],
  },
  {
    id: 'sku-0703',
    name: 'Adelya Tab Air',
    cat: 'mobile',
    catLabel: 'Мобильные',
    icon: '📟',
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&q=80&fit=crop',
    price: 38990,
    stock: '2 шт. на складе',
    specs: ['10.9" дисплей', '256 ГБ', 'Стилус в комплекте'],
  },
  {
    id: 'sku-0789',
    name: 'Drift Speaker GO',
    cat: 'audio',
    catLabel: 'Аудио',
    icon: '🔊',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80&fit=crop',
    price: 6290,
    stock: 'В наличии',
    specs: ['360° звук', 'IP67', 'До 16ч воспроизведения'],
  },
];

// ===== СОСТОЯНИЕ =====
let cart = []; // { id, qty }
let activeFilter = 'all';

// ===== УТИЛИТЫ =====
function formatPrice(n) {
  return n.toLocaleString('ru-RU') + ' ₸';
}

function findProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

// ===== РЕНДЕР КАТАЛОГА =====
function renderGrid() {
  const grid = document.getElementById('productGrid');
  const list = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.cat === activeFilter);

  grid.innerHTML = list.map(p => `
    <article class="product" data-id="${p.id}">
      <div class="product__media">
        <span class="product__sku">${p.id.toUpperCase()}</span>
        <span class="product__stock">${p.stock}</span>
        <img
          class="product__photo"
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.onerror=null;this.replaceWith(Object.assign(document.createElement('div'),{className:'product__fallback',textContent:'${p.icon}'}));"
        >
      </div>
      <div class="product__body">
        <span class="product__cat">${p.catLabel}</span>
        <h3 class="product__name">${p.name}</h3>
        <div class="product__specs">${p.specs.join('<br>')}</div>
        <div class="product__footer">
          <span class="product__price">${formatPrice(p.price)}</span>
          <button class="add-btn" data-id="${p.id}" aria-label="Добавить ${p.name} в корзину">+</button>
        </div>
      </div>
    </article>
  `).join('');
}

// ===== ФИЛЬТРЫ =====
document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  activeFilter = btn.dataset.filter;
  renderGrid();
});

// ===== ДОБАВЛЕНИЕ В КОРЗИНУ =====
document.getElementById('productGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  const id = btn.dataset.id;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  renderCart();
  updateCartCount();

  btn.classList.add('is-added');
  btn.textContent = '✓';
  setTimeout(() => {
    btn.classList.remove('is-added');
    btn.textContent = '+';
  }, 700);
});

// ===== РЕНДЕР КОРЗИНЫ =====
function renderCart() {
  const wrap = document.getElementById('cartItems');

  if (cart.length === 0) {
    wrap.innerHTML = '<p class="cart-empty">Корзина пока пуста</p>';
    document.getElementById('cartTotal').textContent = formatPrice(0);
    return;
  }

  let total = 0;
  wrap.innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    const sum = p.price * item.qty;
    total += sum;
    return `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item__icon">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${p.icon}'}));">
        </div>
        <div class="cart-item__info">
          <div class="cart-item__name">${p.name}</div>
          <div class="cart-item__price">${formatPrice(p.price)}</div>
        </div>
        <div class="cart-item__qty">
          <button class="qty-btn" data-action="dec" data-id="${p.id}" aria-label="Уменьшить количество">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${p.id}" aria-label="Увеличить количество">+</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('cartTotal').textContent = formatPrice(total);
}

document.getElementById('cartItems').addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;
  const id = btn.dataset.id;
  const item = cart.find(i => i.id === id);
  if (!item) return;

  if (btn.dataset.action === 'inc') {
    item.qty += 1;
  } else {
    item.qty -= 1;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
  }
  renderCart();
  updateCartCount();
});

function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = count;
}

// ===== ОТКРЫТИЕ / ЗАКРЫТИЕ КОРЗИНЫ =====
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
  cartPanel.classList.add('is-open');
  cartOverlay.classList.add('is-open');
}
function closeCart() {
  cartPanel.classList.remove('is-open');
  cartOverlay.classList.remove('is-open');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ===== ОФОРМЛЕНИЕ ЗАКАЗА =====
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Корзина пуста — добавьте что-нибудь из каталога.');
    return;
  }
  alert('Заказ оформлен! Это демо-магазин, реальная оплата здесь не подключена. Анан болсо Т бул аделянын ваюта ');
  cart = [];
  renderCart();
  updateCartCount();
  closeCart();
});

// ===== ИНИЦИАЛИЗАЦИЯ =====
const heroDevice = document.querySelector('.spec-card__device');
if (heroDevice) {
  heroDevice.style.backgroundImage = `url('${PRODUCTS[0].image}')`;
  heroDevice.style.backgroundSize = 'cover';
  heroDevice.style.backgroundPosition = 'center';
}

renderGrid();
renderCart();