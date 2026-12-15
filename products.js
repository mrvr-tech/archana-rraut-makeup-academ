/* ==========================================================================
   Products Storefront Logic (Category Filter, Live Search, Countdown & Cart)
   ========================================================================== */

(function () {
  'use strict';

  const PRODUCTS = [
    {
      id: 'face-kit',
      title: 'Face Perfection Makeup Kit',
      category: 'kits',
      tag: 'Everyday Glam',
      badge: 'Back In Stock',
      shades: '1 Shades',
      rating: '5.0',
      reviews: 97,
      price: 1399,
      mrp: 2144,
      image: 'assets/products/face-kit.jpg',
      link: 'https://swissbeauty.in/products/swiss-beauty-face-perfection-makeup-kit'
    },
    {
      id: 'brush-set',
      title: 'Heartistry Brush Set',
      category: 'brushes',
      tag: 'Pro Makeup Set',
      badge: '',
      shades: '1 Shades',
      rating: '4.9',
      reviews: 21,
      price: 999,
      mrp: 1399,
      image: 'assets/products/brush-set.jpg',
      link: 'https://swissbeauty.in/products/heartistry-brush-set'
    },
    {
      id: 'primer',
      title: 'Highlighting Primer',
      category: 'face',
      tag: 'Illuminating Base',
      badge: 'Best Seller',
      shades: '3 Shades',
      rating: '4.78',
      reviews: 329,
      price: 429,
      mrp: 499,
      image: 'assets/products/primer.jpg',
      link: 'https://swissbeauty.in/products/highlighting-primer-sb-1305'
    },
    {
      id: 'fixer',
      title: 'Glow Up Makeup Fixer',
      category: 'face',
      tag: 'Long-Stay Mist',
      badge: '',
      shades: '1 Shades',
      rating: '4.93',
      reviews: 27,
      price: 369,
      mrp: 449,
      image: 'assets/products/fixer.jpg',
      link: 'https://swissbeauty.in/products/glow-up-makeup-fixer'
    },
    {
      id: 'foundation',
      title: 'High Performance Foundation',
      category: 'face',
      tag: 'Full Coverage Matte',
      badge: 'Pro Pick',
      shades: '9 Shades',
      rating: '4.81',
      reviews: 79,
      price: 429,
      mrp: 549,
      image: 'assets/products/foundation.jpg',
      link: 'https://swissbeauty.in/products/high-coverage-foundation-classic-ivory-sb-05-05'
    },
    {
      id: 'awaken-eye',
      title: 'Awaken Eyeshadow Palette',
      category: 'eye',
      tag: 'Velvet Shimmer & Matte',
      badge: '',
      shades: '2 Shades',
      rating: '4.95',
      reviews: 22,
      price: 349,
      mrp: 449,
      image: 'assets/products/awaken-eye.jpg',
      link: 'https://swissbeauty.in/products/awaken-eyeshadow-palette'
    },
    {
      id: 'limitless-eye',
      title: 'Limitless Eyeshadow Palette',
      category: 'eye',
      tag: 'Bridal Eye Palette',
      badge: 'Back In Stock',
      shades: '2 Shades',
      rating: '5.0',
      reviews: 22,
      price: 499,
      mrp: 649,
      image: 'assets/products/limitless-eye.jpg',
      link: 'https://swissbeauty.in/products/limitless-eyeshadow-palette'
    },
    {
      id: 'highlighter',
      title: 'Drop & Glow Liquid Highlighter',
      category: 'face',
      tag: 'Dewy Bridal Glow',
      badge: '',
      shades: '6 Shades',
      rating: '4.81',
      reviews: 134,
      price: 449,
      mrp: 549,
      image: 'assets/products/highlighter.jpg',
      link: 'https://swissbeauty.in/products/drop-glow-liquid-highlighter-swiss-beauty-cosmetics'
    },
    {
      id: 'strobe-cream',
      title: 'Glow Up Strobe Cream',
      category: 'face',
      tag: 'Radiant Prep',
      badge: '',
      shades: '3 Shades',
      rating: '4.83',
      reviews: 29,
      price: 329,
      mrp: 399,
      image: 'assets/products/strobe-cream.jpg',
      link: 'https://swissbeauty.in/products/glow-up-strobe-cream'
    },
    {
      id: 'compact',
      title: 'Oil Control Compact Powder',
      category: 'face',
      tag: 'Soft Blur Finish',
      badge: '',
      shades: '4 Shades',
      rating: '4.85',
      reviews: 26,
      price: 399,
      mrp: 499,
      image: 'assets/products/compact.png',
      link: 'https://swissbeauty.in/products/oil-control-compact-powder-swiss-beauty-cosmetics'
    },
    {
      id: 'lip-balm',
      title: 'Brightening & Hydrating Lip Balm SPF 50 PA+++',
      category: 'lips',
      tag: 'Tinted Lip Care',
      badge: 'New Launch',
      shades: '5 Shades',
      rating: '4.9',
      reviews: 64,
      price: 169,
      mrp: 199,
      image: 'assets/products/lip-balm.jpg',
      link: 'https://swissbeauty.in/products/swiss-beauty-colour-me-lip-balm'
    },
    {
      id: 'liquid-blush',
      title: 'Select Here To Bloom Liquid Blush',
      category: 'face',
      tag: 'Soft Flush Tint',
      badge: '',
      shades: '3 Shades',
      rating: '4.88',
      reviews: 41,
      price: 590,
      mrp: 699,
      image: 'assets/products/liquid-blush.jpg',
      link: 'https://swissbeauty.in/products/select-here-to-bloom-liquid-blush'
    }
  ];

  const gridEl = document.getElementById('sb-products-grid');
  const countEl = document.getElementById('sb-product-count');
  const searchInput = document.getElementById('sb-search-input');
  const categoryBtns = document.querySelectorAll('[data-sb-cat]');

  const cartBadge = document.getElementById('sb-cart-badge');
  const headerCartBadge = document.getElementById('header-cart-badge');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartOpenBtn = document.getElementById('sb-cart-open');
  const headerCartOpenBtn = document.getElementById('header-cart-open');
  const cartCloseBtn = document.getElementById('cart-close');
  const cartOrderBtn = document.getElementById('cart-order-btn');

  let activeCat = 'all';
  let searchQuery = '';
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem('archana_products_cart') || '[]');
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem('archana_products_cart', JSON.stringify(cart));
    } catch (e) {}
  }

  function formatInr(amount) {
    return '₹' + amount.toLocaleString('en-IN');
  }

  function renderProducts() {
    if (!gridEl) return;
    const filtered = PRODUCTS.filter((p) => {
      const catMatch = activeCat === 'all' || p.category === activeCat;
      const qMatch = !searchQuery || p.title.toLowerCase().includes(searchQuery) || p.tag.toLowerCase().includes(searchQuery);
      return catMatch && qMatch;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} product${filtered.length === 1 ? '' : 's'} shown`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 48px 0; color: #5a5a5a;">No matching products found. Try clearing your search.</p>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((p) => {
        const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
        const prepaid = Math.max(p.price - 50, Math.round(p.price * 0.96));
        return `
          <article class="sb-card">
            <div class="sb-card__timer">OFFER ENDS <span class="js-deal-clock">13:10:22</span></div>
            <div class="sb-card__media">
              ${p.badge ? `<span class="sb-card__stock">${p.badge}</span>` : ''}
              <a href="${p.link}" target="_blank" rel="noopener" style="display:block; width:100%; height:100%;">
                <img src="${p.image}" alt="${p.title}">
              </a>
              <span class="sb-card__shades">${p.shades}</span>
            </div>
            <div class="sb-card__body">
              <span class="sb-card__tag">${p.tag}</span>
              <a href="${p.link}" target="_blank" rel="noopener" class="sb-card__title">${p.title}</a>
              <div class="sb-card__rating">
                <span class="sb-star">★</span>
                <strong>${p.rating}</strong>
                <span>·</span>
                <span>${p.reviews} reviews</span>
              </div>
              <div class="sb-card__prices">
                <span class="sb-price-mrp">${formatInr(p.mrp)}</span>
                <span class="sb-price-sale">${formatInr(p.price)}</span>
                <span class="sb-price-off">-${off}%</span>
              </div>
              <span class="sb-prepaid-pill">Prepaid ${formatInr(prepaid)}</span>
              <button type="button" class="sb-add-btn" data-add-id="${p.id}">Add To Cart</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) cartBadge.textContent = String(totalQty);
    if (headerCartBadge) headerCartBadge.textContent = String(totalQty);
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatInr(totalAmount);

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<div class="cart-empty">Your bag is empty.<br>Click <strong>Add To Cart</strong> on any product to begin.</div>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}">
        <div>
          <p class="cart-item__title">${item.title}</p>
          <span class="cart-item__price">${formatInr(item.price)}</span>
          <div class="cart-item__controls">
            <div class="qty-box">
              <button type="button" data-qty-dec="${item.id}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-inc="${item.id}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="cart-remove" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  function setCartOpen(open) {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.toggle('is-open', open);
    cartBackdrop.classList.toggle('is-open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function addToCart(productId, btn) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const existing = cart.find((i) => i.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 });
    }
    saveCart();
    renderCart();

    if (btn) {
      btn.textContent = 'Added ✓';
      btn.classList.add('is-added');
      setTimeout(() => {
        btn.textContent = 'Add To Cart';
        btn.classList.remove('is-added');
      }, 1100);
    }
    setCartOpen(true);
  }

  // Event Listeners
  categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-sb-cat') || 'all';
      categoryBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderProducts();
    });
  }

  if (gridEl) {
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (!btn) return;
      addToCart(btn.getAttribute('data-add-id'), btn);
    });
  }

  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-qty-inc]');
      const dec = e.target.closest('[data-qty-dec]');
      const rem = e.target.closest('[data-remove-id]');

      if (inc) {
        const item = cart.find((i) => i.id === inc.getAttribute('data-qty-inc'));
        if (item) item.qty += 1;
      } else if (dec) {
        const id = dec.getAttribute('data-qty-dec');
        const item = cart.find((i) => i.id === id);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
        }
      } else if (rem) {
        const id = rem.getAttribute('data-remove-id');
        cart = cart.filter((i) => i.id !== id);
      } else {
        return;
      }
      saveCart();
      renderCart();
    });
  }

  if (cartOpenBtn) cartOpenBtn.addEventListener('click', () => setCartOpen(true));
  if (headerCartOpenBtn) headerCartOpenBtn.addEventListener('click', () => setCartOpen(true));
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', () => setCartOpen(false));
  if (cartBackdrop) cartBackdrop.addEventListener('click', () => setCartOpen(false));

  if (cartOrderBtn) {
    cartOrderBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        alert('Please add at least one product to your cart first.');
        return;
      }
      const summary = cart.map((i) => `${i.title} x${i.qty}`).join(', ');
      const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
      alert(`Order enquiry ready (${formatInr(total)}): ${summary}\n\nCall or WhatsApp 9049479436 at Archana Rraut Makeup Academy to confirm.`);
    });
  }

  // Live Flash Deal Countdown
  let remainingSeconds = 13 * 3600 + 10 * 60 + 22;
  setInterval(() => {
    remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 13 * 3600;
    const h = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(remainingSeconds % 60).padStart(2, '0');
    const label = `${h}:${m}:${s}`;
    document.querySelectorAll('.js-deal-clock').forEach((el) => {
      el.textContent = label;
    });
  }, 1000);

  renderProducts();
  renderCart();
})();
