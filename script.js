/* ==========================================================================
   Pickles E-commerce — Interactive Storefront Logic (Vanilla ES6+)
   Fictional demo store — no backend, no real payment processing.
   ========================================================================== */

'use strict';

const WEIGHT_MULTIPLIERS = {
  '250g': 1,
  '500g': 1.85,
  '1kg': 3.5
};

const PRODUCTS = [
  // Section 03: Bestselling Pickles (8 items)
  {
    id: 'mango-pickle',
    name: 'Traditional Mango Pickle',
    section: 'bestseller',
    category: 'mango',
    diet: 'veg',
    image: 'assets/images/Glass_jar_of_mango_pickle_3d683201.png',
    alt: 'Glass jar of Traditional Mango Pickle',
    basePrice250g: 199,
    discountLabel: 'Demo Offer 10% Off',
    demoRating: 4.8,
    demoReviews: 42,
    description: 'Classic raw mango pickle inspired by traditional Indian pantry recipes with balanced tangy and spiced notes.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo glass-style jar',
      ingredientsNote: 'Illustrative demo listing: raw mango style blend with traditional spices.',
      allergenNote: 'May contain mustard (illustrative demo note).'
    }
  },
  {
    id: 'avakaya-pickle',
    name: 'Andhra Avakaya Pickle',
    section: 'bestseller',
    category: 'mango',
    diet: 'veg',
    tags: ['regional'],
    image: 'assets/images/Mango_pickle_in_glass_jar_8098883a.png',
    alt: 'Glass jar of Andhra Avakaya Pickle',
    basePrice250g: 229,
    discountLabel: 'Bestseller Demo',
    demoRating: 4.9,
    demoReviews: 58,
    description: 'Vibrant Andhra-style mango pickle featuring bold red chilli warmth and aromatic mustard notes.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar',
      ingredientsNote: 'Illustrative demo listing: mango cuts, red chilli, and mustard-style seasoning.',
      allergenNote: 'Contains mustard (illustrative demo note).'
    }
  },
  {
    id: 'lemon-pickle',
    name: 'Lemon Pickle',
    section: 'bestseller',
    category: 'lemon',
    diet: 'veg',
    image: 'assets/images/Indian_lemon_pickle_in_jar_9acce8b1.png',
    alt: 'Glass jar of Indian Lemon Pickle',
    basePrice250g: 179,
    discountLabel: '',
    demoRating: 4.7,
    demoReviews: 31,
    description: 'Zesty, tangy lemon pickle crafted to bring bright citrus contrast to steamed rice, parathas, and snacks.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar',
      ingredientsNote: 'Illustrative demo listing: citrus lemon blend with mild traditional spices.'
    }
  },
  {
    id: 'red-chilli-pickle',
    name: 'Red Chilli Pickle',
    section: 'bestseller',
    category: 'chilli',
    diet: 'veg',
    image: 'assets/images/Stuffed_red_chilli_pickle_jar_9448addb.png',
    alt: 'Glass jar of Stuffed Red Chilli Pickle',
    basePrice250g: 199,
    discountLabel: 'Spicy Pick',
    demoRating: 4.8,
    demoReviews: 39,
    description: 'Rich and fiery red chilli pickle with robust spice character tailored for fans of bold heat.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar',
      ingredientsNote: 'Illustrative demo listing: red chilli variety with spiced oil blend.'
    }
  },
  {
    id: 'mixed-vegetable-pickle',
    name: 'Mixed Vegetable Pickle',
    section: 'bestseller',
    category: 'mixed',
    diet: 'veg',
    image: 'assets/images/Mixed_vegetable_pickle_in_jar_94926984.png',
    alt: 'Glass jar of Mixed Vegetable Pickle',
    basePrice250g: 189,
    discountLabel: '',
    demoRating: 4.6,
    demoReviews: 27,
    description: 'An assorted vegetable medley offering crisp texture and familiar traditional masala flavour.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  },
  {
    id: 'gongura-pickle',
    name: 'Gongura Pickle',
    section: 'bestseller',
    category: 'regional',
    diet: 'veg',
    tags: ['mixed'],
    image: 'assets/images/Indian_gongura_leaf_pickle_jar_f75bc477.png',
    alt: 'Glass jar of Indian Gongura Leaf Pickle',
    basePrice250g: 219,
    discountLabel: 'Regional Hit',
    demoRating: 4.9,
    demoReviews: 46,
    description: 'Beloved tangy sorrel-leaf regional specialty inspired by classic Andhra and Telangana dining tables.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar',
      ingredientsNote: 'Illustrative demo listing: gongura leaf style preparation with garlic and chilli.'
    }
  },
  {
    id: 'tomato-pickle',
    name: 'Tomato Pickle',
    section: 'bestseller',
    category: 'regional',
    diet: 'veg',
    image: 'assets/images/Tomato_pickle_in_glass_jar_809e12e6.png',
    alt: 'Glass jar of Tomato Pickle',
    basePrice250g: 179,
    discountLabel: '',
    demoRating: 4.7,
    demoReviews: 34,
    description: 'Savory, tangy South Indian-style tomato pickle suited for dosa, idli, and warm rice.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  },
  {
    id: 'garlic-pickle',
    name: 'Garlic Pickle',
    section: 'bestseller',
    category: 'regional',
    diet: 'veg',
    image: 'assets/images/Garlic_pickle_in_glass_jar_60d9717d.png',
    alt: 'Glass jar of Garlic Pickle',
    basePrice250g: 229,
    discountLabel: 'Demo Offer 5% Off',
    demoRating: 4.8,
    demoReviews: 37,
    description: 'Aromatic whole-clove garlic pickle delivering deep savoury warmth and rich spice notes.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  },

  // Section 09: New Arrivals (6 items)
  {
    id: 'green-chilli-pickle',
    name: 'Green Chilli Pickle',
    section: 'new-arrival',
    category: 'chilli',
    diet: 'veg',
    image: 'assets/images/Indian_chilli_pickles_in_bowls_9eba504a.png',
    alt: 'Indian Chilli Pickles in bowls',
    basePrice250g: 185,
    discountLabel: 'New Demo',
    demoRating: 4.7,
    demoReviews: 14,
    description: 'Sharp, vibrant green chilli pickle balanced with tangy citrus and roasted spice notes.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  },
  {
    id: 'sweet-mango-chutney',
    name: 'Sweet Mango Chutney',
    section: 'new-arrival',
    category: 'mango',
    diet: 'veg',
    image: 'assets/images/Mango_pickle_in_bowl_fe850e0b.png',
    alt: 'Mango pickle served in ceramic bowl',
    basePrice250g: 209,
    discountLabel: 'New Demo',
    demoRating: 4.8,
    demoReviews: 19,
    description: 'Sweet and mildly spiced mango accompaniment ideal for rotis, puris, and savoury snacks.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  },
  {
    id: 'ginger-pickle',
    name: 'Ginger Pickle',
    section: 'new-arrival',
    category: 'regional',
    diet: 'veg',
    image: 'assets/images/South_Indian_breakfast_serving_food_53049dd8.png',
    alt: 'South Indian pickle accompaniment serving',
    basePrice250g: 195,
    discountLabel: 'New Demo',
    demoRating: 4.6,
    demoReviews: 12,
    description: 'Zesty sweet-and-tangy ginger pickle inspired by classic South Indian tiffin accompaniments.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  },
  {
    id: 'chicken-pickle',
    name: 'Traditional Chicken Pickle',
    section: 'new-arrival',
    category: 'nonveg',
    diet: 'nonveg',
    tags: ['regional'],
    image: 'assets/images/Indian_pickle_served_in_bowl_266a8fbd.png',
    alt: 'Spiced non-vegetarian Indian pickle served in brass bowl',
    basePrice250g: 329,
    discountLabel: 'Non-Veg Demo',
    demoRating: 4.9,
    demoReviews: 29,
    description: 'Hearty spiced non-vegetarian pickle featuring classic Andhra-inspired spice blends.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar',
      ingredientsNote: 'Illustrative demo listing: boneless chicken style preparation with traditional spices.'
    }
  },
  {
    id: 'prawn-pickle',
    name: 'Coastal Prawn Pickle',
    section: 'new-arrival',
    category: 'nonveg',
    diet: 'nonveg',
    tags: ['regional'],
    image: 'assets/images/Andhra_pickles_on_banana_leaf_2350c19f.png',
    alt: 'Coastal Andhra pickle spread on banana leaf',
    basePrice250g: 369,
    discountLabel: 'Non-Veg Demo',
    demoRating: 4.8,
    demoReviews: 21,
    description: 'Rich coastal-style prawn pickle seasoned with bold chilli, garlic, and aromatic spices.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar',
      allergenNote: 'Contains shellfish (prawn) — illustrative demo note.'
    }
  },
  {
    id: 'amla-pickle',
    name: 'Amla Pickle',
    section: 'new-arrival',
    category: 'regional',
    diet: 'veg',
    tags: ['mixed'],
    image: 'assets/images/Indian_mixed_vegetable_pickle_in…_1f8f976a.png',
    alt: 'Traditional Indian mixed vegetable and gooseberry pickle',
    basePrice250g: 189,
    discountLabel: 'New Demo',
    demoRating: 4.7,
    demoReviews: 16,
    description: 'Tangy Indian gooseberry pickle prepared in a mild, comforting traditional spice profile.',
    demoInfo: {
      packaging: 'Sealed 250g / 500g / 1kg demo jar'
    }
  }
];

const COMBOS = [
  {
    id: 'combo-traditional-veg',
    name: 'Traditional Veg Combo',
    image: 'assets/images/Indian_pickle_gift_set_photograph_8be7ed9a.png',
    alt: 'Traditional Veg Combo three-jar gift set',
    items: ['Mango Pickle', 'Lemon Pickle', 'Mixed Vegetable Pickle'],
    prices: {
      '250g x 3': 499,
      '500g x 3': 899
    }
  },
  {
    id: 'combo-andhra-special',
    name: 'Andhra Special Combo',
    image: 'assets/images/Indian_pickle_jars_on_runner_12211a21.png',
    alt: 'Andhra Special Combo three-jar regional collection',
    items: ['Avakaya Pickle', 'Gongura Pickle', 'Tomato Pickle'],
    prices: {
      '250g x 3': 549,
      '500g x 3': 979
    }
  },
  {
    id: 'combo-pickle-lovers',
    name: 'Pickle Lovers Combo',
    image: 'assets/images/Jars_of_Indian_pickles_on_7f737499.png',
    alt: 'Pickle Lovers Combo assorted pickle jars',
    items: ['Mango Pickle', 'Red Chilli Pickle', 'Garlic Pickle'],
    prices: {
      '250g x 3': 559,
      '500g x 3': 999
    }
  }
];

const STORAGE_KEYS = {
  cart: 'pickles_demo_cart_v1',
  wishlist: 'pickles_demo_wishlist_v1'
};

const state = {
  cart: [],
  wishlist: [],
  selectedWeights: {},
  selectedComboSizes: {},
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'featured'
};

// Safe storage helpers
function loadStoredData(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStoredData(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function getPriceForWeight(basePrice250g, weight) {
  const multiplier = WEIGHT_MULTIPLIERS[weight] || 1;
  // Round nicely to nearest rupee
  return Math.round(basePrice250g * multiplier);
}

function getSelectedWeight(productId) {
  return state.selectedWeights[productId] || '250g';
}

function getSelectedComboSize(comboId) {
  return state.selectedComboSizes[comboId] || '250g x 3';
}

function findProductById(productId) {
  return PRODUCTS.find((item) => item.id === productId) || null;
}

function findComboById(comboId) {
  return COMBOS.find((item) => item.id === comboId) || null;
}

// Toast Notification
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

// Image Placeholder Fallback Protection (prevents broken image icons if files are missing)
function attachImageFallbackListeners() {
  document.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (target && target.tagName === 'IMG') {
        const frame = target.closest('.media-frame');
        if (frame && !frame.classList.contains('is-fallback')) {
          frame.classList.add('is-fallback');
          const label = document.createElement('span');
          label.className = 'media-fallback-label';
          label.textContent = target.alt || 'Pickles E-commerce Placeholder';
          frame.appendChild(label);
        }
      }
    },
    true
  );
}

// Product Card Markup Generator
function createProductCardHTML(product) {
  const weight = getSelectedWeight(product.id);
  const price = getPriceForWeight(product.basePrice250g, weight);
  const isWishlisted = state.wishlist.includes(product.id);
  const dietLabel = product.diet === 'nonveg' ? 'Non-Veg' : 'Veg';
  const dietClass = product.diet === 'nonveg' ? 'badge-nonveg' : 'badge-veg';

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-media-wrap">
        <div class="media-frame media-square">
          <img src="${product.image}" alt="${product.alt}" loading="lazy" width="700" height="700">
        </div>
      </div>

      <div class="product-body">
        <div class="product-meta-row">
          <div class="product-badges">
            <span class="badge ${dietClass}">${dietLabel}</span>
            ${product.discountLabel ? `<span class="badge badge-discount">${product.discountLabel}</span>` : ''}
          </div>
          <button
            type="button"
            class="wishlist-toggle-btn ${isWishlisted ? 'is-active' : ''}"
            data-action="toggle-wishlist"
            data-id="${product.id}"
            aria-label="${isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}"
            aria-pressed="${isWishlisted}"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <span class="product-category-label">${product.category} pickle</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating" aria-label="Illustrative demo rating ${product.demoRating} out of 5">
          <span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span>${product.demoRating.toFixed(1)} (${product.demoReviews} Demo)</span>
        </div>

        <div class="weight-selector" role="group" aria-label="Select weight for ${product.name}">
          ${['250g', '500g', '1kg']
            .map(
              (size) => `
              <button
                type="button"
                class="weight-btn ${weight === size ? 'is-active' : ''}"
                data-action="select-weight"
                data-id="${product.id}"
                data-weight="${size}"
                aria-pressed="${weight === size}"
              >${size}</button>
            `
            )
            .join('')}
        </div>

        <div class="product-price-row">
          <span class="product-price">${formatINR(price)}</span>
          <span class="product-weight-note">/ ${weight} (Demo)</span>
        </div>

        <div class="product-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="add-to-cart" data-id="${product.id}">
            Add to Cart
          </button>
          <button type="button" class="btn btn-outline btn-sm" data-action="quick-view" data-id="${product.id}" aria-label="Quick view ${product.name}">
            Quick View
          </button>
        </div>
      </div>
    </article>
  `;
}

// Filter & Sort Catalog (Section 03)
function getFilteredCatalogProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  const cat = state.activeCategory;
  const isFiltering = cat !== 'all' || query.length > 0;

  // By default show the 8 bestsellers; when filtering or searching, search across all 14 products (including Non-Veg & New Arrivals)
  let pool = isFiltering
    ? [...PRODUCTS]
    : PRODUCTS.filter((p) => p.section === 'bestseller');

  if (cat === 'veg') {
    pool = pool.filter((p) => p.diet === 'veg');
  } else if (cat === 'nonveg') {
    pool = pool.filter((p) => p.diet === 'nonveg');
  } else if (cat !== 'all') {
    pool = pool.filter((p) => p.category === cat || (p.tags && p.tags.includes(cat)));
  }

  if (query) {
    pool = pool.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  if (state.sortBy === 'price-asc') {
    pool.sort(
      (a, b) =>
        getPriceForWeight(a.basePrice250g, getSelectedWeight(a.id)) -
        getPriceForWeight(b.basePrice250g, getSelectedWeight(b.id))
    );
  } else if (state.sortBy === 'price-desc') {
    pool.sort(
      (a, b) =>
        getPriceForWeight(b.basePrice250g, getSelectedWeight(b.id)) -
        getPriceForWeight(a.basePrice250g, getSelectedWeight(a.id))
    );
  } else if (state.sortBy === 'name-asc') {
    pool.sort((a, b) => a.name.localeCompare(b.name));
  }

  return pool;
}

function renderCatalogGrid() {
  const grid = document.getElementById('bestsellers-grid');
  const statusEl = document.getElementById('active-filter-status');
  const resetBtn = document.getElementById('reset-filters-btn');
  if (!grid) return;

  const items = getFilteredCatalogProducts();
  const isFiltering = state.activeCategory !== 'all' || state.searchQuery.trim().length > 0 || state.sortBy !== 'featured';

  if (resetBtn) {
    resetBtn.hidden = !isFiltering;
  }

  if (statusEl) {
    if (state.activeCategory === 'all' && !state.searchQuery.trim()) {
      statusEl.textContent = `Showing ${items.length} customer favourite demo pickles.`;
    } else {
      const parts = [];
      if (state.activeCategory !== 'all') parts.push(`Category: ${state.activeCategory}`);
      if (state.searchQuery.trim()) parts.push(`Search: "${state.searchQuery.trim()}"`);
      statusEl.textContent = `Showing ${items.length} matching demo product${items.length === 1 ? '' : 's'} (${parts.join(' • ')}).`;
    }
  }

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog-state">
        <h3>No matching demo pickles found</h3>
        <p>Try clearing your search or switching back to All Bestsellers.</p>
        <button type="button" class="btn btn-primary" id="empty-reset-btn">Show All Bestsellers</button>
      </div>
    `;
    const emptyReset = document.getElementById('empty-reset-btn');
    if (emptyReset) {
      emptyReset.addEventListener('click', resetCatalogFilters);
    }
    return;
  }

  grid.innerHTML = items.map(createProductCardHTML).join('');
}

function renderNewArrivalsGrid() {
  const grid = document.getElementById('new-arrivals-grid');
  if (!grid) return;
  const arrivals = PRODUCTS.filter((p) => p.section === 'new-arrival');
  grid.innerHTML = arrivals.map(createProductCardHTML).join('');
}

function renderComboGrid() {
  const grid = document.getElementById('combos-grid');
  if (!grid) return;

  grid.innerHTML = COMBOS.map((combo) => {
    const selectedSize = getSelectedComboSize(combo.id);
    const price = combo.prices[selectedSize];
    return `
      <article class="combo-card" data-combo-id="${combo.id}">
        <div class="media-frame media-4x3">
          <img src="${combo.image}" alt="${combo.alt}" loading="lazy" width="800" height="600">
        </div>
        <div class="combo-body">
          <span class="product-category-label">Special Combo Pack</span>
          <h3>${combo.name}</h3>
          <ul class="combo-items-list">
            ${combo.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>

          <div class="weight-selector" role="group" aria-label="Select pack size for ${combo.name}">
            ${Object.keys(combo.prices)
              .map(
                (size) => `
                <button
                  type="button"
                  class="weight-btn ${selectedSize === size ? 'is-active' : ''}"
                  data-action="select-combo-size"
                  data-id="${combo.id}"
                  data-size="${size}"
                  aria-pressed="${selectedSize === size}"
                >${size}</button>
              `
              )
              .join('')}
          </div>

          <div class="combo-price-row">
            <span class="combo-price">${formatINR(price)}</span>
            <span class="product-weight-note">Demo Pack (${selectedSize})</span>
          </div>

          <button type="button" class="btn btn-secondary btn-full" data-action="add-combo-to-cart" data-id="${combo.id}">
            Add Combo to Cart
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// Cart Functions
function addItemToCart({ id, name, variant, price, image, qty = 1 }) {
  const cartKey = `${id}__${variant}`;
  const existing = state.cart.find((entry) => entry.cartKey === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ cartKey, id, name, variant, price, image, qty });
  }
  saveStoredData(STORAGE_KEYS.cart, state.cart);
  updateCartUI();
  showToast(`Added ${name} (${variant}) to demo cart.`);
}

function updateCartQuantity(cartKey, delta) {
  const index = state.cart.findIndex((entry) => entry.cartKey === cartKey);
  if (index === -1) return;
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveStoredData(STORAGE_KEYS.cart, state.cart);
  updateCartUI();
}

function removeFromCart(cartKey) {
  state.cart = state.cart.filter((entry) => entry.cartKey !== cartKey);
  saveStoredData(STORAGE_KEYS.cart, state.cart);
  updateCartUI();
}

function getCartTotals() {
  return state.cart.reduce(
    (acc, item) => {
      acc.count += item.qty;
      acc.subtotal += item.price * item.qty;
      return acc;
    },
    { count: 0, subtotal: 0 }
  );
}

function updateCartUI() {
  const { count, subtotal } = getCartTotals();
  const cartCountBadge = document.getElementById('cart-count');
  const accountCartCount = document.getElementById('account-cart-count');
  const subtotalEl = document.getElementById('cart-subtotal');
  const container = document.getElementById('cart-items-container');
  const checkoutBtn = document.getElementById('proceed-checkout-btn');

  if (cartCountBadge) cartCountBadge.textContent = String(count);
  if (accountCartCount) accountCartCount.textContent = String(count);
  if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
  if (checkoutBtn) checkoutBtn.disabled = state.cart.length === 0;

  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Your demo shopping cart is currently empty.</p>
        <p>Select a weight and click <strong>Add to Cart</strong> on any pickle or combo pack.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="media-frame cart-item-img">
          <img src="${item.image}" alt="${item.name}" width="70" height="70">
        </div>
        <div class="cart-item-details">
          <h3>${item.name}</h3>
          <div class="cart-item-meta">${item.variant} &bull; ${formatINR(item.price)} each</div>
          <div class="cart-item-controls">
            <div class="qty-stepper" role="group" aria-label="Quantity for ${item.name}">
              <button type="button" class="qty-btn" data-cart-action="dec" data-key="${item.cartKey}" aria-label="Decrease quantity">-</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-cart-action="inc" data-key="${item.cartKey}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-action="remove" data-key="${item.cartKey}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

// Wishlist Functions
function toggleWishlist(productId) {
  const product = findProductById(productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast(`${product.name} saved to wishlist.`);
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`${product.name} removed from wishlist.`);
  }
  saveStoredData(STORAGE_KEYS.wishlist, state.wishlist);
  updateWishlistUI();
  renderCatalogGrid();
  renderNewArrivalsGrid();
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlist-count');
  const accountBadge = document.getElementById('account-wishlist-count');
  const container = document.getElementById('wishlist-items-container');
  const count = state.wishlist.length;

  if (badge) badge.textContent = String(count);
  if (accountBadge) accountBadge.textContent = String(count);
  if (!container) return;

  if (count === 0) {
    container.innerHTML = `<p class="modal-subtitle">No pickles saved in your demo wishlist yet. Click the heart icon on any pickle card to save it here.</p>`;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const p = findProductById(id);
      if (!p) return '';
      const weight = getSelectedWeight(p.id);
      const price = getPriceForWeight(p.basePrice250g, weight);
      return `
        <div class="wishlist-item">
          <div class="media-frame" style="width:64px;height:64px;">
            <img src="${p.image}" alt="${p.name}" width="64" height="64">
          </div>
          <div>
            <strong>${p.name}</strong>
            <div class="cart-item-meta">${formatINR(price)} / ${weight}</div>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" data-wishlist-action="add" data-id="${p.id}">Add</button>
            <button type="button" class="btn btn-ghost btn-sm" data-wishlist-action="remove" data-id="${p.id}" aria-label="Remove ${p.name} from wishlist">&times;</button>
          </div>
        </div>
      `;
    })
    .join('');
}

// Product Quick-View Modal
function openQuickView(productId) {
  const product = findProductById(productId);
  const modal = document.getElementById('quickview-modal');
  const body = document.getElementById('quickview-body');
  if (!product || !modal || !body) return;

  let activeWeight = getSelectedWeight(product.id);
  let qty = 1;

  const renderQuickViewContent = () => {
    const price = getPriceForWeight(product.basePrice250g, activeWeight);
    const isWishlisted = state.wishlist.includes(product.id);
    const info = product.demoInfo || {};

    body.innerHTML = `
      <div class="media-frame media-square">
        <img src="${product.image}" alt="${product.alt}" width="700" height="700">
      </div>
      <div class="quickview-details">
        <span class="section-eyebrow">${product.diet === 'nonveg' ? 'Non-Vegetarian Pickle' : 'Vegetarian Pickle'} &bull; ${product.category}</span>
        <h2 id="qv-title">${product.name}</h2>
        <div class="product-rating">
          <span class="stars" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span>${product.demoRating.toFixed(1)} (${product.demoReviews} Illustrative Demo Reviews)</span>
        </div>
        <p>${product.description}</p>

        <div>
          <strong style="display:block;margin-bottom:0.4rem;font-size:0.9rem;">Select Weight:</strong>
          <div class="weight-selector">
            ${['250g', '500g', '1kg']
              .map(
                (w) => `
                <button type="button" class="weight-btn ${activeWeight === w ? 'is-active' : ''}" data-qv-weight="${w}">${w}</button>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="product-price-row">
          <span class="product-price">${formatINR(price * qty)}</span>
          <span class="product-weight-note">${formatINR(price)} / ${activeWeight} (Demo)</span>
        </div>

        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span style="font-size:0.9rem;font-weight:600;">Quantity:</span>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" id="qv-qty-dec" aria-label="Decrease quantity">-</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" id="qv-qty-inc" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <div class="quickview-notes">
          <p style="margin-bottom:0.35rem;"><strong>Packaging:</strong> ${info.packaging || 'Standard demo jar packaging'}</p>
          ${info.ingredientsNote ? `<p style="margin-bottom:0.35rem;"><strong>Ingredients Note:</strong> ${info.ingredientsNote}</p>` : ''}
          ${info.allergenNote ? `<p style="margin-bottom:0;"><strong>Allergen Info:</strong> ${info.allergenNote}</p>` : ''}
          ${!info.ingredientsNote && !info.allergenNote ? `<p style="margin-bottom:0;">Additional ingredient or allergen notes are not specified for this demo item.</p>` : ''}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:0.4rem;">
          <button type="button" class="btn btn-primary" id="qv-add-cart" style="flex:1;">Add to Cart</button>
          <button type="button" class="btn btn-outline" id="qv-toggle-wishlist">${isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}</button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-qv-weight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeWeight = btn.dataset.qvWeight;
        state.selectedWeights[product.id] = activeWeight;
        renderQuickViewContent();
        renderCatalogGrid();
        renderNewArrivalsGrid();
      });
    });

    const decBtn = document.getElementById('qv-qty-dec');
    const incBtn = document.getElementById('qv-qty-inc');
    if (decBtn) decBtn.addEventListener('click', () => { if (qty > 1) { qty -= 1; renderQuickViewContent(); } });
    if (incBtn) incBtn.addEventListener('click', () => { qty += 1; renderQuickViewContent(); });

    const addBtn = document.getElementById('qv-add-cart');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addItemToCart({
          id: product.id,
          name: product.name,
          variant: activeWeight,
          price,
          image: product.image,
          qty
        });
        closeModal(modal);
        openCartDrawer();
      });
    }

    const wlBtn = document.getElementById('qv-toggle-wishlist');
    if (wlBtn) {
      wlBtn.addEventListener('click', () => {
        toggleWishlist(product.id);
        renderQuickViewContent();
      });
    }
  };

  renderQuickViewContent();
  openModal(modal);
}

// Section 10: Product Info & Spec Lookup
function initProductSpecLookup() {
  const select = document.getElementById('info-product-select');
  const result = document.getElementById('spec-lookup-result');
  if (!select || !result) return;

  select.innerHTML = PRODUCTS.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');

  const renderInfo = () => {
    const p = findProductById(select.value);
    if (!p) return;
    const info = p.demoInfo || {};
    const lines = [
      `<p><strong>Product:</strong> ${p.name} (${p.diet === 'nonveg' ? 'Non-Veg' : 'Veg'})</p>`,
      `<p><strong>Available Weights:</strong> 250g (${formatINR(p.basePrice250g)}), 500g (${formatINR(getPriceForWeight(p.basePrice250g, '500g'))}), 1kg (${formatINR(getPriceForWeight(p.basePrice250g, '1kg'))}) — illustrative demo prices</p>`
    ];
    if (info.packaging) {
      lines.push(`<p><strong>Packaging:</strong> ${info.packaging}</p>`);
    }
    if (info.ingredientsNote) {
      lines.push(`<p><strong>Ingredient Info:</strong> ${info.ingredientsNote}</p>`);
    }
    if (info.allergenNote) {
      lines.push(`<p><strong>Allergen Info:</strong> ${info.allergenNote}</p>`);
    }
    if (!info.ingredientsNote && !info.allergenNote) {
      lines.push(`<p><strong>Product Notes:</strong> Specific ingredient and allergen notes are not listed in the demo data for this item.</p>`);
    }
    result.innerHTML = lines.join('');
  };

  select.addEventListener('change', renderInfo);
  renderInfo();
}

// Drawer & Modal Helpers
function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const toast = document.getElementById('toast-notification');
  if (toast) toast.hidden = true;
  if (!drawer || !backdrop) return;
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  });
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop) return;
  backdrop.classList.remove('is-open');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    if (!drawer.classList.contains('is-open')) {
      backdrop.hidden = true;
    }
  }, 280);
}

function openMobileNav() {
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const toggle = document.getElementById('mobile-menu-toggle');
  if (!drawer || !backdrop) return;
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  });
}

function closeMobileNav() {
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const toggle = document.getElementById('mobile-menu-toggle');
  if (!drawer || !backdrop) return;
  backdrop.classList.remove('is-open');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  setTimeout(() => {
    if (!drawer.classList.contains('is-open')) {
      backdrop.hidden = true;
    }
  }, 280);
}

function openModal(modal) {
  if (!modal) return;
  modal.hidden = false;
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
}

// Category Filter & Search Sync
function setCategoryFilter(category, { scrollToCatalog = false } = {}) {
  state.activeCategory = category || 'all';
  document.querySelectorAll('#category-filter-pills .filter-pill').forEach((pill) => {
    const isMatch = pill.dataset.category === state.activeCategory;
    pill.classList.toggle('is-active', isMatch);
  });
  renderCatalogGrid();
  if (scrollToCatalog) {
    const section = document.getElementById('bestsellers');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }
}

function setSearchQuery(query, { scrollToCatalog = false } = {}) {
  state.searchQuery = query;
  const inlineInput = document.getElementById('catalog-search-input');
  const headerInput = document.getElementById('header-search-input');
  if (inlineInput && inlineInput.value !== query) inlineInput.value = query;
  if (headerInput && headerInput.value !== query) headerInput.value = query;
  renderCatalogGrid();
  if (scrollToCatalog) {
    const section = document.getElementById('bestsellers');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }
}

function resetCatalogFilters() {
  state.activeCategory = 'all';
  state.searchQuery = '';
  state.sortBy = 'featured';
  const sortSelect = document.getElementById('catalog-sort');
  const inlineInput = document.getElementById('catalog-search-input');
  const headerInput = document.getElementById('header-search-input');
  if (sortSelect) sortSelect.value = 'featured';
  if (inlineInput) inlineInput.value = '';
  if (headerInput) headerInput.value = '';
  setCategoryFilter('all');
}

// Demo Checkout Logic
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast('Add at least one item to your cart before opening demo checkout.');
    return;
  }
  const modal = document.getElementById('checkout-modal');
  const formView = document.getElementById('checkout-form-view');
  const confirmView = document.getElementById('checkout-confirmation-view');
  const summaryContainer = document.getElementById('checkout-summary-items');
  const totalEl = document.getElementById('checkout-total-amount');
  const feedback = document.getElementById('checkout-feedback');

  if (!modal || !formView || !confirmView || !summaryContainer || !totalEl) return;

  formView.hidden = false;
  confirmView.hidden = true;
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'form-feedback';
  }

  const { subtotal } = getCartTotals();
  summaryContainer.innerHTML = state.cart
    .map(
      (item) => `
      <div class="checkout-summary-row">
        <span>${item.name} (${item.variant}) &times; ${item.qty}</span>
        <strong>${formatINR(item.price * item.qty)}</strong>
      </div>
    `
    )
    .join('');
  totalEl.textContent = formatINR(subtotal);

  closeCartDrawer();
  openModal(modal);
}

// Form Validation Helpers
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

// Event Bindings
function bindEvents() {
  // Product Grid Interactions (Bestsellers & New Arrivals)
  ['bestsellers-grid', 'new-arrivals-grid'].forEach((gridId) => {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      const product = findProductById(id);
      if (!product) return;

      if (action === 'select-weight') {
        state.selectedWeights[id] = btn.dataset.weight;
        renderCatalogGrid();
        renderNewArrivalsGrid();
      } else if (action === 'add-to-cart') {
        const weight = getSelectedWeight(id);
        const price = getPriceForWeight(product.basePrice250g, weight);
        addItemToCart({
          id: product.id,
          name: product.name,
          variant: weight,
          price,
          image: product.image,
          qty: 1
        });
      } else if (action === 'toggle-wishlist') {
        toggleWishlist(id);
      } else if (action === 'quick-view') {
        openQuickView(id);
      }
    });
  });

  // Combo Grid Interactions
  const comboGrid = document.getElementById('combos-grid');
  if (comboGrid) {
    comboGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const combo = findComboById(id);
      if (!combo) return;

      if (btn.dataset.action === 'select-combo-size') {
        state.selectedComboSizes[id] = btn.dataset.size;
        renderComboGrid();
      } else if (btn.dataset.action === 'add-combo-to-cart') {
        const size = getSelectedComboSize(id);
        addItemToCart({
          id: combo.id,
          name: combo.name,
          variant: size,
          price: combo.prices[size],
          image: combo.image,
          qty: 1
        });
      }
    });
  }

  // Category Filter Pills
  const pillsContainer = document.getElementById('category-filter-pills');
  if (pillsContainer) {
    pillsContainer.addEventListener('click', (event) => {
      const pill = event.target.closest('[data-category]');
      if (!pill) return;
      setCategoryFilter(pill.dataset.category);
    });
  }

  // Links with data-filter-category across Header, Categories, Regional, Footer
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-filter-category]');
    if (!link) return;
    setCategoryFilter(link.dataset.filterCategory, { scrollToCatalog: true });
    closeMobileNav();
  });

  // Sort & Search Controls
  const sortSelect = document.getElementById('catalog-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sortBy = sortSelect.value;
      renderCatalogGrid();
    });
  }

  const inlineSearch = document.getElementById('catalog-search-input');
  if (inlineSearch) {
    inlineSearch.addEventListener('input', () => {
      setSearchQuery(inlineSearch.value);
    });
  }

  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetCatalogFilters);
  }

  // Header Search Toggle & Submit
  const headerSearchToggle = document.getElementById('header-search-toggle');
  const headerSearchBar = document.getElementById('header-search-bar');
  const headerSearchInput = document.getElementById('header-search-input');
  const headerSearchClose = document.getElementById('header-search-close');
  const headerSearchForm = document.getElementById('header-search-form');

  if (headerSearchToggle && headerSearchBar) {
    headerSearchToggle.addEventListener('click', () => {
      const willOpen = headerSearchBar.hidden;
      headerSearchBar.hidden = !willOpen;
      headerSearchToggle.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && headerSearchInput) {
        headerSearchInput.focus();
      }
    });
  }

  if (headerSearchClose && headerSearchBar) {
    headerSearchClose.addEventListener('click', () => {
      headerSearchBar.hidden = true;
      if (headerSearchToggle) headerSearchToggle.setAttribute('aria-expanded', 'false');
    });
  }

  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      setSearchQuery(headerSearchInput.value, { scrollToCatalog: true });
    });
  }

  // Mobile Menu Drawer & Submenu
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileClose = document.getElementById('mobile-nav-close');
  const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
  if (mobileToggle) mobileToggle.addEventListener('click', openMobileNav);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileNav);

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    if (!link.dataset.filterCategory) {
      link.addEventListener('click', closeMobileNav);
    }
  });

  document.querySelectorAll('.mobile-submenu-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (submenu) submenu.hidden = expanded;
      const icon = btn.querySelector('span');
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  });

  const mobileSearchForm = document.getElementById('mobile-search-form');
  const mobileSearchInput = document.getElementById('mobile-search-input');
  if (mobileSearchForm && mobileSearchInput) {
    mobileSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      closeMobileNav();
      setSearchQuery(mobileSearchInput.value, { scrollToCatalog: true });
    });
  }

  // Cart Drawer Controls
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const mobileCartBtn = document.getElementById('mobile-cart-btn');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);
  if (mobileCartBtn) {
    mobileCartBtn.addEventListener('click', () => {
      closeMobileNav();
      openCartDrawer();
    });
  }

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-cart-action]');
      if (!btn) return;
      const action = btn.dataset.cartAction;
      const key = btn.dataset.key;
      if (action === 'inc') updateCartQuantity(key, 1);
      else if (action === 'dec') updateCartQuantity(key, -1);
      else if (action === 'remove') removeFromCart(key);
    });
  }

  if (proceedCheckoutBtn) {
    proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
  }

  // Wishlist & Account Modals
  const wishlistModal = document.getElementById('wishlist-modal');
  const wishlistBtn = document.getElementById('wishlist-modal-btn');
  const mobileWishlistBtn = document.getElementById('mobile-wishlist-btn');
  const wishlistClose = document.getElementById('wishlist-close-btn');
  const wishlistContainer = document.getElementById('wishlist-items-container');

  if (wishlistBtn) wishlistBtn.addEventListener('click', () => openModal(wishlistModal));
  if (mobileWishlistBtn) {
    mobileWishlistBtn.addEventListener('click', () => {
      closeMobileNav();
      openModal(wishlistModal);
    });
  }
  if (wishlistClose) wishlistClose.addEventListener('click', () => closeModal(wishlistModal));

  if (wishlistContainer) {
    wishlistContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-wishlist-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.wishlistAction === 'remove') {
        toggleWishlist(id);
      } else if (btn.dataset.wishlistAction === 'add') {
        const p = findProductById(id);
        if (!p) return;
        const weight = getSelectedWeight(id);
        addItemToCart({
          id: p.id,
          name: p.name,
          variant: weight,
          price: getPriceForWeight(p.basePrice250g, weight),
          image: p.image,
          qty: 1
        });
      }
    });
  }

  const accountModal = document.getElementById('account-modal');
  const accountBtn = document.getElementById('account-modal-btn');
  const accountClose = document.getElementById('account-close-btn');
  const accountOpenWishlist = document.getElementById('account-open-wishlist');
  const accountOpenCart = document.getElementById('account-open-cart');

  if (accountBtn) accountBtn.addEventListener('click', () => openModal(accountModal));
  if (accountClose) accountClose.addEventListener('click', () => closeModal(accountModal));
  if (accountOpenWishlist) {
    accountOpenWishlist.addEventListener('click', () => {
      closeModal(accountModal);
      openModal(wishlistModal);
    });
  }
  if (accountOpenCart) {
    accountOpenCart.addEventListener('click', () => {
      closeModal(accountModal);
      openCartDrawer();
    });
  }

  // Quick View & Checkout Modal Close
  const qvModal = document.getElementById('quickview-modal');
  const qvClose = document.getElementById('qv-close-btn');
  if (qvClose) qvClose.addEventListener('click', () => closeModal(qvModal));

  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutClose = document.getElementById('checkout-close-btn');
  const checkoutDone = document.getElementById('checkout-done-btn');
  if (checkoutClose) checkoutClose.addEventListener('click', () => closeModal(checkoutModal));
  if (checkoutDone) checkoutDone.addEventListener('click', () => closeModal(checkoutModal));

  // Backdrop click closes modals
  document.querySelectorAll('.modal-backdrop').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Floating Bottom-Right WhatsApp Demo Widget
  const whatsappFab = document.getElementById('whatsapp-fab');
  const whatsappPopover = document.getElementById('whatsapp-popover');
  const whatsappClose = document.getElementById('whatsapp-close-btn');
  const whatsappBrowse = document.getElementById('whatsapp-browse-btn');
  const whatsappContact = document.getElementById('whatsapp-contact-btn');

  const setWhatsAppOpen = (open) => {
    if (!whatsappPopover || !whatsappFab) return;
    whatsappPopover.hidden = !open;
    whatsappFab.setAttribute('aria-expanded', String(open));
  };

  if (whatsappFab && whatsappPopover) {
    whatsappFab.addEventListener('click', () => {
      setWhatsAppOpen(whatsappPopover.hidden);
    });
  }
  if (whatsappClose) {
    whatsappClose.addEventListener('click', () => setWhatsAppOpen(false));
  }
  if (whatsappBrowse) {
    whatsappBrowse.addEventListener('click', () => setWhatsAppOpen(false));
  }
  if (whatsappContact) {
    whatsappContact.addEventListener('click', () => setWhatsAppOpen(false));
  }

  // Escape key closes active overlays
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeCartDrawer();
    closeMobileNav();
    setWhatsAppOpen(false);
    document.querySelectorAll('.modal-backdrop').forEach((modal) => {
      if (!modal.hidden) closeModal(modal);
    });
  });

  // Demo Checkout Form Submission
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('checkout-name').value.trim();
      const email = document.getElementById('checkout-email').value.trim();
      const phone = document.getElementById('checkout-phone').value.trim();
      const address = document.getElementById('checkout-address').value.trim();
      const feedback = document.getElementById('checkout-feedback');

      if (!name || !isValidEmail(email) || !isValidPhone(phone) || address.length < 8) {
        if (feedback) {
          feedback.textContent = 'Please complete all fields with a valid email, 10+ digit phone number, and delivery address.';
          feedback.className = 'form-feedback is-error';
        }
        return;
      }

      const demoRef = `DEMO-PKL-${Math.floor(1000 + Math.random() * 9000)}`;
      const { subtotal } = getCartTotals();

      state.cart = [];
      saveStoredData(STORAGE_KEYS.cart, state.cart);
      updateCartUI();
      checkoutForm.reset();

      const formView = document.getElementById('checkout-form-view');
      const confirmView = document.getElementById('checkout-confirmation-view');
      const confirmText = document.getElementById('checkout-confirmation-text');
      if (formView) formView.hidden = true;
      if (confirmView) confirmView.hidden = false;
      if (confirmText) {
        confirmText.textContent = `Thank you, ${name}. Your demonstration order (${demoRef}) totalling ${formatINR(subtotal)} has been confirmed locally. No payment was charged and no real order was submitted.`;
      }
    });
  }

  // FAQ Accordion
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.addEventListener('click', (event) => {
      const btn = event.target.closest('.faq-question');
      if (!btn) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  }

  // Newsletter Form Validation (Demo)
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      const email = emailInput ? emailInput.value.trim() : '';

      if (!isValidEmail(email)) {
        if (feedback) {
          feedback.textContent = 'Please enter a valid email address (for example, name@example.com).';
          feedback.className = 'form-feedback is-error';
        }
        return;
      }

      if (feedback) {
        feedback.textContent = `Demo confirmation: ${email} validated! This is a front-end demonstration — no email was subscribed or stored.`;
        feedback.className = 'form-feedback is-success';
      }
      newsletterForm.reset();
    });
  }

  // Contact Form Validation (Demo)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const enquiry = document.getElementById('contact-enquiry').value;
      const message = document.getElementById('contact-message').value.trim();
      const feedback = document.getElementById('contact-feedback');

      if (!name || !isValidEmail(email) || !isValidPhone(phone) || !subject || message.length < 10) {
        if (feedback) {
          feedback.textContent = 'Please fill in your name, a valid email, a 10+ digit phone number, subject, and a message of at least 10 characters.';
          feedback.className = 'form-feedback is-error';
        }
        return;
      }

      if (feedback) {
        feedback.textContent = `Demo confirmation: Thank you, ${name}. Your "${enquiry}" enquiry was validated on the front end. No data was sent to a real backend.`;
        feedback.className = 'form-feedback is-success';
      }
      contactForm.reset();
    });
  }
}

// Initialize Storefront
function init() {
  state.cart = loadStoredData(STORAGE_KEYS.cart, []);
  state.wishlist = loadStoredData(STORAGE_KEYS.wishlist, []);

  attachImageFallbackListeners();
  renderCatalogGrid();
  renderNewArrivalsGrid();
  renderComboGrid();
  initProductSpecLookup();
  updateCartUI();
  updateWishlistUI();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
