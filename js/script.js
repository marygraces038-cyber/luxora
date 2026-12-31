/* ==========================================================================
   LUXORA — Pure Vanilla JavaScript Storefront Logic
   Features: Catalog Search/Filter/Sort, Persistent Cart & Wishlist (localStorage),
   Quick-View Modal, Theme Switcher, Mobile Drawer, Validation & Toasts.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Static Catalog Data (Zero backend or external API dependencies)
     ------------------------------------------------------------------------ */

  const STORAGE_KEYS = {
    CART: 'luxora_cart_v1',
    WISHLIST: 'luxora_wishlist_v1',
    THEME: 'luxora_theme_v1',
    PROMO: 'luxora_promo_v1'
  };

  const FREE_SHIPPING_THRESHOLD = 250;
  const STANDARD_SHIPPING_FEE = 18;
  const PROMO_CODE = 'LUXORA20';
  const PROMO_DISCOUNT_RATE = 0.2;

  const CATEGORIES = [
    {
      id: "Women's Fashion",
      name: "Women's Fashion",
      subtitle: 'Tailored wool, silk & essentials',
      image: 'images/cat-womens.jpg'
    },
    {
      id: "Men's Fashion",
      name: "Men's Fashion",
      subtitle: 'Architectural outerwear & knitwear',
      image: 'images/cat-mens.jpg'
    },
    {
      id: 'Electronics',
      name: 'Electronics',
      subtitle: 'Minimalist acoustic & studio gear',
      image: 'images/cat-electronics.jpg'
    },
    {
      id: 'Beauty Products',
      name: 'Beauty Products',
      subtitle: 'Botanical skincare & daily rituals',
      image: 'images/cat-beauty.jpg'
    },
    {
      id: 'Home & Living',
      name: 'Home & Living',
      subtitle: 'Travertine vessels & quiet objects',
      image: 'images/cat-home.jpg'
    },
    {
      id: 'Shoes & Accessories',
      name: 'Shoes & Accessories',
      subtitle: 'Italian leather goods & timepieces',
      image: 'images/cat-accessories.jpg'
    }
  ];

  const PRODUCTS = [
    {
      id: 'lx-01',
      name: 'Tailored Camel Wool Blazer',
      category: "Women's Fashion",
      originalPrice: 320,
      price: 240,
      rating: 4.9,
      reviews: 184,
      isNew: true,
      featuredRank: 1,
      image: 'images/prod-blazer.jpg',
      variants: ['XS', 'S', 'M', 'L'],
      description:
        'Double-breasted camel wool blazer cut with crisp shoulders, soft satin lining, and brushed gold crest buttons for effortless day-to-evening structure.'
    },
    {
      id: 'lx-02',
      name: 'Ivory Silk Lace Camisole',
      category: "Women's Fashion",
      originalPrice: 145,
      price: 110,
      rating: 4.8,
      reviews: 129,
      isNew: false,
      featuredRank: 6,
      image: 'images/prod-camisole.jpg',
      variants: ['XS', 'S', 'M', 'L'],
      description:
        'Bias-cut mulberry silk camisole finished with delicate ivory lace trim at the neckline. Designed to layer smoothly beneath structured tailoring.'
    },
    {
      id: 'lx-03',
      name: 'Charcoal Double-Faced Overcoat',
      category: "Men's Fashion",
      originalPrice: 480,
      price: 360,
      rating: 4.9,
      reviews: 214,
      isNew: false,
      featuredRank: 2,
      image: 'images/prod-overcoat.jpg',
      variants: ['S', 'M', 'L', 'XL'],
      description:
        'Unlined Italian wool-blend overcoat hand-finished in deep charcoal. Offers generous warmth, fluid drape, and horn button closures.'
    },
    {
      id: 'lx-04',
      name: 'Ribbed Oatmeal Merino Knit',
      category: "Men's Fashion",
      originalPrice: 210,
      price: 158,
      rating: 4.7,
      reviews: 96,
      isNew: true,
      featuredRank: 5,
      image: 'images/prod-merino.jpg',
      variants: ['S', 'M', 'L', 'XL'],
      description:
        'Heavyweight fisherman-rib crewneck spun from extra-fine traceable merino wool in a warm, speckled oatmeal tone.'
    },
    {
      id: 'lx-05',
      name: 'Studio Wireless Headphones',
      category: 'Electronics',
      originalPrice: 399,
      price: 319,
      rating: 4.9,
      reviews: 342,
      isNew: false,
      featuredRank: 3,
      image: 'images/prod-headphones.jpg',
      variants: ['Obsidian / Gold', 'Charcoal / Silver'],
      description:
        'Over-ear acoustic headphones pairing matte black lambskin cushions with brushed champagne-gold aluminum arms, adaptive noise cancellation, and 40-hour playback.'
    },
    {
      id: 'lx-06',
      name: 'Champagne Acoustic Speaker',
      category: 'Electronics',
      originalPrice: 280,
      price: 224,
      rating: 4.8,
      reviews: 157,
      isNew: true,
      featuredRank: 7,
      image: 'images/prod-speaker.jpg',
      variants: ['Champagne Gold', 'Matte Black'],
      description:
        'Omnidirectional anodized aluminum wireless speaker tuned for warm room-filling clarity with subtle top-ring touch control.'
    },
    {
      id: 'lx-07',
      name: 'Botanical Recovery Serum',
      category: 'Beauty Products',
      originalPrice: 125,
      price: 95,
      rating: 4.9,
      reviews: 278,
      isNew: false,
      featuredRank: 4,
      image: 'images/prod-serum.jpg',
      variants: ['30 ml', '50 ml'],
      description:
        'Lightweight amber-glass dropper concentrate formulated with cold-pressed squalane, sea buckthorn, and niacinamide to calm and brighten skin.'
    },
    {
      id: 'lx-08',
      name: 'Ceramic Barrier Cloud Cream',
      category: 'Beauty Products',
      originalPrice: 98,
      price: 78,
      rating: 4.8,
      reviews: 163,
      isNew: true,
      featuredRank: 9,
      image: 'images/prod-cream.jpg',
      variants: ['50 ml', '100 ml'],
      description:
        'Refillable matte ceramic jar with brushed brass lid housing a deeply hydrating ceramide and shea moisturizer.'
    },
    {
      id: 'lx-09',
      name: 'Sculpted Travertine Vessels',
      category: 'Home & Living',
      originalPrice: 190,
      price: 142,
      rating: 4.8,
      reviews: 88,
      isNew: true,
      featuredRank: 8,
      image: 'images/prod-ceramics.jpg',
      variants: ['Set of 2', 'Single Tall Vessel'],
      description:
        'Hand-turned stoneware vessels finished in raw sand travertine glaze. Designed to anchor open shelving, consoles, or dining tables.'
    },
    {
      id: 'lx-10',
      name: 'Handcrafted Leather Loafers',
      category: 'Shoes & Accessories',
      originalPrice: 295,
      price: 221,
      rating: 4.9,
      reviews: 205,
      isNew: false,
      featuredRank: 10,
      image: 'images/prod-loafers.jpg',
      variants: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
      description:
        'Full-grain pebble calfskin penny loafers constructed with Blake-stitched leather soles and supple tan linings for lasting comfort.'
    },
    {
      id: 'lx-11',
      name: 'Structured Leather Crossbody',
      category: 'Shoes & Accessories',
      originalPrice: 260,
      price: 195,
      rating: 4.7,
      reviews: 141,
      isNew: true,
      featuredRank: 11,
      image: 'images/prod-crossbody.jpg',
      variants: ['Warm Taupe', 'Obsidian Black'],
      description:
        'Architectural vertical crossbody crafted from grained Italian leather with tonal edge-painting, magnetic flap, and adjustable shoulder strap.'
    },
    {
      id: 'lx-12',
      name: 'Brushed Gold Mesh Timepiece',
      category: 'Shoes & Accessories',
      originalPrice: 340,
      price: 255,
      rating: 4.9,
      reviews: 192,
      isNew: false,
      featuredRank: 12,
      image: 'images/prod-watch.jpg',
      variants: ['36 mm', '40 mm'],
      description:
        'Minimalist slimline dress watch pairing an ivory sunray dial with sapphire crystal and a finely woven brushed gold Milanese bracelet.'
    }
  ];

  const REVIEWS = [
    {
      name: 'Clara Henderson',
      initials: 'CH',
      location: 'London, UK',
      rating: 5,
      quote:
        'The camel wool blazer arrived folded in tissue like a boutique purchase. The drape, gold buttons, and lining rival pieces three times the price.'
    },
    {
      name: 'Marcus Delgado',
      initials: 'MD',
      location: 'Chicago, USA',
      rating: 5,
      quote:
        'The Studio Wireless Headphones feel remarkably solid and refined on my desk. Crisp balanced sound and zero gaudy logos anywhere.'
    },
    {
      name: 'Amara Nair',
      initials: 'AN',
      location: 'Toronto, Canada',
      rating: 5,
      quote:
        'I ordered the botanical serum and travertine vessels together. Everything feels cohesive, calm, and carefully chosen — easily my favorite online storefront.'
    }
  ];

  const INFO_CONTENT = {
    shipping: {
      title: 'Shipping & Delivery',
      paragraphs: [
        'All orders over $250 qualify for complimentary express shipping in plastic-free protective packaging.',
        'Orders under $250 carry a flat $18 delivery fee. Standard dispatch takes 1 to 2 business days from our fulfillment studio.',
        'Note: This is a static frontend showcase; checkout totals are simulated locally in your browser.'
      ]
    },
    returns: {
      title: 'Returns & Exchanges',
      paragraphs: [
        'Unworn apparel, sealed skincare, and complete accessories may be returned or exchanged within 30 days of delivery.',
        'Items should remain in original packaging with tags attached. Refunds are issued back to the original payment method upon inspection.'
      ]
    },
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'Because LUXORA is a static frontend-only website, no personal data, email addresses, or shopping cart items are transmitted to any external server.',
        'Your cart, wishlist, promo state, and theme preferences are stored exclusively in your own browser via localStorage and can be cleared at any time.'
      ]
    },
    terms: {
      title: 'Terms & Conditions',
      paragraphs: [
        'All product prices, discounts, and order confirmations shown in this application are provided for demonstration purposes as a static GitHub Pages portfolio project.',
        'No real financial transactions or physical shipments occur when interacting with the shopping cart or checkout modal.'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Application State
     ------------------------------------------------------------------------ */

  const state = {
    category: 'all',
    search: '',
    sort: 'featured',
    cart: loadJson(STORAGE_KEYS.CART, []),
    wishlist: loadJson(STORAGE_KEYS.WISHLIST, []),
    promoApplied: loadJson(STORAGE_KEYS.PROMO, false),
    activeQuickViewId: null,
    selectedVariant: null
  };

  /* ------------------------------------------------------------------------
     3. Storage & Utility Helpers
     ------------------------------------------------------------------------ */

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Ignore storage quota errors gracefully
    }
  }

  function formatCurrency(amount) {
    return '$' + Number(amount).toFixed(2).replace(/\.00$/, '');
  }

  function formatCurrencyExact(amount) {
    return '$' + Number(amount).toFixed(2);
  }

  function getDiscountPercent(product) {
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function renderStars(rating) {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
  }

  function getProductById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function getCategoryCount(categoryId) {
    return PRODUCTS.filter((p) => p.category === categoryId).length;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('leaving');
      setTimeout(() => toast.remove(), 240);
    }, 2900);
  }

  /* ------------------------------------------------------------------------
     4. Rendering Functions
     ------------------------------------------------------------------------ */

  function renderCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map((cat) => {
      const count = getCategoryCount(cat.id);
      return `
        <button type="button" class="category-card reveal" data-select-category="${escapeHtml(cat.id)}">
          <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" referrerpolicy="no-referrer" />
          <div class="category-scrim" aria-hidden="true"></div>
          <div class="category-info">
            <div>
              <h3 class="category-name">${escapeHtml(cat.name)}</h3>
              <p class="category-meta">${escapeHtml(cat.subtitle)} &middot; ${count} ${count === 1 ? 'piece' : 'pieces'}</p>
            </div>
            <span class="category-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </button>
      `;
    }).join('');
  }

  function getFilteredProducts() {
    let list = PRODUCTS.slice();

    if (state.category === 'new-arrivals') {
      list = list.filter((p) => p.isNew);
    } else if (state.category !== 'all') {
      list = list.filter((p) => p.category === state.category);
    }

    const query = state.search.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    switch (state.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        list.sort((a, b) => b.reviews - a.reviews || b.rating - a.rating);
        break;
      case 'discount':
        list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      default:
        list.sort((a, b) => a.featuredRank - b.featuredRank);
        break;
    }

    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('empty-products');
    const summary = document.getElementById('results-summary');
    if (!grid || !emptyState || !summary) return;

    const filtered = getFilteredProducts();
    summary.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map((product) => {
        const discount = getDiscountPercent(product);
        const inWishlist = state.wishlist.includes(product.id);
        return `
          <article class="product-card" data-product-id="${escapeHtml(product.id)}">
            <div class="product-media">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer" />
              <div class="product-actions-float">
                <button
                  type="button"
                  class="card-icon-btn ${inWishlist ? 'active' : ''}"
                  data-toggle-wishlist="${escapeHtml(product.id)}"
                  aria-label="${inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}: ${escapeHtml(product.name)}"
                  aria-pressed="${inWishlist}"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="card-icon-btn"
                  data-quickview="${escapeHtml(product.id)}"
                  aria-label="Quick view ${escapeHtml(product.name)}"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="product-body">
              <div class="product-meta">
                <span>${escapeHtml(product.category)}</span>
                <span class="product-discount-label">${discount}% off</span>
              </div>

              <h3 class="product-title">
                <button type="button" class="product-title-btn" data-quickview="${escapeHtml(product.id)}">
                  ${escapeHtml(product.name)}
                </button>
              </h3>

              <div class="product-rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviews} reviews">
                <span class="stars" aria-hidden="true">${renderStars(product.rating)}</span>
                <span>${product.rating.toFixed(1)} (${product.reviews})</span>
              </div>

              <div class="product-price-row">
                <span class="price-current">${formatCurrency(product.price)}</span>
                <span class="price-original">${formatCurrency(product.originalPrice)}</span>
              </div>

              <div class="product-cta-row">
                <button type="button" class="btn btn-primary btn-sm" data-add-to-cart="${escapeHtml(product.id)}">
                  Add to Cart
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-quickview="${escapeHtml(product.id)}">
                  Quick View
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderNewArrivals() {
    const grid = document.getElementById('arrivals-grid');
    if (!grid) return;

    const arrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 3);
    grid.innerHTML = arrivals
      .map(
        (item) => `
          <button type="button" class="arrival-card reveal" data-quickview="${escapeHtml(item.id)}">
            <div class="arrival-img-wrap">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" referrerpolicy="no-referrer" />
            </div>
            <div class="arrival-info">
              <div>
                <p class="arrival-cat">${escapeHtml(item.category)} &middot; New</p>
                <h3 class="arrival-name">${escapeHtml(item.name)}</h3>
              </div>
              <span class="arrival-price">${formatCurrency(item.price)}</span>
            </div>
          </button>
        `
      )
      .join('');
  }

  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    if (!grid) return;

    grid.innerHTML = REVIEWS.map(
      (review) => `
        <article class="review-card reveal">
          <div>
            <div class="stars" aria-label="Rated ${review.rating} out of 5 stars">${renderStars(review.rating)}</div>
            <p class="review-quote">&ldquo;${escapeHtml(review.quote)}&rdquo;</p>
          </div>
          <div class="review-author">
            <div class="avatar-circle" aria-hidden="true">${escapeHtml(review.initials)}</div>
            <div>
              <p class="author-name">${escapeHtml(review.name)}</p>
              <p class="author-meta">${escapeHtml(review.location)} &middot; Verified Buyer</p>
            </div>
          </div>
        </article>
      `
    ).join('');
  }

  /* ------------------------------------------------------------------------
     5. Shopping Cart & Wishlist Logic (Persisted in localStorage)
     ------------------------------------------------------------------------ */

  function addToCart(productId, variant = null, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const chosenVariant = variant || product.variants[0];
    const existing = state.cart.find(
      (entry) => entry.productId === productId && entry.variant === chosenVariant
    );

    if (existing) {
      existing.qty += quantity;
    } else {
      state.cart.push({ productId, variant: chosenVariant, qty: quantity });
    }

    saveJson(STORAGE_KEYS.CART, state.cart);
    updateHeaderBadges();
    renderCartDrawer();
    showToast(`Added "${product.name}" to your cart`);
  }

  function updateCartQuantity(index, delta) {
    const item = state.cart[index];
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }

    saveJson(STORAGE_KEYS.CART, state.cart);
    updateHeaderBadges();
    renderCartDrawer();
  }

  function removeCartItem(index) {
    const item = state.cart[index];
    if (!item) return;

    state.cart.splice(index, 1);
    saveJson(STORAGE_KEYS.CART, state.cart);
    updateHeaderBadges();
    renderCartDrawer();
    showToast('Removed item from cart');
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, entry) => {
      const product = getProductById(entry.productId);
      return sum + (product ? product.price * entry.qty : 0);
    }, 0);

    const discount = state.promoApplied ? subtotal * PROMO_DISCOUNT_RATE : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = afterDiscount + shipping;

    return { subtotal, discount, shipping, total };
  }

  function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const subtitle = document.getElementById('cart-drawer-subtitle');
    if (!container || !footer || !subtitle) return;

    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    subtitle.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <h3>Your cart is empty</h3>
          <p>Explore our curated fashion, electronics, and home collections to begin.</p>
          <button type="button" class="btn btn-primary" data-close-drawer>Continue Shopping</button>
        </div>
      `;
      footer.hidden = true;
      return;
    }

    container.innerHTML = state.cart
      .map((entry, idx) => {
        const product = getProductById(entry.productId);
        if (!product) return '';
        return `
          <div class="drawer-item">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="drawer-item-img" referrerpolicy="no-referrer" />
            <div class="drawer-item-info">
              <div class="drawer-item-top">
                <div>
                  <h4 class="drawer-item-title">${escapeHtml(product.name)}</h4>
                  <p class="drawer-item-meta">${escapeHtml(entry.variant)}</p>
                </div>
                <button type="button" class="remove-btn" data-remove-cart="${idx}" aria-label="Remove ${escapeHtml(product.name)}">&times;</button>
              </div>
              <div class="drawer-item-bottom">
                <div class="qty-stepper" aria-label="Quantity selector">
                  <button type="button" data-qty-change="${idx}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-change="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <span class="drawer-item-price">${formatCurrencyExact(product.price * entry.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const totals = getCartTotals();
    document.getElementById('cart-subtotal').textContent = formatCurrencyExact(totals.subtotal);
    document.getElementById('discount-row').hidden = !state.promoApplied;
    document.getElementById('cart-discount').textContent = `−${formatCurrencyExact(totals.discount)}`;
    document.getElementById('cart-shipping').textContent =
      totals.shipping === 0 ? 'Complimentary' : formatCurrencyExact(totals.shipping);
    document.getElementById('cart-total').textContent = formatCurrencyExact(totals.total);

    const promoFeedback = document.getElementById('promo-feedback');
    if (promoFeedback && state.promoApplied) {
      promoFeedback.textContent = `Code ${PROMO_CODE} applied (20% off subtotal).`;
      promoFeedback.className = 'promo-feedback success';
    }

    footer.hidden = false;
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const index = state.wishlist.indexOf(productId);
    if (index >= 0) {
      state.wishlist.splice(index, 1);
      showToast(`Removed "${product.name}" from wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved "${product.name}" to wishlist`);
    }

    saveJson(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateHeaderBadges();
    renderProducts();
    renderWishlistDrawer();
  }

  function renderWishlistDrawer() {
    const container = document.getElementById('wishlist-items-container');
    const subtitle = document.getElementById('wishlist-drawer-subtitle');
    if (!container || !subtitle) return;

    subtitle.textContent = `${state.wishlist.length} saved`;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any piece to save favorites for later.</p>
          <button type="button" class="btn btn-primary" data-close-drawer>Explore Collection</button>
        </div>
      `;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const product = getProductById(id);
        if (!product) return '';
        return `
          <div class="drawer-item">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="drawer-item-img" referrerpolicy="no-referrer" />
            <div class="drawer-item-info">
              <div class="drawer-item-top">
                <div>
                  <h4 class="drawer-item-title">${escapeHtml(product.name)}</h4>
                  <p class="drawer-item-meta">${escapeHtml(product.category)} &middot; ${formatCurrency(product.price)}</p>
                </div>
                <button type="button" class="remove-btn" data-toggle-wishlist="${escapeHtml(product.id)}" aria-label="Remove from wishlist">&times;</button>
              </div>
              <div class="drawer-item-bottom">
                <button type="button" class="btn btn-primary btn-sm" data-move-to-cart="${escapeHtml(product.id)}">
                  Move to Cart
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function updateHeaderBadges() {
    const cartBadge = document.getElementById('cart-count');
    const wishlistBadge = document.getElementById('wishlist-count');

    const cartTotalQty = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
    if (cartBadge) {
      cartBadge.textContent = String(cartTotalQty);
      cartBadge.hidden = cartTotalQty === 0;
    }
    if (wishlistBadge) {
      wishlistBadge.textContent = String(state.wishlist.length);
      wishlistBadge.hidden = state.wishlist.length === 0;
    }
  }

  /* ------------------------------------------------------------------------
     6. Drawers & Modals Management
     ------------------------------------------------------------------------ */

  function openDrawer(drawerId) {
    closeAllDrawers();
    const drawer = document.getElementById(drawerId);
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop) return;

    backdrop.hidden = false;
    // Force reflow for smooth fade transition
    void backdrop.offsetWidth;
    backdrop.classList.add('open');

    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    if (drawerId === 'mobile-drawer') {
      document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'true');
    }
  }

  function closeAllDrawers() {
    document.querySelectorAll('.side-drawer').forEach((drawer) => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    });

    const backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) {
      backdrop.classList.remove('open');
      setTimeout(() => {
        if (!backdrop.classList.contains('open')) backdrop.hidden = true;
      }, 260);
    }

    document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'false');
    if (!isAnyModalOpen()) {
      document.body.classList.remove('no-scroll');
    }
  }

  function isAnyModalOpen() {
    return Boolean(document.querySelector('.modal:not([hidden])'));
  }

  function openQuickView(productId) {
    const product = getProductById(productId);
    const modal = document.getElementById('quickview-modal');
    const content = document.getElementById('quickview-content');
    if (!product || !modal || !content) return;

    state.activeQuickViewId = productId;
    state.selectedVariant = product.variants[0];
    const inWishlist = state.wishlist.includes(product.id);
    const discount = getDiscountPercent(product);

    content.innerHTML = `
      <div class="quickview-media">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" referrerpolicy="no-referrer" />
      </div>
      <div class="quickview-details">
        <p class="section-kicker">${escapeHtml(product.category)} &middot; ${discount}% Off</p>
        <h2 id="quickview-title" class="quickview-title">${escapeHtml(product.name)}</h2>
        <div class="product-rating">
          <span class="stars" aria-hidden="true">${renderStars(product.rating)}</span>
          <span>${product.rating.toFixed(1)} (${product.reviews} reviews)</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatCurrency(product.price)}</span>
          <span class="price-original">${formatCurrency(product.originalPrice)}</span>
        </div>
        <p class="quickview-desc">${escapeHtml(product.description)}</p>
        <div class="variant-group">
          <span class="variant-label">Select Option</span>
          <div class="variant-options">
            ${product.variants
              .map(
                (v, i) => `
                  <button
                    type="button"
                    class="variant-btn ${i === 0 ? 'active' : ''}"
                    data-select-variant="${escapeHtml(v)}"
                  >${escapeHtml(v)}</button>
                `
              )
              .join('')}
          </div>
        </div>
        <div class="quickview-actions">
          <button type="button" class="btn btn-primary" id="qv-add-btn">Add to Cart</button>
          <button
            type="button"
            class="btn btn-secondary"
            id="qv-wishlist-btn"
            data-toggle-wishlist="${escapeHtml(product.id)}"
          >${inWishlist ? 'Saved in Wishlist' : 'Save to Wishlist'}</button>
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.classList.add('no-scroll');
  }

  function openInfoModal(title, paragraphs, extraHtml = '') {
    const modal = document.getElementById('info-modal');
    const body = document.getElementById('info-modal-body');
    if (!modal || !body) return;

    body.innerHTML = `
      <h2 id="info-modal-title">${escapeHtml(title)}</h2>
      ${paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      ${extraHtml}
      <button type="button" class="btn btn-primary" data-close-modal>Close</button>
    `;

    modal.hidden = false;
    document.body.classList.add('no-scroll');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal').forEach((modal) => {
      modal.hidden = true;
    });
    state.activeQuickViewId = null;
    if (!document.querySelector('.side-drawer.open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  /* ------------------------------------------------------------------------
     7. Filter / Search / Sort Coordination
     ------------------------------------------------------------------------ */

  function setCategoryFilter(category, shouldScroll = false) {
    state.category = category;

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      const active = tab.dataset.category === category;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    renderProducts();

    if (shouldScroll) {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function syncSearchInputs(value) {
    state.search = value;
    const inlineInput = document.getElementById('catalog-search-input');
    const headerInput = document.getElementById('header-search-input');
    if (inlineInput && inlineInput.value !== value) inlineInput.value = value;
    if (headerInput && headerInput.value !== value) headerInput.value = value;
    renderProducts();
  }

  /* ------------------------------------------------------------------------
     8. Theme Switcher & Scroll Helpers
     ------------------------------------------------------------------------ */

  function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, next);
    } catch (e) {}
    showToast(`Switched to ${next} theme`);
  }

  function setupScrollEffects() {
    const header = document.getElementById('site-header');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.primary-nav .nav-link');
    const sections = ['home', 'categories', 'shop', 'new-arrivals', 'offers', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 24);
      backToTop?.classList.toggle('visible', y > 480);

      let activeId = 'home';
      for (const section of sections) {
        if (section.offsetTop - 160 <= y) {
          activeId = section.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // IntersectionObserver for smooth scroll reveals
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in-view'));
    }
  }

  /* ------------------------------------------------------------------------
     9. Event Delegation & Form Validation
     ------------------------------------------------------------------------ */

  function bindEvents() {
    // Global click delegation for dynamically rendered elements
    document.addEventListener('click', (event) => {
      const target = event.target.closest('button, a');
      if (!target) return;

      // Category card or quick filter
      if (target.dataset.selectCategory) {
        setCategoryFilter(target.dataset.selectCategory, true);
        return;
      }

      // Add to cart button
      if (target.dataset.addToCart) {
        addToCart(target.dataset.addToCart);
        return;
      }

      // Move from wishlist to cart
      if (target.dataset.moveToCart) {
        const id = target.dataset.moveToCart;
        addToCart(id);
        state.wishlist = state.wishlist.filter((itemId) => itemId !== id);
        saveJson(STORAGE_KEYS.WISHLIST, state.wishlist);
        updateHeaderBadges();
        renderProducts();
        renderWishlistDrawer();
        return;
      }

      // Wishlist toggle button
      if (target.dataset.toggleWishlist) {
        const id = target.dataset.toggleWishlist;
        toggleWishlist(id);
        if (target.id === 'qv-wishlist-btn') {
          target.textContent = state.wishlist.includes(id)
            ? 'Saved in Wishlist'
            : 'Save to Wishlist';
        }
        return;
      }

      // Quick view trigger
      if (target.dataset.quickview) {
        openQuickView(target.dataset.quickview);
        return;
      }

      // Quick view variant selector
      if (target.dataset.selectVariant) {
        state.selectedVariant = target.dataset.selectVariant;
        target.parentElement?.querySelectorAll('.variant-btn').forEach((btn) => {
          btn.classList.toggle('active', btn === target);
        });
        return;
      }

      // Quick view add button
      if (target.id === 'qv-add-btn' && state.activeQuickViewId) {
        addToCart(state.activeQuickViewId, state.selectedVariant);
        closeAllModals();
        return;
      }

      // Cart quantity steppers & remove
      if (target.dataset.qtyChange !== undefined) {
        updateCartQuantity(Number(target.dataset.qtyChange), Number(target.dataset.delta));
        return;
      }
      if (target.dataset.removeCart !== undefined) {
        removeCartItem(Number(target.dataset.removeCart));
        return;
      }

      // Close drawer / modal triggers
      if (target.hasAttribute('data-close-drawer')) {
        closeAllDrawers();
        return;
      }
      if (target.hasAttribute('data-close-modal')) {
        closeAllModals();
        return;
      }

      // Copy promo code
      if (target.dataset.copyCode) {
        const code = target.dataset.copyCode;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        showToast(`Promo code ${code} copied — apply it in your cart.`);
        return;
      }

      // Footer policy modals
      if (target.dataset.infoModal) {
        const entry = INFO_CONTENT[target.dataset.infoModal];
        if (entry) openInfoModal(entry.title, entry.paragraphs);
        return;
      }

      // Social demo toast links
      if (target.dataset.toast) {
        event.preventDefault();
        showToast(target.dataset.toast);
      }
    });

    // Backdrop click closes drawers
    document.getElementById('drawer-backdrop')?.addEventListener('click', closeAllDrawers);

    // Modal overlay click closes modal
    document.querySelectorAll('.modal').forEach((modal) => {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeAllModals();
      });
    });

    // Escape key closes overlays
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllDrawers();
        closeAllModals();
        toggleSearchOverlay(false);
      }
    });

    // Header actions
    document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
    document.getElementById('open-cart-btn')?.addEventListener('click', () => openDrawer('cart-drawer'));
    document.getElementById('open-wishlist-btn')?.addEventListener('click', () => openDrawer('wishlist-drawer'));
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => openDrawer('mobile-drawer'));
    document.getElementById('mobile-cart-trigger')?.addEventListener('click', () => openDrawer('cart-drawer'));
    document.getElementById('mobile-wishlist-trigger')?.addEventListener('click', () => openDrawer('wishlist-drawer'));

    // Close mobile drawer when selecting a nav link
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeAllDrawers);
    });

    // Announcement dismiss
    document.getElementById('close-announcement')?.addEventListener('click', () => {
      const bar = document.getElementById('announcement-bar');
      if (bar) bar.hidden = true;
    });

    // Search overlay controls
    const openSearchBtn = document.getElementById('open-search-btn');
    const closeSearchBtn = document.getElementById('close-search-btn');
    const headerSearchInput = document.getElementById('header-search-input');

    function toggleSearchOverlay(show) {
      const overlay = document.getElementById('search-overlay');
      if (!overlay) return;
      overlay.hidden = !show;
      openSearchBtn?.setAttribute('aria-expanded', String(show));
      if (show) {
        headerSearchInput?.focus();
      }
    }

    openSearchBtn?.addEventListener('click', () => {
      const overlay = document.getElementById('search-overlay');
      toggleSearchOverlay(overlay ? overlay.hidden : true);
    });

    closeSearchBtn?.addEventListener('click', () => toggleSearchOverlay(false));

    headerSearchInput?.addEventListener('input', (event) => {
      syncSearchInputs(event.target.value);
    });

    headerSearchInput?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        toggleSearchOverlay(false);
        document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Catalog search & sort
    document.getElementById('catalog-search-input')?.addEventListener('input', (event) => {
      syncSearchInputs(event.target.value);
    });

    document.getElementById('sort-select')?.addEventListener('change', (event) => {
      state.sort = event.target.value;
      renderProducts();
    });

    // Category filter tabs
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => setCategoryFilter(tab.dataset.category, false));
    });

    // Reset filters
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      state.sort = 'featured';
      const sortEl = document.getElementById('sort-select');
      if (sortEl) sortEl.value = 'featured';
      syncSearchInputs('');
      setCategoryFilter('all', false);
      showToast('Filters reset');
    });

    // New arrivals & Offers deep-links into catalog
    document.getElementById('view-all-arrivals-btn')?.addEventListener('click', () => {
      setCategoryFilter('new-arrivals', true);
    });

    document.getElementById('shop-offers-btn')?.addEventListener('click', () => {
      state.sort = 'discount';
      const sortEl = document.getElementById('sort-select');
      if (sortEl) sortEl.value = 'discount';
      setCategoryFilter('all', true);
      showToast('Sorted by biggest seasonal discounts');
    });

    // Promo code form in cart
    document.getElementById('promo-form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = document.getElementById('promo-input');
      const feedback = document.getElementById('promo-feedback');
      if (!input || !feedback) return;

      const value = input.value.trim().toUpperCase();
      if (value === PROMO_CODE) {
        state.promoApplied = true;
        saveJson(STORAGE_KEYS.PROMO, true);
        renderCartDrawer();
        showToast('Promo code LUXORA20 applied');
      } else {
        feedback.textContent = `Invalid code. Try ${PROMO_CODE} for 20% off.`;
        feedback.className = 'promo-feedback error';
      }
    });

    // Demo Checkout button
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      const totals = getCartTotals();
      const orderNum = 'LX-' + Math.floor(100000 + Math.random() * 900000);
      const count = state.cart.reduce((sum, item) => sum + item.qty, 0);

      const summaryHtml = `
        <div class="order-summary-box">
          <div><span>Order Reference</span><strong>#${orderNum}</strong></div>
          <div><span>Items</span><span>${count}</span></div>
          <div><span>Subtotal</span><span>${formatCurrencyExact(totals.subtotal)}</span></div>
          ${state.promoApplied ? `<div><span>Promo (${PROMO_CODE})</span><span>−${formatCurrencyExact(totals.discount)}</span></div>` : ''}
          <div><span>Shipping</span><span>${totals.shipping === 0 ? 'Complimentary' : formatCurrencyExact(totals.shipping)}</span></div>
          <div><span>Demo Total</span><span>${formatCurrencyExact(totals.total)}</span></div>
        </div>
      `;

      state.cart = [];
      state.promoApplied = false;
      saveJson(STORAGE_KEYS.CART, state.cart);
      saveJson(STORAGE_KEYS.PROMO, false);
      updateHeaderBadges();
      renderCartDrawer();
      closeAllDrawers();

      openInfoModal(
        'Order Preview Confirmed',
        [
          'Thank you for exploring LUXORA. Because this is a static frontend showcase, no payment was charged and no physical shipment has been created.',
          'Your cart has been cleared and saved locally.'
        ],
        summaryHtml
      );
    });

    // Newsletter validation (explicitly local static preview)
    document.getElementById('newsletter-form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      if (!emailInput || !feedback) return;

      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!isValid) {
        feedback.textContent = 'Please enter a valid email address (for example, name@domain.com).';
        feedback.className = 'form-feedback error';
        emailInput.focus();
        return;
      }

      feedback.textContent =
        'Email format verified locally. Because this is a static site, no subscription was sent to a mailing server.';
      feedback.className = 'form-feedback success';
      emailInput.value = '';
      showToast('Newsletter email validated (local preview)');
    });

    // Contact form validation
    document.getElementById('contact-form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      const feedback = document.getElementById('contact-feedback');

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 10) {
        feedback.textContent = 'Please complete your name, a valid email, and a message of at least 10 characters.';
        feedback.className = 'form-feedback error';
        return;
      }

      feedback.textContent =
        `Thank you, ${name}. Your message was validated locally in this static demo and was not transmitted to a server.`;
      feedback.className = 'form-feedback success';
      event.target.reset();
      showToast('Message validated (static preview)');
    });

    // Back to top button
    document.getElementById('back-to-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     10. Initialization
     ------------------------------------------------------------------------ */

  function init() {
    // Sync current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Render all dynamic catalog sections
    renderCategories();
    renderProducts();
    renderNewArrivals();
    renderReviews();
    renderCartDrawer();
    renderWishlistDrawer();
    updateHeaderBadges();

    // Bind interactive handlers & scroll behaviors
    bindEvents();
    setupScrollEffects();

    // Dismiss page loading curtain swiftly
    const loader = document.getElementById('page-loader');
    if (loader) {
      window.requestAnimationFrame(() => {
        setTimeout(() => loader.classList.add('loaded'), 320);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
