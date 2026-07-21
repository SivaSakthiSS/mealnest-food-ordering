(function () {
  'use strict';

  const MENU_ITEMS = [
    { id: 1,  name: 'Margherita Pizza',     category: 'pizza',    price: 249, oldPrice: 299, rating: 4.6, emoji: '🍕', desc: 'Classic cheese & basil on a hand-tossed base.', badge: 'Bestseller' },
    { id: 2,  name: 'Farmhouse Pizza',      category: 'pizza',    price: 329, oldPrice: null, rating: 4.5, emoji: '🍕', desc: 'Loaded with capsicum, onion, tomato & mushroom.', badge: null },
    { id: 3,  name: 'Pepperoni Feast',      category: 'pizza',    price: 379, oldPrice: 420, rating: 4.7, emoji: '🍕', desc: 'Double pepperoni with mozzarella drizzle.', badge: 'Spicy' },
    { id: 4,  name: 'Classic Cheese Burger',category: 'burgers',  price: 149, oldPrice: null, rating: 4.4, emoji: '🍔', desc: 'Juicy patty, cheddar cheese & house sauce.', badge: null },
    { id: 5,  name: 'Double Smash Burger',  category: 'burgers',  price: 219, oldPrice: 249, rating: 4.8, emoji: '🍔', desc: 'Two smashed patties, caramelized onions.', badge: 'Bestseller' },
    { id: 6,  name: 'Crispy Veg Burger',    category: 'burgers',  price: 129, oldPrice: null, rating: 4.3, emoji: '🍔', desc: 'Crunchy veg patty with tangy mayo.', badge: null },
    { id: 7,  name: 'Hyderabadi Biryani',   category: 'biryani',  price: 259, oldPrice: 299, rating: 4.9, emoji: '🍛', desc: 'Fragrant basmati rice with tender chicken.', badge: 'Bestseller' },
    { id: 8,  name: 'Veg Dum Biryani',      category: 'biryani',  price: 199, oldPrice: null, rating: 4.4, emoji: '🍛', desc: 'Slow-cooked rice with mixed vegetables.', badge: null },
    { id: 9,  name: 'Mutton Biryani',       category: 'biryani',  price: 329, oldPrice: null, rating: 4.7, emoji: '🍛', desc: 'Rich, spiced rice with slow-cooked mutton.', badge: 'Spicy' },
    { id: 10, name: 'Chocolate Lava Cake',  category: 'desserts', price: 129, oldPrice: null, rating: 4.8, emoji: '🍰', desc: 'Warm cake with a gooey molten center.', badge: 'Bestseller' },
    { id: 11, name: 'Gulab Jamun (4pc)',    category: 'desserts', price: 99,  oldPrice: 120, rating: 4.5, emoji: '🍮', desc: 'Soft milk dumplings in rose sugar syrup.', badge: null },
    { id: 12, name: 'New York Cheesecake',  category: 'desserts', price: 179, oldPrice: null, rating: 4.6, emoji: '🍰', desc: 'Creamy baked cheesecake, berry compote.', badge: null },
    { id: 13, name: 'Cold Coffee',          category: 'drinks',   price: 99,  oldPrice: null, rating: 4.3, emoji: '🥤', desc: 'Chilled coffee blended with rich cream.', badge: null },
    { id: 14, name: 'Fresh Mango Shake',    category: 'drinks',   price: 119, oldPrice: null, rating: 4.6, emoji: '🥭', desc: 'Seasonal mangoes blended with cold milk.', badge: 'Bestseller' },
    { id: 15, name: 'Masala Lemonade',      category: 'drinks',   price: 79,  oldPrice: null, rating: 4.2, emoji: '🍋', desc: 'Zesty lemon soda with a spiced twist.', badge: null },
  ];

  const FEATURED_IDS = [1, 5, 7, 10];

  let cart = {};

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const findItem = (id) => MENU_ITEMS.find((i) => i.id === Number(id));
  const formatPrice = (n) => `₹${n}`;

  function showToast(message, icon = 'fa-circle-check') {
    const toast = $('#toast');
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> ${message}`;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function renderFoodCard(item, delay = 0) {
    const badgeHtml = item.badge
      ? `<span class="food-badge">${item.badge}</span>`
      : '';
    const oldPriceHtml = item.oldPrice
      ? `<small>${formatPrice(item.oldPrice)}</small>`
      : '';

    return `
      <article class="food-card reveal" style="transition-delay:${delay}ms" data-id="${item.id}" data-category="${item.category}">
        <div class="food-card-media">
          ${badgeHtml}
          <button class="food-fav" aria-label="Add to favorites" data-fav="${item.id}"><i class="fa-regular fa-heart"></i></button>
          <span>${item.emoji}</span>
        </div>
        <div class="food-card-body">
          <div class="food-card-top">
            <h4>${item.name}</h4>
            <span class="food-rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
          </div>
          <p class="food-desc">${item.desc}</p>
          <div class="food-card-bottom">
            <span class="food-price">${formatPrice(item.price)} ${oldPriceHtml}</span>
            <button class="add-cart-btn" data-add="${item.id}">
              <i class="fa-solid fa-plus"></i> Add
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeatured() {
    const grid = $('#featuredGrid');
    grid.innerHTML = FEATURED_IDS.map((id, i) => renderFoodCard(findItem(id), i * 80)).join('');
  }

  function renderMenu(filter = 'all') {
    const grid = $('#menuGrid');
    const items = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === filter);
    grid.innerHTML = items.map((item, i) => renderFoodCard(item, i * 60)).join('');
    observeReveals();
  }

  function addToCart(id, btn) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    showToast(`${findItem(id).name} added to cart`, 'fa-cart-plus');

    if (btn) {
      btn.classList.add('added');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
      setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = original;
      }, 1200);
    }
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    updateCartUI();
  }

  function removeFromCart(id) {
    delete cart[id];
    updateCartUI();
  }

  function cartCount() {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  }

  function cartTotal() {
    return Object.entries(cart).reduce((sum, [id, qty]) => sum + findItem(id).price * qty, 0);
  }

  function updateCartUI() {
    $('#cartCount').textContent = cartCount();
    const itemsWrap = $('#cartItems');
    const ids = Object.keys(cart);

    if (ids.length === 0) {
      itemsWrap.innerHTML = '<p class="cart-empty">Your bag is empty. Time to add some tadka! 🌶️</p>';
    } else {
      itemsWrap.innerHTML = ids
        .map((id) => {
          const item = findItem(id);
          const qty = cart[id];
          return `
            <div class="cart-item" data-id="${id}">
              <div class="cart-item-emoji">${item.emoji}</div>
              <div class="cart-item-info">
                <strong>${item.name}</strong>
                <span>${formatPrice(item.price)} × ${qty}</span>
              </div>
              <div class="cart-item-qty">
                <button data-qty-minus="${id}" aria-label="Decrease quantity">−</button>
                <span>${qty}</span>
                <button data-qty-plus="${id}" aria-label="Increase quantity">+</button>
              </div>
              <button class="cart-item-remove" data-remove="${id}" aria-label="Remove item"><i class="fa-solid fa-trash"></i></button>
            </div>
          `;
        })
        .join('');
    }
    $('#cartTotal').textContent = formatPrice(cartTotal());
  }

  function openCart() {
    $('#cartDrawer').classList.add('open');
    $('#cartOverlay').classList.add('open');
  }
  function closeCart() {
    $('#cartDrawer').classList.remove('open');
    $('#cartOverlay').classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) addToCart(addBtn.dataset.add, addBtn);

    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      favBtn.classList.toggle('active');
      const icon = favBtn.querySelector('i');
      icon.classList.toggle('fa-regular');
      icon.classList.toggle('fa-solid');
    }

    const qtyMinus = e.target.closest('[data-qty-minus]');
    if (qtyMinus) changeQty(qtyMinus.dataset.qtyMinus, -1);

    const qtyPlus = e.target.closest('[data-qty-plus]');
    if (qtyPlus) changeQty(qtyPlus.dataset.qtyPlus, 1);

    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) removeFromCart(removeBtn.dataset.remove);
  });

  $('#cartToggle').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  $('#cartOverlay').addEventListener('click', closeCart);
  $('#checkoutBtn').addEventListener('click', () => {
    if (cartCount() === 0) {
      showToast('Your bag is empty', 'fa-circle-info');
      return;
    }
    showToast('Order placed! Your food is on the way 🚴', 'fa-circle-check');
    cart = {};
    updateCartUI();
    closeCart();
  });

  $('#menuTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    $$('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.category);
  });

  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link')) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });

  window.addEventListener('scroll', () => {
    $('#navbar').classList.toggle('scrolled', window.scrollY > 20);
    $('#backToTop').classList.toggle('show', window.scrollY > 500);
  });

  const sections = $$('main section[id]');
  const navLinkEls = $$('.nav-link');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkEls.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((s) => navObserver.observe(s));

  const searchPanel = $('#searchPanel');
  const searchInput = $('#searchInput');

  $('#searchToggle').addEventListener('click', () => {
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) searchInput.focus();
  });
  $('#searchClose').addEventListener('click', () => searchPanel.classList.remove('open'));

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const resultsWrap = $('#searchResults');
    if (!q) {
      resultsWrap.innerHTML = '';
      return;
    }
    const matches = MENU_ITEMS.filter((i) => i.name.toLowerCase().includes(q)).slice(0, 6);
    resultsWrap.innerHTML = matches.length
      ? matches
          .map(
            (i) => `<div class="search-result-item"><span>${i.emoji} ${i.name}</span><span>${formatPrice(i.price)}</span></div>`
          )
          .join('')
      : `<div class="search-result-item"><span>No dishes found for "${q}"</span></div>`;
  });

  $('#heroSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
  });

  $$('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.coupon-card').querySelector('.code').textContent.trim();
      const finish = () => {
        showToast(`Code "${code}" copied!`, 'fa-copy');
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = original), 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(finish).catch(finish);
      } else {
        finish();
      }
    });
  });

  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const status = $('#formStatus');

    if (!form.checkValidity()) {
      status.style.color = '#E85A2A';
      status.textContent = 'Please fill in all fields correctly.';
      return;
    }

    status.style.color = '#3FA34D';
    status.textContent = "Thanks! We've received your message and will reply soon.";
    form.reset();
    setTimeout(() => (status.textContent = ''), 5000);
  });

  $('#backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function observeReveals() {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    $$('.reveal:not(.in-view)').forEach((el) => revealObserver.observe(el));
  }

  function init() {
    renderFeatured();
    renderMenu('all');
    updateCartUI();
    observeReveals();
    $('#year').textContent = new Date().getFullYear();
  }

  document.addEventListener('DOMContentLoaded', init);
})();