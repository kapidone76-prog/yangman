/**
 * client.js — Client / Customer Module
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Client = (() => {

  // ── Cart State ────────────────────────────────────────────
  let shopCart = [];

  // ══════════════════════════════════════════════════════════
  // SHOP
  // ══════════════════════════════════════════════════════════

  function renderShop() {
    const products = DB.products.getActive();
    const categories = DB.categories.getAll();
    const cartCount = shopCart.reduce((s, i) => s + i.qty, 0);

    return `
      <!-- Hero Banner -->
      <div style="background:linear-gradient(135deg,var(--black-2),var(--black-3));
        border:1px solid var(--glass-border-gold);border-radius:var(--radius-xl);
        padding:2.5rem;margin-bottom:2rem;position:relative;overflow:hidden;">
        <div style="position:absolute;top:-40px;right:-40px;width:200px;height:200px;border-radius:50%;
          background:radial-gradient(circle,rgba(201,168,76,0.1) 0%,transparent 70%);pointer-events:none;"></div>
        <div style="position:relative;z-index:1;display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <div>
            <div style="font-size:0.8125rem;color:var(--gold);font-weight:600;margin-bottom:0.5rem;letter-spacing:0.1em;text-transform:uppercase;">
              <i class="fas fa-store"></i> Yangman Store
            </div>
            <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2.25rem);color:var(--white);margin-bottom:0.75rem;">
              Browse Our Collection
            </h2>
            <p style="color:var(--gray);max-width:500px;line-height:1.7;">
              Explore our premium shirts — plain, printed, polo, and custom designs.
              Order online and track your delivery in real time.
            </p>
          </div>
          <!-- Cart Button -->
          <button id="open-cart-btn" style="
            display:flex;align-items:center;gap:0.75rem;
            padding:0.875rem 1.5rem;
            background:linear-gradient(135deg,var(--gold-dark),var(--gold));
            border:none;border-radius:var(--radius-lg);
            color:var(--black);font-weight:700;font-size:0.9375rem;
            cursor:pointer;transition:all var(--transition-base);
            box-shadow:0 4px 20px var(--gold-glow);
            white-space:nowrap;flex-shrink:0;">
            <i class="fas fa-shopping-cart" style="font-size:1.125rem;"></i>
            My Cart
            <span id="shop-cart-badge" style="
              background:var(--black);color:var(--gold);
              border-radius:var(--radius-full);
              padding:2px 8px;font-size:0.8125rem;font-weight:700;
              min-width:24px;text-align:center;">
              ${cartCount}
            </span>
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="card" style="margin-bottom:1.5rem;">
        <div class="card-body" style="padding:1rem;">
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;">
            <div class="table-search" style="flex:1;min-width:200px;">
              <i class="fas fa-search table-search-icon"></i>
              <input type="text" placeholder="Search products..." id="shop-search">
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-primary category-filter-btn" data-cat="">All</button>
              ${categories.map(c => `
                <button class="btn btn-sm btn-secondary category-filter-btn" data-cat="${c.id}">${c.name}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1.5rem;" id="shop-products-grid">
        ${renderShopProductCards(products)}
      </div>

      <!-- Cart Drawer Overlay -->
      <div id="cart-drawer-overlay" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:900;backdrop-filter:blur(4px);"></div>

      <!-- Cart Drawer -->
      <div id="cart-drawer" style="
        position:fixed;top:0;right:-420px;width:420px;max-width:100vw;height:100vh;
        background:var(--black-2);border-left:1px solid var(--glass-border);
        z-index:901;display:flex;flex-direction:column;
        transition:right 0.35s cubic-bezier(0.4,0,0.2,1);
        box-shadow:-8px 0 40px rgba(0,0,0,0.5);">

        <!-- Drawer Header -->
        <div style="display:flex;align-items:center;justify-content:space-between;
          padding:1.25rem 1.5rem;border-bottom:1px solid var(--glass-border);flex-shrink:0;">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <i class="fas fa-shopping-cart" style="color:var(--gold);font-size:1.125rem;"></i>
            <h3 style="margin:0;color:var(--white);font-size:1.125rem;">My Cart</h3>
            <span id="drawer-cart-count" style="background:var(--gold);color:var(--black);
              border-radius:var(--radius-full);padding:2px 8px;font-size:0.75rem;font-weight:700;">
              ${cartCount}
            </span>
          </div>
          <button id="close-cart-btn" style="background:none;border:none;color:var(--gray);
            cursor:pointer;font-size:1.25rem;padding:0.25rem;transition:color var(--transition-fast);"
            onmouseover="this.style.color='var(--white)'" onmouseout="this.style.color='var(--gray)'">
            <i class="fas fa-times"></i>
          </button>
        </div>

        <!-- Cart Items -->
        <div id="cart-drawer-items" style="flex:1;overflow-y:auto;padding:1rem;">
          ${renderCartDrawerItems()}
        </div>

        <!-- Cart Footer -->
        <div id="cart-drawer-footer" style="flex-shrink:0;border-top:1px solid var(--glass-border);padding:1.25rem 1.5rem;">
          ${renderCartDrawerFooter()}
        </div>
      </div>
    `;
  }

  function renderCartDrawerItems() {
    if (!shopCart.length) return `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;
        height:100%;color:var(--gray);text-align:center;padding:3rem 1rem;">
        <i class="fas fa-shopping-cart" style="font-size:3.5rem;opacity:0.15;margin-bottom:1.5rem;"></i>
        <h4 style="color:var(--white);margin-bottom:0.5rem;">Your cart is empty</h4>
        <p style="font-size:0.875rem;">Add products to start your order.</p>
      </div>`;

    return shopCart.map((item, i) => `
      <div style="display:flex;gap:1rem;padding:1rem;
        background:var(--glass-bg);border:1px solid var(--glass-border);
        border-radius:var(--radius-lg);margin-bottom:0.75rem;">
        <!-- Product Icon -->
        <div style="width:52px;height:52px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
          border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
          color:var(--gold);font-size:1.25rem;flex-shrink:0;">
          <i class="fas fa-tshirt"></i>
        </div>
        <!-- Info -->
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;color:var(--white);font-size:0.9375rem;margin-bottom:4px;">${item.name}</div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;">
            ${item.size ? `<span class="badge gold" style="font-size:0.7rem;">Size: ${item.size}</span>` : ''}
            ${item.color ? `<span class="badge" style="font-size:0.7rem;">${item.color}</span>` : ''}
          </div>
          <div style="font-size:0.875rem;color:var(--gold);font-weight:600;">${Utils.formatCurrency(item.price)} each</div>
        </div>
        <!-- Qty + Remove -->
        <div style="display:flex;flex-direction:column;align-items:flex-end;justify-content:space-between;flex-shrink:0;">
          <div style="font-weight:700;color:var(--gold);font-size:1rem;">${Utils.formatCurrency(item.price * item.qty)}</div>
          <div style="display:flex;align-items:center;gap:0.375rem;margin-top:0.5rem;">
            <button class="cart-drawer-qty-btn" data-action="decrease" data-index="${i}"
              style="width:28px;height:28px;background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-sm);color:var(--white);cursor:pointer;font-size:0.75rem;
              display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-minus"></i>
            </button>
            <span style="min-width:28px;text-align:center;font-weight:700;color:var(--white);">${item.qty}</span>
            <button class="cart-drawer-qty-btn" data-action="increase" data-index="${i}"
              style="width:28px;height:28px;background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-sm);color:var(--white);cursor:pointer;font-size:0.75rem;
              display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-plus"></i>
            </button>
            <button class="cart-drawer-qty-btn" data-action="remove" data-index="${i}"
              style="width:28px;height:28px;background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.3);
              border-radius:var(--radius-sm);color:var(--danger);cursor:pointer;font-size:0.75rem;
              display:flex;align-items:center;justify-content:center;margin-left:4px;">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderCartDrawerFooter() {
    if (!shopCart.length) return `
      <button class="btn btn-primary btn-block" id="close-cart-btn-2">
        <i class="fas fa-store"></i> Continue Shopping
      </button>`;

    const subtotal = shopCart.reduce((s, i) => s + i.price * i.qty, 0);
    return `
      <div style="display:flex;justify-content:space-between;margin-bottom:0.75rem;font-size:0.875rem;color:var(--gray);">
        <span>${shopCart.reduce((s,i)=>s+i.qty,0)} item(s)</span>
        <span style="color:var(--white);">Subtotal</span>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:1.25rem;
        padding:1rem;background:var(--gold-muted);border:1px solid var(--glass-border-gold);border-radius:var(--radius-md);">
        <span style="font-weight:700;color:var(--white);font-size:1.125rem;">Total</span>
        <span style="font-weight:700;color:var(--gold);font-size:1.25rem;">${Utils.formatCurrency(subtotal)}</span>
      </div>
      <div style="display:flex;gap:0.75rem;">
        <button class="btn btn-secondary" style="flex:1;" id="clear-shop-cart-btn">
          <i class="fas fa-trash"></i> Clear
        </button>
        <button class="btn btn-primary" style="flex:2;" id="place-order-btn">
          <i class="fas fa-check"></i> Place Order
        </button>
      </div>
    `;
  }

  function renderShopProductCards(products) {
    if (!products.length) return `
      <div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--gray);">
        <i class="fas fa-search" style="font-size:3rem;display:block;margin-bottom:1rem;opacity:0.2;"></i>
        No products found
      </div>`;

    return products.map(product => {
      const category = DB.categories.findById(product.category_id);
      return `
        <div class="product-card hover-lift" data-product-id="${product.id}">
          <div class="product-image">
            ${product.image ? `<img src="${product.image}" alt="${product.name}">` : `<i class="fas fa-tshirt"></i>`}
          </div>
          <div class="product-info">
            <div style="font-size:0.75rem;color:var(--gold);margin-bottom:4px;">${category?.name || ''}</div>
            <div class="product-name">${product.name}</div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:0.5rem;">${Utils.truncate(product.description, 50)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:0.75rem;">
              ${(product.sizes || []).slice(0, 5).map(s => `<span class="badge" style="font-size:0.625rem;">${s}</span>`).join('')}
            </div>
            <div class="product-price">${Utils.formatCurrency(product.price)}</div>
            <div style="display:flex;gap:0.5rem;margin-top:0.75rem;">
              <button class="btn btn-secondary btn-sm" style="flex:1;" data-action="view-product" data-id="${product.id}">
                <i class="fas fa-eye"></i> View
              </button>
              <button class="btn btn-primary btn-sm" style="flex:1;" data-action="add-to-cart" data-id="${product.id}">
                <i class="fas fa-cart-plus"></i> Add
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function showProductDetailModal(productId) {
    const product = DB.products.findById(productId);
    if (!product) return;
    const category = DB.categories.findById(product.category_id);

    Utils.createModal({
      id: 'product-detail-modal',
      title: product.name,
      icon: 'fa-tshirt',
      size: 'modal-lg',
      body: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2rem;">
          <div style="background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-xl);
            display:flex;align-items:center;justify-content:center;min-height:280px;">
            ${product.image ? `<img src="${product.image}" alt="${product.name}" style="max-width:100%;border-radius:var(--radius-xl);">` :
              `<i class="fas fa-tshirt" style="font-size:6rem;color:var(--gold);opacity:0.3;"></i>`}
          </div>
          <div>
            <div style="font-size:0.8125rem;color:var(--gold);margin-bottom:0.5rem;">${category?.name || ''}</div>
            <h3 style="color:var(--white);margin-bottom:0.75rem;">${product.name}</h3>
            <p style="color:var(--gray);line-height:1.7;margin-bottom:1.5rem;">${product.description || 'No description available.'}</p>
            <div style="font-size:2rem;font-weight:700;color:var(--gold);margin-bottom:1.5rem;">${Utils.formatCurrency(product.price)}</div>

            <div class="form-group">
              <label class="form-label">Select Size</label>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;" id="size-selector">
                ${(product.sizes || []).map(size => `
                  <button class="btn btn-secondary size-btn" data-size="${size}"
                    style="min-width:48px;font-weight:700;">${size}</button>
                `).join('')}
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Select Color</label>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;" id="color-selector">
                ${(product.colors || []).map(color => `
                  <button class="btn btn-secondary color-btn" data-color="${color}"
                    style="font-size:0.8125rem;">${color}</button>
                `).join('')}
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Quantity</label>
              <div style="display:flex;align-items:center;gap:0.75rem;">
                <button class="btn btn-secondary" id="qty-decrease" style="width:40px;height:40px;padding:0;">
                  <i class="fas fa-minus"></i>
                </button>
                <input type="number" class="form-control" id="product-qty" value="1" min="1" max="50"
                  style="width:80px;text-align:center;">
                <button class="btn btn-secondary" id="qty-increase" style="width:40px;height:40px;padding:0;">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="product-detail-modal">Cancel</button>
        <button class="btn btn-primary btn-lg" id="add-to-cart-confirm-btn" data-id="${productId}">
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
      `
    });

    let selectedSize = product.sizes?.[0] || null;
    let selectedColor = product.colors?.[0] || null;

    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
      if (btn.dataset.size === selectedSize) btn.className = 'btn btn-primary size-btn';
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        document.querySelectorAll('.size-btn').forEach(b => {
          b.className = `btn ${b.dataset.size === selectedSize ? 'btn-primary' : 'btn-secondary'} size-btn`;
          b.style.cssText = 'min-width:48px;font-weight:700;';
        });
      });
    });

    // Color selection
    document.querySelectorAll('.color-btn').forEach(btn => {
      if (btn.dataset.color === selectedColor) btn.className = 'btn btn-primary color-btn';
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.color;
        document.querySelectorAll('.color-btn').forEach(b => {
          b.className = `btn ${b.dataset.color === selectedColor ? 'btn-primary' : 'btn-secondary'} color-btn`;
          b.style.cssText = 'font-size:0.8125rem;';
        });
      });
    });

    // Qty controls
    document.getElementById('qty-decrease')?.addEventListener('click', () => {
      const input = document.getElementById('product-qty');
      if (input) input.value = Math.max(1, parseInt(input.value) - 1);
    });
    document.getElementById('qty-increase')?.addEventListener('click', () => {
      const input = document.getElementById('product-qty');
      if (input) input.value = Math.min(50, parseInt(input.value) + 1);
    });

    // Add to cart
    document.getElementById('add-to-cart-confirm-btn').addEventListener('click', () => {
      const qty = parseInt(document.getElementById('product-qty').value) || 1;
      addToShopCart(product, selectedSize, selectedColor, qty);
      Utils.hideModal('product-detail-modal');
    });
  }

  function addToShopCart(product, size, color, qty) {
    const existing = shopCart.find(i => i.productId === product.id && i.size === size && i.color === color);
    if (existing) {
      existing.qty += qty;
    } else {
      shopCart.push({ productId: product.id, name: product.name, price: product.price, size, color, qty });
    }
    Utils.toast(`${product.name} added to cart!`, 'success');
    updateCartUI();
  }

  function updateCartUI() {
    const totalItems = shopCart.reduce((s, i) => s + i.qty, 0);
    const badge = document.getElementById('shop-cart-badge');
    if (badge) badge.textContent = totalItems;
    const drawerCount = document.getElementById('drawer-cart-count');
    if (drawerCount) drawerCount.textContent = totalItems;
    const itemsEl = document.getElementById('cart-drawer-items');
    if (itemsEl) itemsEl.innerHTML = renderCartDrawerItems();
    const footerEl = document.getElementById('cart-drawer-footer');
    if (footerEl) footerEl.innerHTML = renderCartDrawerFooter();
    attachCartDrawerListeners();
  }

  function updateCartBadge() { updateCartUI(); }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-drawer-overlay');
    if (drawer) drawer.style.right = '0';
    if (overlay) overlay.style.display = 'block';
    updateCartUI();
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-drawer-overlay');
    if (drawer) drawer.style.right = '-420px';
    if (overlay) overlay.style.display = 'none';
  }

  function attachCartDrawerListeners() {
    document.querySelectorAll('.cart-drawer-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const index = parseInt(btn.dataset.index);
        if (action === 'increase') shopCart[index].qty++;
        else if (action === 'decrease') {
          shopCart[index].qty--;
          if (shopCart[index].qty <= 0) shopCart.splice(index, 1);
        } else if (action === 'remove') {
          shopCart.splice(index, 1);
        }
        updateCartUI();
      });
    });

    document.getElementById('clear-shop-cart-btn')?.addEventListener('click', () => {
      Utils.confirmDialog({
        title: 'Clear Cart', message: 'Remove all items from your cart?',
        type: 'warning', confirmText: 'Clear',
        onConfirm: () => { shopCart = []; updateCartUI(); }
      });
    });

    document.getElementById('place-order-btn')?.addEventListener('click', showPlaceOrderModal);
    document.getElementById('close-cart-btn-2')?.addEventListener('click', closeCartDrawer);
  }

  function showPlaceOrderModal() {
    const user = Auth.currentUser();
    const branches = DB.branches.getActive();
    const subtotal = shopCart.reduce((s, i) => s + i.price * i.qty, 0);

    Utils.createModal({
      id: 'place-order-modal',
      title: 'Confirm Order',
      icon: 'fa-shopping-bag',
      size: 'modal-md',
      body: `
        <div style="margin-bottom:1.5rem;">
          <div style="font-size:0.875rem;font-weight:600;color:var(--white);margin-bottom:0.75rem;">Order Summary</div>
          <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:200px;overflow-y:auto;">
            ${shopCart.map(item => `
              <div style="display:flex;justify-content:space-between;align-items:center;
                padding:0.625rem 0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                <div>
                  <span style="color:var(--white);font-size:0.875rem;">${item.name}</span>
                  ${item.size ? `<span class="badge gold" style="font-size:0.65rem;margin-left:6px;">${item.size}</span>` : ''}
                  ${item.color ? `<span class="badge" style="font-size:0.65rem;margin-left:4px;">${item.color}</span>` : ''}
                  <span style="color:var(--gray);font-size:0.8125rem;"> × ${item.qty}</span>
                </div>
                <span style="color:var(--gold);font-weight:600;font-size:0.875rem;">${Utils.formatCurrency(item.price * item.qty)}</span>
              </div>
            `).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:1rem;padding:0.875rem 1rem;
            background:var(--gold-muted);border:1px solid var(--glass-border-gold);border-radius:var(--radius-md);">
            <span style="font-weight:700;color:var(--white);">Total</span>
            <span style="font-weight:700;color:var(--gold);font-size:1.125rem;">${Utils.formatCurrency(subtotal)}</span>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Order Type <span class="required">*</span></label>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;" id="order-type-selector">
            <button type="button" class="btn btn-primary order-type-btn" data-type="pickup"
              style="flex-direction:column;gap:6px;padding:1rem;">
              <i class="fas fa-store" style="font-size:1.25rem;"></i>
              <span style="font-size:0.8125rem;">Pick Up</span>
            </button>
            <button type="button" class="btn btn-secondary order-type-btn" data-type="delivery"
              style="flex-direction:column;gap:6px;padding:1rem;">
              <i class="fas fa-motorcycle" style="font-size:1.25rem;"></i>
              <span style="font-size:0.8125rem;">Delivery</span>
            </button>
            <button type="button" class="btn btn-secondary order-type-btn" data-type="walkin"
              style="flex-direction:column;gap:6px;padding:1rem;">
              <i class="fas fa-walking" style="font-size:1.25rem;"></i>
              <span style="font-size:0.8125rem;">Walk In</span>
            </button>
          </div>
        </div>

        <div class="form-group" id="branch-group">
          <label class="form-label">Branch <span class="required">*</span></label>
          <select class="form-control" id="order-branch">
            ${branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('')}
          </select>
        </div>

        <div class="form-group" id="delivery-address-group" style="display:none;">
          <label class="form-label">Delivery Address <span class="required">*</span></label>
          <textarea class="form-control" id="order-delivery-address" rows="2"
            placeholder="Enter your complete delivery address..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Payment Method</label>
          <select class="form-control" id="order-payment">
            <option value="cash">Cash on Pickup</option>
            <option value="gcash">GCash</option>
            <option value="card">Card</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Notes (optional)</label>
          <textarea class="form-control" id="order-notes" rows="2" placeholder="Any special instructions..."></textarea>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="place-order-modal">Cancel</button>
        <button class="btn btn-primary btn-lg" id="confirm-order-btn">
          <i class="fas fa-check"></i> Confirm Order
        </button>
      `
    });

    document.getElementById('confirm-order-btn').addEventListener('click', () => {
      const orderType = document.querySelector('.order-type-btn.btn-primary')?.dataset.type || 'pickup';
      const branchId = parseInt(document.getElementById('order-branch').value);
      const paymentMethod = document.getElementById('order-payment').value;
      const deliveryAddress = document.getElementById('order-delivery-address')?.value.trim() || '';
      const notes = document.getElementById('order-notes').value.trim();

      // Validate delivery address if delivery selected
      if (orderType === 'delivery' && !deliveryAddress) {
        Utils.toast('Please enter your delivery address', 'danger');
        return;
      }

      const orderNumber = `ORD-${new Date().getFullYear()}-${String(DB.orders.getAll().length + 1).padStart(4,'0')}`;

      const order = DB.orders.create({
        order_number: orderNumber,
        customer_id: user.id,
        customer_name: user.name,
        branch_id: branchId,
        status: 'pending',
        type: 'regular',
        order_type: orderType,
        delivery_address: deliveryAddress,
        total: subtotal,
        discount: 0,
        payment_method: paymentMethod,
        payment_status: 'pending',
        notes
      });

      shopCart.forEach(item => {
        DB.insert('order_items', {
          order_id: order.id,
          product_id: item.productId,
          quantity: item.qty,
          unit_price: item.price,
          subtotal: item.price * item.qty,
          size: item.size || '',
          color: item.color || '',
          notes: ''
        });
      });

      DB.auditLogs.log(user.id, user.name, 'ORDER', 'Orders', `Placed order ${orderNumber} (${orderType})`);
      shopCart = [];
      Utils.hideModal('place-order-modal');
      closeCartDrawer();
      updateCartUI();
      Utils.toast(`Order ${orderNumber} placed successfully!`, 'success');
      setTimeout(() => App.navigate('my_orders'), 1200);
    });

    // Order type toggle logic — runs after modal is in DOM
    let selectedOrderType = 'pickup';

    document.querySelectorAll('.order-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedOrderType = btn.dataset.type;

        // Update button styles
        document.querySelectorAll('.order-type-btn').forEach(b => {
          b.className = `btn ${b.dataset.type === selectedOrderType ? 'btn-primary' : 'btn-secondary'} order-type-btn`;
          b.style.cssText = 'flex-direction:column;gap:6px;padding:1rem;';
        });

        // Show/hide delivery address
        const addrGroup = document.getElementById('delivery-address-group');
        const branchGroup = document.getElementById('branch-group');
        if (addrGroup) addrGroup.style.display = selectedOrderType === 'delivery' ? '' : 'none';
        // Branch still shown for all types (staff needs to know which branch handles it)

        // Update payment label
        const paymentSelect = document.getElementById('order-payment');
        if (paymentSelect) {
          const cashOption = paymentSelect.querySelector('option[value="cash"]');
          if (cashOption) {
            cashOption.textContent = selectedOrderType === 'delivery' ? 'Cash on Delivery' : 'Cash on Pickup';
          }
        }
      });
    });
  }  // end showPlaceOrderModal


  // ══════════════════════════════════════════════════════════
  // CUSTOM ORDER
  // ══════════════════════════════════════════════════════════

  function renderCustomOrder() {
    const branches = DB.branches.getActive();
    const shirtTypes = ['Round Neck', 'Polo', 'V-Neck', 'Raglan', 'Sleeveless'];
    const sizes = ['XS','S','M','L','XL','XXL','XXXL'];

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-paint-brush card-title-icon"></i>Submit Custom Order</h3>
        </div>
        <div class="card-body">
          <form id="custom-order-form">

            <div class="form-group">
              <label class="form-label">Order Type <span class="required">*</span></label>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;">
                <button type="button" class="btn btn-primary co-type-btn" data-type="pickup"
                  style="flex-direction:column;gap:6px;padding:1rem;">
                  <i class="fas fa-store" style="font-size:1.25rem;"></i>
                  <span style="font-size:0.8125rem;">Pick Up</span>
                </button>
                <button type="button" class="btn btn-secondary co-type-btn" data-type="delivery"
                  style="flex-direction:column;gap:6px;padding:1rem;">
                  <i class="fas fa-motorcycle" style="font-size:1.25rem;"></i>
                  <span style="font-size:0.8125rem;">Delivery</span>
                </button>
                <button type="button" class="btn btn-secondary co-type-btn" data-type="walkin"
                  style="flex-direction:column;gap:6px;padding:1rem;">
                  <i class="fas fa-walking" style="font-size:1.25rem;"></i>
                  <span style="font-size:0.8125rem;">Walk In</span>
                </button>
              </div>
            </div>

            <div class="form-group" id="co-delivery-address-group" style="display:none;">
              <label class="form-label">Delivery Address <span class="required">*</span></label>
              <textarea class="form-control" id="co-delivery-address" rows="2"
                placeholder="Enter your complete delivery address..."></textarea>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Shirt Type <span class="required">*</span></label>
                <select class="form-control" id="co-shirt-type" required>
                  ${shirtTypes.map(t => `<option value="${t}">${t}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Preferred Branch <span class="required">*</span></label>
                <select class="form-control" id="co-branch" required>
                  ${branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Color <span class="required">*</span></label>
                <input type="text" class="form-control" id="co-color" placeholder="e.g. White, Black, Navy" required>
              </div>
              <div class="form-group">
                <label class="form-label">Due Date <span class="required">*</span></label>
                <input type="date" class="form-control" id="co-due-date" required
                  min="${new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]}">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Size Breakdown <span class="required">*</span></label>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:0.75rem;">
                ${sizes.map(size => `
                  <div>
                    <label style="font-size:0.8125rem;color:var(--gray);display:block;margin-bottom:4px;">${size}</label>
                    <input type="number" class="form-control size-qty-input" data-size="${size}"
                      placeholder="0" min="0" value="0" style="text-align:center;">
                  </div>
                `).join('')}
              </div>
              <div style="margin-top:0.75rem;font-size:0.875rem;color:var(--gray);">
                Total Quantity: <strong id="co-total-qty" style="color:var(--gold);">0</strong> pcs
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Design Description <span class="required">*</span></label>
              <textarea class="form-control" id="co-design-desc" rows="3"
                placeholder="Describe your design in detail — colors, style, theme, etc." required></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Print Placement</label>
              <input type="text" class="form-control" id="co-placement"
                placeholder="e.g. Front chest left, Back center full">
            </div>

            <div class="form-group">
              <label class="form-label">Text Request</label>
              <input type="text" class="form-control" id="co-text-request"
                placeholder="Any text to be printed (optional)">
            </div>

            <div class="form-group">
              <label class="form-label">Design Reference Image</label>
              <div style="border:2px dashed var(--glass-border);border-radius:var(--radius-lg);padding:2rem;text-align:center;
                background:var(--glass-bg);cursor:pointer;" id="design-upload-area">
                <i class="fas fa-cloud-upload-alt" style="font-size:2rem;color:var(--gold);opacity:0.5;margin-bottom:0.75rem;display:block;"></i>
                <div style="color:var(--gray);font-size:0.875rem;">Click to upload or drag & drop</div>
                <div style="color:var(--gray-2);font-size:0.75rem;margin-top:4px;">PNG, JPG, PDF up to 10MB</div>
                <input type="file" id="design-file" accept="image/*,.pdf" style="display:none;">
              </div>
              <div id="file-preview" style="display:none;margin-top:0.75rem;"></div>
            </div>

            <div class="form-group">
              <label class="form-label">Additional Notes</label>
              <textarea class="form-control" id="co-notes" rows="2" placeholder="Any other instructions..."></textarea>
            </div>

            <div style="padding:1rem;background:var(--gold-muted);border:1px solid var(--glass-border-gold);border-radius:var(--radius-md);margin-bottom:1.5rem;">
              <div style="font-size:0.875rem;color:var(--gold);font-weight:600;margin-bottom:0.5rem;">
                <i class="fas fa-info-circle"></i> Pricing Information
              </div>
              <div style="font-size:0.8125rem;color:var(--white-3);line-height:1.7;">
                Custom orders start at <strong style="color:var(--gold);">₱450/piece</strong> for standard prints.
                Final pricing will be confirmed by our team after reviewing your design.
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-lg">
              <i class="fas fa-paper-plane"></i> Submit Custom Order
            </button>
          </form>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // MY ORDERS
  // ══════════════════════════════════════════════════════════

  function renderMyOrders() {
    const user = Auth.currentUser();
    const orders = DB.orders.byCustomer(user.id).reverse();
    const customOrders = DB.customOrders.byCustomer(user.id).reverse();

    return `
      <!-- Tab Navigation -->
      <div style="display:flex;gap:0.5rem;margin-bottom:1.5rem;background:var(--glass-bg);
        border:1px solid var(--glass-border);border-radius:var(--radius-lg);padding:0.375rem;">
        <button class="btn btn-primary" id="tab-orders" style="flex:1;" onclick="switchOrderTab('orders')">
          <i class="fas fa-shopping-bag"></i> Regular Orders (${orders.length})
        </button>
        <button class="btn btn-secondary" id="tab-custom" style="flex:1;" onclick="switchOrderTab('custom')">
          <i class="fas fa-paint-brush"></i> Custom Orders (${customOrders.length})
        </button>
      </div>

      <!-- Regular Orders -->
      <div id="orders-tab">
        ${orders.length ? `
          <div style="display:flex;flex-direction:column;gap:1rem;">
            ${orders.map(order => renderOrderCard(order)).join('')}
          </div>
        ` : `
          <div style="text-align:center;padding:4rem;color:var(--gray);">
            <i class="fas fa-shopping-bag" style="font-size:3rem;display:block;margin-bottom:1rem;opacity:0.2;"></i>
            <h3 style="color:var(--white);margin-bottom:0.5rem;">No orders yet</h3>
            <p>Start shopping to see your orders here.</p>
            <button class="btn btn-primary" data-page="shop" style="margin-top:1rem;">
              <i class="fas fa-store"></i> Browse Products
            </button>
          </div>
        `}
      </div>

      <!-- Custom Orders -->
      <div id="custom-tab" style="display:none;">
        ${customOrders.length ? `
          <div style="display:flex;flex-direction:column;gap:1rem;">
            ${customOrders.map(co => renderCustomOrderCard(co)).join('')}
          </div>
        ` : `
          <div style="text-align:center;padding:4rem;color:var(--gray);">
            <i class="fas fa-paint-brush" style="font-size:3rem;display:block;margin-bottom:1rem;opacity:0.2;"></i>
            <h3 style="color:var(--white);margin-bottom:0.5rem;">No custom orders yet</h3>
            <p>Submit a custom shirt request to get started.</p>
            <button class="btn btn-primary" data-page="custom_order" style="margin-top:1rem;">
              <i class="fas fa-paint-brush"></i> Create Custom Order
            </button>
          </div>
        `}
      </div>
    `;
  }

  function renderOrderCard(order) {
    const items = DB.orders.getItems(order.id);
    const branch = DB.branches.findById(order.branch_id);

    const orderTypeIcons = { pickup: 'fa-store', delivery: 'fa-motorcycle', walkin: 'fa-walking' };
    const orderTypeLabels = { pickup: 'Pick Up', delivery: 'Delivery', walkin: 'Walk In' };
    const otype = order.order_type || 'pickup';

    return `
      <div class="card hover-lift" style="margin:0;">
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1rem;">
            <div>
              <div style="font-weight:700;color:var(--gold);font-size:0.875rem;">${order.order_number}</div>
              <div style="font-size:0.75rem;color:var(--gray);margin-top:2px;">${Utils.formatDateTime(order.created_at)}</div>
            </div>
            <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
              <span class="badge info" style="font-size:0.7rem;">
                <i class="fas ${orderTypeIcons[otype]}"></i> ${orderTypeLabels[otype]}
              </span>
              ${Utils.statusBadge(order.status)}
            </div>
          </div>

          ${Components.orderTimeline(order.status)}

          ${order.order_type === 'delivery' && order.delivery_address ? `
            <div style="display:flex;align-items:flex-start;gap:0.5rem;margin-bottom:1rem;
              padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
              <i class="fas fa-map-marker-alt" style="color:var(--gold);margin-top:2px;flex-shrink:0;"></i>
              <div>
                <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Delivery Address</div>
                <div style="font-size:0.8125rem;color:var(--white-3);">${order.delivery_address}</div>
              </div>
            </div>
          ` : ''}

          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">
            ${items.slice(0, 3).map(item => {
              const product = DB.products.findById(item.product_id);
              return `
                <div style="padding:0.5rem 0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);
                  border-radius:var(--radius-md);font-size:0.8125rem;">
                  <span style="color:var(--white);">${product?.name || 'Unknown'}</span>
                  <span style="color:var(--gray);"> × ${item.quantity}</span>
                  ${item.size ? `<span class="badge" style="font-size:0.625rem;margin-left:4px;">${item.size}</span>` : ''}
                </div>
              `;
            }).join('')}
            ${items.length > 3 ? `<div style="padding:0.5rem 0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);font-size:0.8125rem;color:var(--gray);">+${items.length - 3} more</div>` : ''}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="font-size:0.875rem;color:var(--gray);">
              <i class="fas fa-store" style="color:var(--gold);margin-right:4px;"></i>${branch?.name || '—'}
            </div>
            <div style="font-weight:700;color:var(--gold);font-size:1.125rem;">${Utils.formatCurrency(order.total)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCustomOrderCard(co) {
    return `
      <div class="card hover-lift" style="margin:0;">
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1rem;">
            <div>
              <div style="font-weight:700;color:var(--gold);font-size:0.875rem;">${co.order_number}</div>
              <div style="font-size:0.75rem;color:var(--gray);margin-top:2px;">${Utils.formatDateTime(co.created_at)}</div>
            </div>
            ${Utils.statusBadge(co.status)}
          </div>

          ${Components.orderTimeline(co.status)}

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:0.75rem;margin-bottom:1rem;">
            <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
              <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Shirt Type</div>
              <div style="font-size:0.875rem;color:var(--white);">${co.shirt_type}</div>
            </div>
            <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
              <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Quantity</div>
              <div style="font-size:0.875rem;font-weight:700;color:var(--white);">${co.quantity} pcs</div>
            </div>
            <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
              <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Due Date</div>
              <div style="font-size:0.875rem;color:var(--white);">${Utils.formatDate(co.due_date)}</div>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="font-size:0.8125rem;color:var(--gray);">${Utils.truncate(co.design_description, 60)}</div>
            <div style="font-weight:700;color:var(--gold);font-size:1.125rem;">${Utils.formatCurrency(co.total_price)}</div>
          </div>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // PROFILE
  // ══════════════════════════════════════════════════════════

  function renderProfile() {
    const user = Auth.currentUser();
    const fullUser = DB.users.findById(user.id);
    const orders = DB.orders.byCustomer(user.id);
    const customOrders = DB.customOrders.byCustomer(user.id);

    return `
      <div class="grid-2">
        <!-- Profile Info -->
        <div class="card">
          <div class="card-body" style="text-align:center;padding:2rem;">
            <div style="width:80px;height:80px;background:linear-gradient(135deg,var(--gold-dark),var(--gold));
              border-radius:50%;display:flex;align-items:center;justify-content:center;
              font-size:2rem;font-weight:700;color:var(--black);margin:0 auto 1.5rem;">
              ${Utils.initials(user.name)}
            </div>
            <h3 style="color:var(--white);margin-bottom:0.25rem;">${user.name}</h3>
            <div style="color:var(--gold);font-size:0.875rem;margin-bottom:1.5rem;">${Utils.capitalize(user.role)}</div>

            <div style="display:flex;justify-content:center;gap:2rem;margin-bottom:2rem;">
              <div style="text-align:center;">
                <div style="font-size:1.5rem;font-weight:700;color:var(--gold);">${orders.length}</div>
                <div style="font-size:0.75rem;color:var(--gray);">Orders</div>
              </div>
              <div style="text-align:center;">
                <div style="font-size:1.5rem;font-weight:700;color:var(--gold);">${customOrders.length}</div>
                <div style="font-size:0.75rem;color:var(--gray);">Custom</div>
              </div>
              <div style="text-align:center;">
                <div style="font-size:1.5rem;font-weight:700;color:var(--gold);">
                  ${orders.filter(o => o.status === 'completed').length}
                </div>
                <div style="font-size:0.75rem;color:var(--gray);">Completed</div>
              </div>
            </div>

            <div style="text-align:left;display:flex;flex-direction:column;gap:0.75rem;">
              <div style="display:flex;align-items:center;gap:0.75rem;font-size:0.875rem;">
                <i class="fas fa-envelope" style="color:var(--gold);width:16px;"></i>
                <span style="color:var(--white-3);">${user.email}</span>
              </div>
              <div style="display:flex;align-items:center;gap:0.75rem;font-size:0.875rem;">
                <i class="fas fa-phone" style="color:var(--gold);width:16px;"></i>
                <span style="color:var(--white-3);">${fullUser?.phone || 'Not set'}</span>
              </div>
              <div style="display:flex;align-items:center;gap:0.75rem;font-size:0.875rem;">
                <i class="fas fa-calendar" style="color:var(--gold);width:16px;"></i>
                <span style="color:var(--white-3);">Member since ${Utils.formatDate(fullUser?.created_at)}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Edit Profile -->
        <div style="display:flex;flex-direction:column;gap:1.5rem;">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title"><i class="fas fa-user-edit card-title-icon"></i>Edit Profile</h3>
            </div>
            <div class="card-body">
              <form id="client-profile-form">
                <div class="form-group">
                  <label class="form-label">Full Name</label>
                  <input type="text" class="form-control" id="client-name" value="${user.name}">
                </div>
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" value="${user.email}" disabled>
                </div>
                <div class="form-group">
                  <label class="form-label">Phone Number</label>
                  <input type="tel" class="form-control" id="client-phone" value="${fullUser?.phone || ''}">
                </div>
                <button type="submit" class="btn btn-primary">
                  <i class="fas fa-save"></i> Save Changes
                </button>
              </form>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title"><i class="fas fa-lock card-title-icon"></i>Change Password</h3>
            </div>
            <div class="card-body">
              <form id="client-password-form">
                <div class="form-group">
                  <label class="form-label">Current Password</label>
                  <input type="password" class="form-control" id="client-current-pw">
                </div>
                <div class="form-group">
                  <label class="form-label">New Password</label>
                  <input type="password" class="form-control" id="client-new-pw">
                </div>
                <div class="form-group">
                  <label class="form-label">Confirm New Password</label>
                  <input type="password" class="form-control" id="client-confirm-pw">
                </div>
                <button type="submit" class="btn btn-primary">
                  <i class="fas fa-key"></i> Change Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // INIT
  // ══════════════════════════════════════════════════════════

  function init(page) {
    switch (page) {
      case 'shop':         initShop(); break;
      case 'custom_order': initCustomOrder(); break;
      case 'my_orders':    initMyOrders(); break;
      case 'profile':      initProfile(); break;
    }
  }

  function initShop() {
    const searchInput = document.getElementById('shop-search');

    // Cart drawer open/close
    document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cart-drawer-overlay')?.addEventListener('click', closeCartDrawer);

    // Attach any existing cart listeners
    attachCartDrawerListeners();

    function filterProducts() {
      const query = searchInput?.value.toLowerCase() || '';
      const activeCatBtn = document.querySelector('.category-filter-btn.btn-primary');
      const catId = activeCatBtn?.dataset.cat ? parseInt(activeCatBtn.dataset.cat) : null;
      let products = DB.products.getActive();
      if (query) products = products.filter(p => p.name.toLowerCase().includes(query) || (p.description || '').toLowerCase().includes(query));
      if (catId) products = products.filter(p => p.category_id === catId);
      const grid = document.getElementById('shop-products-grid');
      if (grid) grid.innerHTML = renderShopProductCards(products);
    }

    searchInput?.addEventListener('input', Utils.debounce(filterProducts, 300));

    document.addEventListener('click', function handler(e) {
      // Category filter
      const catBtn = e.target.closest('.category-filter-btn');
      if (catBtn) {
        document.querySelectorAll('.category-filter-btn').forEach(b => {
          b.className = `btn btn-sm ${b === catBtn ? 'btn-primary' : 'btn-secondary'} category-filter-btn`;
        });
        filterProducts();
        return;
      }

      // Product actions
      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.action;
      const id = parseInt(actionBtn.dataset.id);

      if (action === 'view-product') showProductDetailModal(id);
      else if (action === 'add-to-cart') {
        const product = DB.products.findById(id);
        if (product) {
          if (product.sizes && product.sizes.length > 1 && !product.sizes.includes('One Size')) {
            showProductDetailModal(id);
          } else {
            addToShopCart(product, product.sizes?.[0] || null, product.colors?.[0] || null, 1);
          }
        }
      }
    });
  }

  function initCustomOrder() {
    // Total quantity counter
    document.querySelectorAll('.size-qty-input').forEach(input => {
      input.addEventListener('input', () => {
        const total = [...document.querySelectorAll('.size-qty-input')]
          .reduce((s, i) => s + (parseInt(i.value) || 0), 0);
        const totalEl = document.getElementById('co-total-qty');
        if (totalEl) totalEl.textContent = total;
      });
    });

    // File upload
    const uploadArea = document.getElementById('design-upload-area');
    const fileInput = document.getElementById('design-file');
    uploadArea?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const preview = document.getElementById('file-preview');
      if (preview) {
        preview.style.display = 'block';
        preview.innerHTML = `
          <div style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem;
            background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <i class="fas fa-file-image" style="color:var(--gold);font-size:1.25rem;"></i>
            <div style="flex:1;min-width:0;">
              <div style="font-size:0.875rem;color:var(--white);font-weight:600;">${file.name}</div>
              <div style="font-size:0.75rem;color:var(--gray);">${(file.size / 1024).toFixed(1)} KB</div>
            </div>
            <button class="btn btn-xs btn-secondary" id="remove-file-btn"><i class="fas fa-times"></i></button>
          </div>
        `;
        document.getElementById('remove-file-btn')?.addEventListener('click', () => {
          fileInput.value = '';
          preview.style.display = 'none';
        });
      }
    });

    // Form submit
    document.getElementById('custom-order-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = Auth.currentUser();

      const sizeBreakdown = {};
      let totalQty = 0;
      document.querySelectorAll('.size-qty-input').forEach(input => {
        const qty = parseInt(input.value) || 0;
        if (qty > 0) {
          sizeBreakdown[input.dataset.size] = qty;
          totalQty += qty;
        }
      });

      if (totalQty === 0) {
        Utils.toast('Please enter at least one size quantity', 'danger');
        return;
      }

      const shirtType = document.getElementById('co-shirt-type').value;
      const branchId = parseInt(document.getElementById('co-branch').value);
      const color = document.getElementById('co-color').value.trim();
      const dueDate = document.getElementById('co-due-date').value;
      const designDesc = document.getElementById('co-design-desc').value.trim();
      const placement = document.getElementById('co-placement').value.trim();
      const textRequest = document.getElementById('co-text-request').value.trim();
      const notes = document.getElementById('co-notes').value.trim();

      if (!color || !dueDate || !designDesc) {
        Utils.toast('Please fill in all required fields', 'danger');
        return;
      }

      const pricePerPiece = 450;
      const orderNumber = `CST-${new Date().getFullYear()}-${String(DB.customOrders.getAll().length + 1).padStart(4, '0')}`;

      DB.customOrders.create({
        order_number: orderNumber,
        customer_id: user.id,
        customer_name: user.name,
        branch_id: branchId,
        shirt_type: shirtType,
        quantity: totalQty,
        size_breakdown: sizeBreakdown,
        color,
        design_description: designDesc,
        placement,
        text_request: textRequest,
        image_url: null,
        price_per_piece: pricePerPiece,
        total_price: totalQty * pricePerPiece,
        status: 'pending',
        due_date: new Date(dueDate).toISOString(),
        notes
      });

      DB.auditLogs.log(user.id, user.name, 'ORDER', 'Custom Orders', `Submitted custom order ${orderNumber}`);
      Utils.toast('Custom order submitted successfully!', 'success');
      setTimeout(() => App.navigate('my_orders'), 1000);
    });
  }

  function initMyOrders() {
    // Tab switching is handled by global onclick
    window.switchOrderTab = function(tab) {
      const ordersTab = document.getElementById('orders-tab');
      const customTab = document.getElementById('custom-tab');
      const ordersBtn = document.getElementById('tab-orders');
      const customBtn = document.getElementById('tab-custom');

      if (tab === 'orders') {
        if (ordersTab) ordersTab.style.display = '';
        if (customTab) customTab.style.display = 'none';
        if (ordersBtn) ordersBtn.className = 'btn btn-primary';
        if (customBtn) customBtn.className = 'btn btn-secondary';
      } else {
        if (ordersTab) ordersTab.style.display = 'none';
        if (customTab) customTab.style.display = '';
        if (ordersBtn) ordersBtn.className = 'btn btn-secondary';
        if (customBtn) customBtn.className = 'btn btn-primary';
      }
    };
  }

  function initProfile() {
    document.getElementById('client-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = Auth.currentUser();
      const name = document.getElementById('client-name').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      Auth.updateProfile(user.id, { name, phone });
      Utils.toast('Profile updated successfully', 'success');
    });

    document.getElementById('client-password-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = Auth.currentUser();
      const current = document.getElementById('client-current-pw').value;
      const newPw = document.getElementById('client-new-pw').value;
      const confirm = document.getElementById('client-confirm-pw').value;
      if (newPw !== confirm) { Utils.toast('Passwords do not match', 'danger'); return; }
      const result = Auth.changePassword(user.id, current, newPw);
      Utils.toast(result.message, result.success ? 'success' : 'danger');
      if (result.success) document.getElementById('client-password-form').reset();
    });
  }

  // ── Public API ────────────────────────────────────────────
  return {
    renderShop, renderCustomOrder, renderMyOrders, renderProfile,
    init
  };
})();
