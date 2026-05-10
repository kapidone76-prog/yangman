/**
 * cashier.js — Cashier / POS Module
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Cashier = (() => {

  // ── POS State ─────────────────────────────────────────────
  let cart = [];
  let discount = 0;
  let paymentMethod = 'cash';

  // ══════════════════════════════════════════════════════════
  // POS
  // ══════════════════════════════════════════════════════════

  function renderPOS() {
    const products = DB.products.getActive();
    const categories = DB.categories.getAll();

    return `
      <div style="display:grid;grid-template-columns:1fr 380px;gap:1.5rem;height:calc(100vh - 140px);">

        <!-- LEFT: Product Browser -->
        <div style="display:flex;flex-direction:column;gap:1rem;overflow:hidden;">
          <div class="card" style="flex-shrink:0;">
            <div class="card-body" style="padding:1rem;">
              <div style="display:flex;gap:0.75rem;align-items:center;">
                <div class="table-search" style="flex:1;">
                  <i class="fas fa-search table-search-icon"></i>
                  <input type="text" placeholder="Search products by name or SKU..." id="pos-search">
                </div>
                <select class="form-control" id="pos-category-filter" style="width:auto;">
                  <option value="">All Categories</option>
                  ${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div style="flex:1;overflow-y:auto;">
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1rem;" id="pos-products-grid">
              ${renderPOSProductCards(products)}
            </div>
          </div>
        </div>

        <!-- RIGHT: Cart -->
        <div class="card" style="display:flex;flex-direction:column;overflow:hidden;">
          <div class="card-header" style="flex-shrink:0;">
            <h3 class="card-title"><i class="fas fa-shopping-cart card-title-icon"></i>Cart</h3>
            <button class="btn btn-sm btn-secondary" id="clear-cart-btn">
              <i class="fas fa-trash"></i> Clear
            </button>
          </div>

          <!-- Cart Items -->
          <div style="flex:1;overflow-y:auto;padding:1rem;" id="cart-items-container">
            ${renderCartItems()}
          </div>

          <!-- Cart Summary -->
          <div style="flex-shrink:0;padding:1rem;border-top:1px solid var(--glass-border);">
            <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1rem;">
              <div style="display:flex;justify-content:space-between;font-size:0.875rem;color:var(--gray);">
                <span>Subtotal</span>
                <span id="cart-subtotal" style="color:var(--white);">${Utils.formatCurrency(getSubtotal())}</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.875rem;color:var(--gray);">
                <span>Discount</span>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                  <input type="number" id="discount-input" value="${discount}" min="0" max="100"
                    style="width:60px;padding:0.25rem 0.5rem;background:var(--glass-bg);border:1px solid var(--glass-border);
                    border-radius:var(--radius-sm);color:var(--white);font-size:0.8125rem;text-align:center;">
                  <span style="color:var(--gray);">%</span>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:1.125rem;font-weight:700;
                padding-top:0.75rem;border-top:1px solid var(--glass-border);">
                <span style="color:var(--white);">Total</span>
                <span id="cart-total" style="color:var(--gold);">${Utils.formatCurrency(getTotal())}</span>
              </div>
            </div>

            <!-- Payment Method -->
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;margin-bottom:1rem;">
              ${['cash','gcash','card'].map(method => `
                <button class="btn btn-sm ${paymentMethod === method ? 'btn-primary' : 'btn-secondary'} payment-method-btn"
                  data-method="${method}" style="flex-direction:column;gap:4px;padding:0.75rem 0.5rem;">
                  <i class="fas ${method === 'cash' ? 'fa-money-bill' : method === 'gcash' ? 'fa-mobile-alt' : 'fa-credit-card'}"></i>
                  <span style="font-size:0.75rem;">${Utils.capitalize(method)}</span>
                </button>
              `).join('')}
            </div>

            <button class="btn btn-primary btn-block btn-lg" id="checkout-btn" ${cart.length === 0 ? 'disabled' : ''}>
              <i class="fas fa-cash-register"></i> Process Payment
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderPOSProductCards(products) {
    if (!products.length) return `
      <div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--gray);">
        <i class="fas fa-search" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3;"></i>
        No products found
      </div>`;

    return products.map(product => `
      <div class="product-card hover-lift pos-product-card" data-product-id="${product.id}"
        style="cursor:pointer;user-select:none;">
        <div class="product-image">
          ${product.image ? `<img src="${product.image}" alt="${product.name}">` : `<i class="fas fa-tshirt"></i>`}
        </div>
        <div class="product-info">
          <div class="product-name" style="font-size:0.8125rem;">${product.name}</div>
          <div class="product-price" style="font-size:1rem;">${Utils.formatCurrency(product.price)}</div>
          <div style="font-size:0.7rem;color:var(--gray);margin-top:2px;">${product.sku}</div>
        </div>
      </div>
    `).join('');
  }

  function renderCartItems() {
    if (!cart.length) return `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;
        height:100%;color:var(--gray);text-align:center;padding:2rem;">
        <i class="fas fa-shopping-cart" style="font-size:3rem;opacity:0.2;margin-bottom:1rem;"></i>
        <p>Cart is empty.<br>Click a product to add it.</p>
      </div>`;

    return cart.map((item, i) => `
      <div style="display:flex;align-items:flex-start;gap:0.75rem;padding:0.75rem;
        background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);margin-bottom:0.5rem;">
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;color:var(--white);font-size:0.875rem;margin-bottom:4px;">${item.name}</div>
          <div style="font-size:0.75rem;color:var(--gray);margin-bottom:6px;">${Utils.formatCurrency(item.price)} each</div>
          ${item.size ? `<div style="font-size:0.75rem;color:var(--gray);">Size: ${item.size}</div>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.5rem;">
          <div style="font-weight:700;color:var(--gold);font-size:0.875rem;">${Utils.formatCurrency(item.price * item.qty)}</div>
          <div style="display:flex;align-items:center;gap:0.375rem;">
            <button class="btn btn-xs btn-secondary cart-qty-btn" data-action="decrease" data-index="${i}"
              style="width:24px;height:24px;padding:0;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-minus" style="font-size:0.625rem;"></i>
            </button>
            <span style="min-width:24px;text-align:center;font-weight:700;color:var(--white);font-size:0.875rem;">${item.qty}</span>
            <button class="btn btn-xs btn-secondary cart-qty-btn" data-action="increase" data-index="${i}"
              style="width:24px;height:24px;padding:0;display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-plus" style="font-size:0.625rem;"></i>
            </button>
            <button class="btn btn-xs btn-secondary cart-qty-btn" data-action="remove" data-index="${i}"
              style="width:24px;height:24px;padding:0;display:flex;align-items:center;justify-content:center;color:var(--danger);">
              <i class="fas fa-times" style="font-size:0.625rem;"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function getSubtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function getTotal() {
    const subtotal = getSubtotal();
    const discountAmt = subtotal * (discount / 100);
    return subtotal - discountAmt;
  }

  function addToCart(productId) {
    const product = DB.products.findById(productId);
    if (!product) return;

    const existing = cart.find(i => i.productId === productId && !i.size);
    if (existing) {
      existing.qty++;
    } else {
      // Show size selector if product has sizes
      if (product.sizes && product.sizes.length > 1 && !product.sizes.includes('One Size')) {
        showSizeSelector(product);
        return;
      }
      cart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: 1,
        size: product.sizes?.[0] || null
      });
    }
    updateCartUI();
  }

  function showSizeSelector(product) {
    Utils.createModal({
      id: 'size-selector-modal',
      title: `Select Size — ${product.name}`,
      icon: 'fa-tshirt',
      body: `
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:0.75rem;">
          ${product.sizes.map(size => `
            <button class="btn btn-secondary size-select-btn" data-size="${size}"
              style="padding:1rem;font-size:1rem;font-weight:700;">
              ${size}
            </button>
          `).join('')}
        </div>
      `,
      footer: `<button class="btn btn-secondary" data-close="size-selector-modal">Cancel</button>`
    });

    document.querySelectorAll('.size-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const size = btn.dataset.size;
        const existing = cart.find(i => i.productId === product.id && i.size === size);
        if (existing) {
          existing.qty++;
        } else {
          cart.push({ productId: product.id, name: product.name, price: product.price, qty: 1, size });
        }
        Utils.hideModal('size-selector-modal');
        updateCartUI();
      });
    });
  }

  function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    if (container) container.innerHTML = renderCartItems();

    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    if (subtotalEl) subtotalEl.textContent = Utils.formatCurrency(getSubtotal());
    if (totalEl) totalEl.textContent = Utils.formatCurrency(getTotal());

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

    // Re-attach cart button listeners
    document.querySelectorAll('.cart-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const index = parseInt(btn.dataset.index);
        if (action === 'increase') cart[index].qty++;
        else if (action === 'decrease') {
          cart[index].qty--;
          if (cart[index].qty <= 0) cart.splice(index, 1);
        } else if (action === 'remove') {
          cart.splice(index, 1);
        }
        updateCartUI();
      });
    });
  }

  function showCheckoutModal() {
    const subtotal = getSubtotal();
    const discountAmt = subtotal * (discount / 100);
    const total = getTotal();

    Utils.createModal({
      id: 'checkout-modal',
      title: 'Process Payment',
      icon: 'fa-cash-register',
      size: 'modal-md',
      body: `
        <div style="margin-bottom:1.5rem;">
          <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;font-size:0.875rem;color:var(--gray);">
            <span>Subtotal</span><span style="color:var(--white);">${Utils.formatCurrency(subtotal)}</span>
          </div>
          ${discount > 0 ? `
            <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;font-size:0.875rem;color:var(--gray);">
              <span>Discount (${discount}%)</span><span style="color:var(--danger);">-${Utils.formatCurrency(discountAmt)}</span>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:space-between;padding:1rem;
            background:var(--gold-muted);border:1px solid var(--glass-border-gold);border-radius:var(--radius-md);
            font-size:1.5rem;font-weight:700;">
            <span style="color:var(--white);">Total</span>
            <span style="color:var(--gold);">${Utils.formatCurrency(total)}</span>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Payment Method</label>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;">
            ${['cash','gcash','card'].map(method => `
              <button class="btn ${paymentMethod === method ? 'btn-primary' : 'btn-secondary'} checkout-payment-btn"
                data-method="${method}" style="flex-direction:column;gap:6px;padding:1rem;">
                <i class="fas ${method === 'cash' ? 'fa-money-bill' : method === 'gcash' ? 'fa-mobile-alt' : 'fa-credit-card'}" style="font-size:1.25rem;"></i>
                <span>${Utils.capitalize(method)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="form-group" id="cash-tendered-group" style="${paymentMethod !== 'cash' ? 'display:none;' : ''}">
          <label class="form-label">Amount Tendered (₱)</label>
          <input type="number" class="form-control" id="amount-tendered" value="${Math.ceil(total / 100) * 100}" min="${total}" step="50">
          <div style="margin-top:0.5rem;font-size:0.875rem;color:var(--gray);">
            Change: <strong id="change-display" style="color:var(--gold);">${Utils.formatCurrency(Math.ceil(total / 100) * 100 - total)}</strong>
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="checkout-modal">Cancel</button>
        <button class="btn btn-primary btn-lg" id="confirm-payment-btn">
          <i class="fas fa-check"></i> Confirm Payment
        </button>
      `
    });

    // Payment method toggle
    document.querySelectorAll('.checkout-payment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        paymentMethod = btn.dataset.method;
        document.querySelectorAll('.checkout-payment-btn').forEach(b => {
          b.className = `btn ${b.dataset.method === paymentMethod ? 'btn-primary' : 'btn-secondary'} checkout-payment-btn`;
          b.style.cssText = 'flex-direction:column;gap:6px;padding:1rem;';
        });
        const cashGroup = document.getElementById('cash-tendered-group');
        if (cashGroup) cashGroup.style.display = paymentMethod === 'cash' ? '' : 'none';
      });
    });

    // Change calculation
    document.getElementById('amount-tendered')?.addEventListener('input', (e) => {
      const tendered = parseFloat(e.target.value) || 0;
      const change = Math.max(0, tendered - total);
      const changeEl = document.getElementById('change-display');
      if (changeEl) changeEl.textContent = Utils.formatCurrency(change);
    });

    // Confirm payment
    document.getElementById('confirm-payment-btn').addEventListener('click', () => {
      const tendered = paymentMethod === 'cash' ? parseFloat(document.getElementById('amount-tendered').value) || 0 : total;
      if (paymentMethod === 'cash' && tendered < total) {
        Utils.toast('Amount tendered is less than total', 'danger');
        return;
      }
      processTransaction(total, subtotal, discountAmt, tendered);
    });
  }

  function processTransaction(total, subtotal, discountAmt, tendered) {
    const user = Auth.currentUser();
    const change = Math.max(0, tendered - total);

    const txnNumber = `TXN-${new Date().getFullYear()}-${String(DB.sales.getAll().length + 1).padStart(4, '0')}`;

    const sale = DB.sales.create({
      transaction_number: txnNumber,
      cashier_id: user.id,
      cashier_name: user.name,
      branch_id: user.branch_id || 1,
      subtotal,
      discount: discountAmt,
      total,
      payment_method: paymentMethod,
      amount_tendered: tendered,
      change,
      status: 'completed'
    });

    // Deduct inventory
    cart.forEach(item => {
      DB.inventory.deduct(item.productId, user.branch_id || 1, item.qty);
    });

    DB.auditLogs.log(user.id, user.name, 'SALE', 'POS', `Processed transaction ${txnNumber} — ${Utils.formatCurrency(total)}`);

    Utils.hideModal('checkout-modal');

    // Snapshot cart for receipt BEFORE resetting
    const receiptCart = [...cart];
    
    // Reset cart
    cart = [];
    discount = 0;
    paymentMethod = 'cash';

    showReceiptModal(sale, receiptCart);
  }

  function showReceiptModal(sale, receiptCart = []) {

    Utils.createModal({
      id: 'receipt-modal',
      title: 'Transaction Receipt',
      icon: 'fa-receipt',
      body: `
        <div id="receipt-content" style="font-family:monospace;font-size:0.875rem;color:var(--white);">
          <div style="text-align:center;margin-bottom:1.5rem;">
            <div style="font-size:1.5rem;font-weight:700;color:var(--gold);margin-bottom:4px;">YANGMAN</div>
            <div style="color:var(--gray);font-size:0.8125rem;">Oriental Mindoro</div>
            <div style="color:var(--gray);font-size:0.75rem;margin-top:4px;">${Utils.formatDateTime(sale.created_at)}</div>
          </div>

          <div style="border-top:1px dashed var(--glass-border);border-bottom:1px dashed var(--glass-border);padding:1rem 0;margin-bottom:1rem;">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <span style="color:var(--gray);">Transaction #</span>
              <span style="color:var(--gold);font-weight:700;">${sale.transaction_number}</span>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <span style="color:var(--gray);">Cashier</span>
              <span>${sale.cashier_name}</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:var(--gray);">Payment</span>
              <span>${Utils.capitalize(sale.payment_method)}</span>
            </div>
          </div>

          <div style="border-bottom:1px dashed var(--glass-border);padding-bottom:1rem;margin-bottom:1rem;">
            <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;color:var(--gray);font-size:0.75rem;">
              <span>Subtotal</span><span style="color:var(--white);">${Utils.formatCurrency(sale.subtotal)}</span>
            </div>
            ${sale.discount > 0 ? `
              <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;color:var(--gray);font-size:0.75rem;">
                <span>Discount</span><span style="color:var(--danger);">-${Utils.formatCurrency(sale.discount)}</span>
              </div>
            ` : ''}
            <div style="display:flex;justify-content:space-between;font-size:1.125rem;font-weight:700;">
              <span>TOTAL</span><span style="color:var(--gold);">${Utils.formatCurrency(sale.total)}</span>
            </div>
            ${sale.payment_method === 'cash' ? `
              <div style="display:flex;justify-content:space-between;margin-top:0.5rem;color:var(--gray);font-size:0.75rem;">
                <span>Tendered</span><span style="color:var(--white);">${Utils.formatCurrency(sale.amount_tendered)}</span>
              </div>
              <div style="display:flex;justify-content:space-between;color:var(--gray);font-size:0.75rem;">
                <span>Change</span><span style="color:var(--success);">${Utils.formatCurrency(sale.change)}</span>
              </div>
            ` : ''}
          </div>

          <div style="text-align:center;color:var(--gray);font-size:0.75rem;">
            Thank you for shopping at Yangman!<br>
            Please come again.
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" id="print-receipt-btn">
          <i class="fas fa-print"></i> Print Receipt
        </button>
        <button class="btn btn-primary" id="new-transaction-btn">
          <i class="fas fa-plus"></i> New Transaction
        </button>
      `
    });

    document.getElementById('print-receipt-btn').addEventListener('click', () => {
      Utils.printElement(document.getElementById('receipt-content'));
    });

    document.getElementById('new-transaction-btn').addEventListener('click', () => {
      Utils.hideModal('receipt-modal');
      App.navigate('pos');
    });
  }


  // ══════════════════════════════════════════════════════════
  // TRANSACTIONS
  // ══════════════════════════════════════════════════════════

  function renderTransactions() {
    const user = Auth.currentUser();
    const sales = DB.sales.byCashier(user.id).reverse();
    const todayTotal = DB.sales.getTodayTotal(user.branch_id);

    return `
      <div class="dashboard-grid" style="margin-bottom:2rem;">
        ${Components.statCard({ icon: 'fa-peso-sign', iconClass: 'gold', label: "Today's Sales", value: todayTotal, prefix: '₱' })}
        ${Components.statCard({ icon: 'fa-receipt', iconClass: 'info', label: 'My Transactions', value: sales.length })}
        ${Components.statCard({ icon: 'fa-chart-line', iconClass: 'success', label: 'Total Processed', value: sales.reduce((s, t) => s + (t.total || 0), 0), prefix: '₱' })}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-receipt card-title-icon"></i>Transaction History</h3>
          <button class="btn btn-sm btn-secondary" id="export-txn-btn">
            <i class="fas fa-download"></i> Export
          </button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Transaction #</th>
                  <th>Subtotal</th>
                  <th>Discount</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Change</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                ${sales.map(sale => `
                  <tr>
                    <td data-label="Transaction #"><strong style="color:var(--gold);">${sale.transaction_number}</strong></td>
                    <td data-label="Subtotal">${Utils.formatCurrency(sale.subtotal)}</td>
                    <td data-label="Discount">${sale.discount > 0 ? `<span style="color:var(--danger);">-${Utils.formatCurrency(sale.discount)}</span>` : '—'}</td>
                    <td data-label="Total"><strong style="color:var(--gold);">${Utils.formatCurrency(sale.total)}</strong></td>
                    <td data-label="Payment">${Utils.paymentBadge(sale.payment_method)}</td>
                    <td data-label="Change">${sale.payment_method === 'cash' ? Utils.formatCurrency(sale.change) : '—'}</td>
                    <td data-label="Date">${Utils.formatDateTime(sale.created_at)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // SALES REPORT
  // ══════════════════════════════════════════════════════════

  function renderSalesReport() {
    const user = Auth.currentUser();
    const allSales = DB.sales.getAll();
    const mySales = DB.sales.byCashier(user.id);
    const todayTotal = DB.sales.getTodayTotal(user.branch_id);

    // Group by day for chart
    const last7 = DB.analytics.revenueByDay(7);

    // Payment method breakdown
    const paymentBreakdown = ['cash','gcash','card'].map(method => {
      const methodSales = allSales.filter(s => s.payment_method === method);
      return {
        method,
        count: methodSales.length,
        total: methodSales.reduce((s, t) => s + (t.total || 0), 0)
      };
    });

    return `
      <div class="dashboard-grid" style="margin-bottom:2rem;">
        ${Components.statCard({ icon: 'fa-peso-sign', iconClass: 'gold', label: "Today's Revenue", value: todayTotal, prefix: '₱' })}
        ${Components.statCard({ icon: 'fa-receipt', iconClass: 'info', label: 'Total Transactions', value: allSales.length })}
        ${Components.statCard({ icon: 'fa-user', iconClass: 'success', label: 'My Transactions', value: mySales.length })}
        ${Components.statCard({ icon: 'fa-chart-line', iconClass: 'warning', label: 'Total Revenue', value: allSales.reduce((s, t) => s + (t.total || 0), 0), prefix: '₱' })}
      </div>

      <div class="grid-2" style="margin-bottom:2rem;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-chart-bar card-title-icon"></i>Revenue (Last 7 Days)</h3>
          </div>
          <div class="card-body">
            <canvas id="cashier-revenue-chart" style="height:280px;"></canvas>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-credit-card card-title-icon"></i>Payment Methods</h3>
          </div>
          <div class="card-body">
            <div style="display:flex;flex-direction:column;gap:1rem;">
              ${paymentBreakdown.map(p => {
                const totalRevenue = allSales.reduce((s, t) => s + (t.total || 0), 0);
                const pct = totalRevenue > 0 ? Math.round((p.total / totalRevenue) * 100) : 0;
                const icons = { cash: 'fa-money-bill', gcash: 'fa-mobile-alt', card: 'fa-credit-card' };
                return `
                  <div>
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                      <div style="display:flex;align-items:center;gap:0.5rem;">
                        <i class="fas ${icons[p.method]}" style="color:var(--gold);width:16px;"></i>
                        <span style="color:var(--white);font-size:0.875rem;">${Utils.capitalize(p.method)}</span>
                        <span class="badge info" style="font-size:0.7rem;">${p.count} txn</span>
                      </div>
                      <span style="color:var(--gold);font-weight:700;font-size:0.875rem;">${Utils.formatCurrency(p.total)}</span>
                    </div>
                    <div style="height:8px;background:var(--black-4);border-radius:var(--radius-full);overflow:hidden;">
                      <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--gold-dark),var(--gold));border-radius:var(--radius-full);"></div>
                    </div>
                  </div>
                `;
              }).join('')}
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
      case 'pos':           initPOS(); break;
      case 'transactions':  initTransactions(); break;
      case 'sales_report':  initSalesReport(); break;
    }
  }

  function initPOS() {
    // Product click
    document.addEventListener('click', function handler(e) {
      const card = e.target.closest('.pos-product-card');
      if (card) {
        const productId = parseInt(card.dataset.productId);
        addToCart(productId);
      }
    });

    // Search
    const searchInput = document.getElementById('pos-search');
    const categoryFilter = document.getElementById('pos-category-filter');

    function filterProducts() {
      const query = searchInput?.value.toLowerCase() || '';
      const catId = categoryFilter?.value ? parseInt(categoryFilter.value) : null;
      let products = DB.products.getActive();
      if (query) products = products.filter(p => p.name.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query));
      if (catId) products = products.filter(p => p.category_id === catId);
      const grid = document.getElementById('pos-products-grid');
      if (grid) grid.innerHTML = renderPOSProductCards(products);
    }

    searchInput?.addEventListener('input', Utils.debounce(filterProducts, 300));
    categoryFilter?.addEventListener('change', filterProducts);

    // Clear cart
    document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
      if (!cart.length) return;
      Utils.confirmDialog({
        title: 'Clear Cart',
        message: 'Remove all items from cart?',
        type: 'warning',
        confirmText: 'Clear',
        onConfirm: () => {
          cart = [];
          discount = 0;
          updateCartUI();
        }
      });
    });

    // Discount input
    document.getElementById('discount-input')?.addEventListener('input', (e) => {
      discount = Math.min(100, Math.max(0, parseFloat(e.target.value) || 0));
      const totalEl = document.getElementById('cart-total');
      if (totalEl) totalEl.textContent = Utils.formatCurrency(getTotal());
    });

    // Payment method buttons
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('.payment-method-btn');
      if (btn) {
        paymentMethod = btn.dataset.method;
        document.querySelectorAll('.payment-method-btn').forEach(b => {
          b.className = `btn btn-sm ${b.dataset.method === paymentMethod ? 'btn-primary' : 'btn-secondary'} payment-method-btn`;
          b.style.cssText = 'flex-direction:column;gap:4px;padding:0.75rem 0.5rem;';
        });
      }
    });

    // Checkout
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      if (!cart.length) return;
      showCheckoutModal();
    });

    // Init cart UI
    updateCartUI();
  }

  function initTransactions() {
    document.getElementById('export-txn-btn')?.addEventListener('click', () => {
      const user = Auth.currentUser();
      Utils.exportCSV(DB.sales.byCashier(user.id).map(s => ({
        'Transaction #': s.transaction_number, Total: s.total, Payment: s.payment_method, Date: s.created_at
      })), 'my_transactions.csv');
    });
  }

  function initSalesReport() {
    setTimeout(() => {
      const revCtx = document.getElementById('cashier-revenue-chart');
      if (revCtx) {
        const data = DB.analytics.revenueByDay(7);
        new Chart(revCtx, {
          type: 'bar',
          data: {
            labels: data.map(d => d.label),
            datasets: [{
              label: 'Revenue',
              data: data.map(d => d.total),
              backgroundColor: 'rgba(201,168,76,0.7)',
              borderColor: '#C9A84C',
              borderWidth: 1,
              borderRadius: 6
            }]
          },
          options: Utils.getChartDefaults()
        });
      }
    }, 100);
  }

  // ── Public API ────────────────────────────────────────────
  return {
    renderPOS, renderTransactions, renderSalesReport,
    init
  };
})();
