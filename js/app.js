(function () {
  const DATA = window.KISHALAY_DATA;
  const CART_KEY = 'kishalay_organics_cart_v1';

  const state = {
    cart: loadCart(),
    selectedCategory: 'All Categories',
    searchQuery: '',
    selectedVariants: {}, // productId -> variant index
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch {
      // ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function attachImageFallbacks(root = document) {
    root.querySelectorAll('img[data-fallback]').forEach((img) => {
      if (img.dataset.bound) return;
      img.dataset.bound = '1';
      img.addEventListener('error', () => {
        const box = document.createElement('div');
        box.className = 'img-fallback-box';
        box.textContent = img.dataset.fallback || img.alt || 'Kishalay Organics';
        img.replaceWith(box);
      });
    });
  }

  // Cart operations
  function addToCart(product, variant) {
    const idx = state.cart.findIndex(
      (i) => i.id === product.id && i.variant === variant.label
    );
    if (idx > -1) {
      state.cart[idx].quantity += 1;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        variant: variant.label,
        price: variant.price,
        image: product.image,
        quantity: 1,
      });
    }
    saveCart();
    renderProducts();
    renderCart();
  }

  function updateQty(id, variantLabel, nextQty) {
    if (nextQty <= 0) {
      state.cart = state.cart.filter(
        (i) => !(i.id === id && i.variant === variantLabel)
      );
    } else {
      state.cart = state.cart.map((i) =>
        i.id === id && i.variant === variantLabel
          ? { ...i, quantity: nextQty }
          : i
      );
    }
    saveCart();
    renderProducts();
    renderCart();
  }

  function removeItem(id, variantLabel) {
    state.cart = state.cart.filter(
      (i) => !(i.id === id && i.variant === variantLabel)
    );
    saveCart();
    renderProducts();
    renderCart();
  }

  // Static section renderers
  function renderStaticSections() {
    document.getElementById('stats-bar').innerHTML = DATA.stats
      .map(
        (s) => `
        <div class="stat-item">
          <span class="stat-value">${escapeHtml(s.value)}</span>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>`
      )
      .join('');

    document.getElementById('features-grid').innerHTML = DATA.features
      .map(
        (f) => `
        <div class="feature-card">
          <div class="feature-icon" aria-hidden="true">${f.icon}</div>
          <div>
            <h3>${escapeHtml(f.title)}</h3>
            <p>${escapeHtml(f.description)}</p>
          </div>
        </div>`
      )
      .join('');

    document.getElementById('collections-track').innerHTML = DATA.collections
      .map(
        (col) => `
        <button type="button" class="collection-card" data-scroll-to="${col.targetId}">
          <img src="${col.image}" alt="${escapeHtml(col.title)}" loading="lazy" data-fallback="${escapeHtml(col.title)}" />
          <div class="collection-overlay">
            <span class="collection-badge">${escapeHtml(col.badge)}</span>
            <div>
              <h3>${escapeHtml(col.title)}</h3>
              <p>${escapeHtml(col.subtitle)}</p>
            </div>
          </div>
        </button>`
      )
      .join('');

    renderCategories();

    document.getElementById('beliefs-grid').innerHTML = DATA.beliefs
      .map(
        (b) => `
        <article class="belief-card">
          <div class="belief-icon" aria-hidden="true">${b.icon}</div>
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.description)}</p>
        </article>`
      )
      .join('');

    document.getElementById('search-tags-list').innerHTML = DATA.searchTags
      .map(
        (tag) =>
          `<button type="button" class="search-tag-pill" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
      )
      .join('');

    document.getElementById('trust-strip-grid').innerHTML = DATA.trustStrip
      .map(
        (item) => `
        <div class="trust-item">
          <span class="trust-item-icon" aria-hidden="true">${item.icon}</span>
          <span>${escapeHtml(item.label)}</span>
        </div>`
      )
      .join('');

    attachImageFallbacks();
  }

  function renderCategories() {
    const track = document.getElementById('categories-track');
    track.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button type="button" class="category-card ${state.selectedCategory === cat.filterKey ? 'active' : ''}" data-category="${escapeHtml(cat.filterKey)}">
          <div class="category-thumb">
            <img src="${cat.image}" alt="${escapeHtml(cat.name)}" loading="lazy" data-fallback="${escapeHtml(cat.name)}" />
          </div>
          <h3>${escapeHtml(cat.name)}</h3>
          <span>${escapeHtml(cat.subtitle)}</span>
        </button>`
      )
      .join('');
    attachImageFallbacks(track);
  }

  function filterList(list) {
    const q = state.searchQuery.trim().toLowerCase();
    return list.filter((p) => {
      const catOk =
        state.selectedCategory === 'All Categories' ||
        p.category === state.selectedCategory;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }

  function renderProductGrid(containerId, products) {
    const container = document.getElementById(containerId);
    if (products.length === 0) {
      container.innerHTML = `
        <div class="empty-products">
          <h3>No matching products in this section</h3>
          <p style="margin: 0.4rem 0 1rem; font-size: 0.875rem; color: rgba(43,43,43,0.7);">
            Try clearing your search or category filter to view all organic harvests.
          </p>
          <button type="button" class="btn btn-primary" data-reset-filters>Show All Products</button>
        </div>`;
      return;
    }

    container.innerHTML = products
      .map((product) => {
        const varIdx = state.selectedVariants[product.id] ?? 0;
        const variant = product.variants[varIdx] || product.variants[0];
        const cartItem = state.cart.find(
          (i) => i.id === product.id && i.variant === variant.label
        );
        const hasDiscount = typeof product.discount === 'number' && product.discount > 0;
        const hasRating = typeof product.rating === 'number' && product.rating > 0;

        return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-img-wrap">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" data-fallback="${escapeHtml(product.name)}" />
            ${hasDiscount ? `<span class="discount-badge">₹${product.discount} OFF</span>` : ''}
            <span class="product-cat-pill">${escapeHtml(product.category)}</span>
          </div>
          <div class="product-body">
            <div>
              <div class="product-title-row">
                <h3>${escapeHtml(product.name)}</h3>
                ${hasRating ? `<span class="rating-badge">&#9733; ${product.rating.toFixed(1)}</span>` : ''}
              </div>
              <div class="product-origin">${escapeHtml(product.origin)}</div>
              <p class="product-desc">${escapeHtml(product.description)}</p>
            </div>

            <div>
              <div class="variant-row">
                ${product.variants
                  .map(
                    (v, i) => `
                  <button type="button" class="variant-btn ${i === varIdx ? 'active' : ''}" data-variant-idx="${i}" data-product-id="${product.id}">
                    ${escapeHtml(v.label)}
                  </button>`
                  )
                  .join('')}
              </div>

              <div class="product-footer">
                <div>
                  <span class="product-price">₹${variant.price.toFixed(2)}</span>
                  <span class="product-pack-note">Pack of ${escapeHtml(variant.label)}</span>
                </div>
                ${
                  cartItem
                    ? `<div class="qty-stepper">
                        <button type="button" data-qty-action="dec" data-product-id="${product.id}" data-variant="${escapeHtml(variant.label)}" aria-label="Decrease quantity">&minus;</button>
                        <span>${cartItem.quantity}</span>
                        <button type="button" data-qty-action="inc" data-product-id="${product.id}" data-variant="${escapeHtml(variant.label)}" aria-label="Increase quantity">+</button>
                      </div>`
                    : `<button type="button" class="add-cart-btn" data-add-id="${product.id}">Add to Cart</button>`
                }
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');

    attachImageFallbacks(container);
  }

  function renderCatalogTabs() {
    const tabs = ['All Categories', 'Oil', 'Staples', 'Teas', 'Ghee', 'Condiments & Edibles'];
    const wrap = document.getElementById('catalog-filter-tabs');
    if (!wrap) return;
    wrap.innerHTML = tabs
      .map(
        (cat) => `
        <button type="button" class="catalog-tab-btn ${state.selectedCategory === cat ? 'active' : ''}" data-catalog-tab="${escapeHtml(cat)}">
          ${escapeHtml(cat === 'All Categories' ? 'All (20)' : cat)}
        </button>`
      )
      .join('');
  }

  function renderProducts() {
    renderProductGrid('deal-products-grid', filterList(DATA.dealProducts));
    renderProductGrid('just-arrived-grid', filterList(DATA.justArrivedProducts));
    renderProductGrid('catalog-products-grid', filterList(DATA.catalogProducts));
    renderCatalogTabs();

    const parts = [];
    if (state.selectedCategory !== 'All Categories') parts.push(state.selectedCategory);
    if (state.searchQuery.trim()) parts.push(`"${state.searchQuery.trim()}"`);
    const label = parts.join(' • ');

    ['reset-filter-btn-deal', 'reset-filter-btn-new'].forEach((id) => {
      const btn = document.getElementById(id);
      if (label) {
        btn.textContent = `Showing: ${label} • Clear`;
        btn.classList.remove('hidden');
      } else {
        btn.classList.add('hidden');
      }
    });
  }

  function renderCart() {
    const count = state.cart.reduce((sum, i) => sum + i.quantity, 0);
    const total = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const badge = document.getElementById('cart-count-badge');
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    document.getElementById('cart-total-label').textContent = `₹${total.toFixed(2)}`;
    document.getElementById('drawer-item-count').textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
    document.getElementById('drawer-subtotal').textContent = `₹${total.toFixed(2)}`;
    document.getElementById('drawer-total').textContent = `₹${total.toFixed(2)}`;

    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');

    if (state.cart.length === 0) {
      footer.classList.add('hidden');
      body.innerHTML = `
        <div class="cart-empty-state">
          <h3>Your basket is empty</h3>
          <p style="font-size: 0.85rem; color: rgba(43,43,43,0.68);">
            Add organic teas, raw honey, jaggery, or heirloom Bengal rice to get started—no login required.
          </p>
          <button type="button" class="btn btn-primary" id="empty-explore-btn">Explore Products</button>
        </div>`;
      return;
    }

    footer.classList.remove('hidden');
    body.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item-card">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" data-fallback="${escapeHtml(item.name)}" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <div>
              <h4>${escapeHtml(item.name)}</h4>
              <span class="cart-item-meta">Pack: ${escapeHtml(item.variant)} &bull; ₹${item.price.toFixed(2)}</span>
            </div>
            <button type="button" class="remove-item-btn" data-remove-id="${item.id}" data-variant="${escapeHtml(item.variant)}" aria-label="Remove item">
              &#128465;
            </button>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-stepper">
              <button type="button" data-cart-qty="dec" data-id="${item.id}" data-variant="${escapeHtml(item.variant)}" aria-label="Decrease">&minus;</button>
              <span>${item.quantity}</span>
              <button type="button" data-cart-qty="inc" data-id="${item.id}" data-variant="${escapeHtml(item.variant)}" aria-label="Increase">+</button>
            </div>
            <strong>₹${(item.price * item.quantity).toFixed(2)}</strong>
          </div>
        </div>
      </div>`
      )
      .join('');

    attachImageFallbacks(body);
  }

  function findProductById(id) {
    return (
      DATA.dealProducts.find((p) => p.id === id) ||
      DATA.justArrivedProducts.find((p) => p.id === id) ||
      DATA.catalogProducts.find((p) => p.id === id)
    );
  }

  function syncFilterInputs() {
    document.getElementById('desktop-category-select').value = state.selectedCategory;
    document.getElementById('mobile-category-select').value = state.selectedCategory;
    document.getElementById('desktop-search-input').value = state.searchQuery;
    document.getElementById('mobile-search-input').value = state.searchQuery;

    const clearBtn = document.getElementById('desktop-clear-search');
    clearBtn.classList.toggle('hidden', !state.searchQuery);
  }

  function resetFilters() {
    state.selectedCategory = 'All Categories';
    state.searchQuery = '';
    syncFilterInputs();
    renderCategories();
    renderProducts();
  }

  function openDrawer() {
    document.getElementById('cart-drawer-backdrop').classList.remove('hidden');
  }

  function closeDrawer() {
    document.getElementById('cart-drawer-backdrop').classList.add('hidden');
  }

  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function bindEvents() {
    // Search & Category Sync
    ['desktop', 'mobile'].forEach((prefix) => {
      document
        .getElementById(`${prefix}-category-select`)
        .addEventListener('change', (e) => {
          state.selectedCategory = e.target.value;
          syncFilterInputs();
          renderCategories();
          renderProducts();
        });

      document
        .getElementById(`${prefix}-search-input`)
        .addEventListener('input', (e) => {
          state.searchQuery = e.target.value;
          syncFilterInputs();
          renderProducts();
        });

      document
        .getElementById(`${prefix}-search-form`)
        .addEventListener('submit', (e) => {
          e.preventDefault();
          document.getElementById('deal-of-the-day').scrollIntoView({ behavior: 'smooth' });
        });
    });

    document.getElementById('desktop-clear-search').addEventListener('click', () => {
      state.searchQuery = '';
      syncFilterInputs();
      renderProducts();
    });

    // Mobile Menu Toggle
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) {
        mobileDrawer.classList.add('hidden');
      }
    });

    // Carousel Arrows
    document.addEventListener('click', (e) => {
      const arrow = e.target.closest('[data-scroll-target]');
      if (arrow) {
        const track = document.getElementById(arrow.dataset.scrollTarget);
        const offset = arrow.dataset.dir === 'left' ? -320 : 320;
        track.scrollBy({ left: offset, behavior: 'smooth' });
      }

      const colCard = e.target.closest('[data-scroll-to]');
      if (colCard) {
        document.getElementById(colCard.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      }

      const catCard = e.target.closest('[data-category]');
      if (catCard) {
        state.selectedCategory = catCard.dataset.category;
        syncFilterInputs();
        renderCategories();
        renderProducts();
        document.getElementById('all-products').scrollIntoView({ behavior: 'smooth' });
      }

      const catalogTab = e.target.closest('[data-catalog-tab]');
      if (catalogTab) {
        state.selectedCategory = catalogTab.dataset.catalogTab;
        syncFilterInputs();
        renderCategories();
        renderProducts();
      }

      const tagBtn = e.target.closest('[data-tag]');
      if (tagBtn) {
        state.selectedCategory = 'All Categories';
        state.searchQuery = tagBtn.dataset.tag;
        syncFilterInputs();
        renderCategories();
        renderProducts();
        document.getElementById('deal-of-the-day').scrollIntoView({ behavior: 'smooth' });
      }

      if (e.target.closest('[data-reset-filters]')) {
        resetFilters();
      }

      // Product Variant Selection
      const varBtn = e.target.closest('[data-variant-idx]');
      if (varBtn) {
        state.selectedVariants[varBtn.dataset.productId] = Number(varBtn.dataset.variantIdx);
        renderProducts();
      }

      // Product Add to Cart
      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        const product = findProductById(addBtn.dataset.addId);
        if (product) {
          const varIdx = state.selectedVariants[product.id] ?? 0;
          addToCart(product, product.variants[varIdx] || product.variants[0]);
        }
      }

      // Product Stepper
      const prodStepper = e.target.closest('[data-qty-action]');
      if (prodStepper) {
        const { qtyAction, productId, variant } = prodStepper.dataset;
        const item = state.cart.find((i) => i.id === productId && i.variant === variant);
        if (item) {
          updateQty(productId, variant, qtyAction === 'inc' ? item.quantity + 1 : item.quantity - 1);
        }
      }

      // Cart Drawer Controls
      const cartQtyBtn = e.target.closest('[data-cart-qty]');
      if (cartQtyBtn) {
        const { cartQty, id, variant } = cartQtyBtn.dataset;
        const item = state.cart.find((i) => i.id === id && i.variant === variant);
        if (item) {
          updateQty(id, variant, cartQty === 'inc' ? item.quantity + 1 : item.quantity - 1);
        }
      }

      const removeBtn = e.target.closest('[data-remove-id]');
      if (removeBtn) {
        removeItem(removeBtn.dataset.removeId, removeBtn.dataset.variant);
      }

      if (e.target.id === 'empty-explore-btn') {
        closeDrawer();
      }

      // Close modal buttons
      const closeModalBtn = e.target.closest('[data-close-modal]');
      if (closeModalBtn) {
        closeModal(closeModalBtn.dataset.closeModal);
      }

      // Policy buttons
      const policyBtn = e.target.closest('.policy-btn');
      if (policyBtn) {
        const title = policyBtn.dataset.policy;
        document.getElementById('policy-modal-title').textContent = title;
        document.getElementById('policy-modal-body').textContent =
          `Kishalay Organics is committed to transparent, customer-first service for all farm-to-kitchen deliveries from our Kolkata outlets. For questions regarding ${title.toLowerCase()}, please contact sales@kishalayorganics.in.`;
        openModal('policy-modal');
      }
    });

    // Reset filter pills
    document.getElementById('reset-filter-btn-deal').addEventListener('click', resetFilters);
    document.getElementById('reset-filter-btn-new').addEventListener('click', resetFilters);

    // Story Banner Reel Toggle
    document.getElementById('play-story-btn').addEventListener('click', () => {
      document.getElementById('story-poster').classList.add('hidden');
      document.getElementById('story-reel').classList.remove('hidden');
    });
    document.getElementById('close-story-btn').addEventListener('click', () => {
      document.getElementById('story-reel').classList.add('hidden');
      document.getElementById('story-poster').classList.remove('hidden');
    });

    // First-purchase 25% Discount Signup Form
    document.getElementById('signup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      if (!name || !email) return;

      document.getElementById('signup-confirm-title').textContent = `Welcome to Kishalay Organics, ${name}!`;
      document.getElementById('signup-confirm-text').innerHTML =
        `Your 25% first-purchase member discount has been registered for <strong>${escapeHtml(email)}</strong>. Use code <strong>KISHALAY25</strong> at checkout.`;
      document.getElementById('signup-form').classList.add('hidden');
      document.getElementById('signup-confirmation').classList.remove('hidden');
    });

    document.getElementById('signup-reset-btn').addEventListener('click', () => {
      document.getElementById('signup-form').reset();
      document.getElementById('signup-confirmation').classList.add('hidden');
      document.getElementById('signup-form').classList.remove('hidden');
    });

    // Cart Drawer Open / Close / Checkout
    document.getElementById('open-cart-btn').addEventListener('click', openDrawer);
    document.getElementById('footer-cart-btn').addEventListener('click', openDrawer);
    document.getElementById('footer-billing-btn').addEventListener('click', openDrawer);
    document.getElementById('close-cart-btn').addEventListener('click', closeDrawer);
    document.getElementById('cart-drawer-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'cart-drawer-backdrop') closeDrawer();
    });

    document.getElementById('checkout-btn').addEventListener('click', () => {
      const body = document.getElementById('cart-drawer-body');
      document.getElementById('cart-drawer-footer').classList.add('hidden');
      body.innerHTML = `
        <div class="cart-empty-state">
          <h3>Order Request Received!</h3>
          <p style="font-size: 0.875rem; color: rgba(43,43,43,0.75);">
            Thank you for choosing Kishalay Organics. Our Kolkata team will confirm your farm-fresh delivery shortly.
          </p>
        </div>`;
      setTimeout(() => {
        state.cart = [];
        saveCart();
        renderProducts();
        renderCart();
        closeDrawer();
      }, 2200);
    });

    // Wholesale & Login Modals
    document.getElementById('open-wholesale-btn').addEventListener('click', () => {
      document.getElementById('wholesale-form').classList.remove('hidden');
      document.getElementById('wholesale-success').classList.add('hidden');
      openModal('wholesale-modal');
    });

    document.getElementById('wholesale-form').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('wholesale-form').classList.add('hidden');
      document.getElementById('wholesale-success').classList.remove('hidden');
    });

    ['open-login-btn', 'mobile-login-btn', 'footer-orders-btn'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => {
        document.getElementById('login-form').classList.remove('hidden');
        document.getElementById('login-success').classList.add('hidden');
        openModal('login-modal');
      });
    });

    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('login-form').classList.add('hidden');
      document.getElementById('login-success').classList.remove('hidden');
    });

    // Close modals on backdrop click
    ['wholesale-modal', 'login-modal', 'policy-modal'].forEach((id) => {
      document.getElementById(id).addEventListener('click', (e) => {
        if (e.target.id === id) closeModal(id);
      });
    });
  }

  // Initialize
  renderStaticSections();
  renderProducts();
  renderCart();
  bindEvents();
})();
