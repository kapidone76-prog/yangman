/**
 * staff.js — Staff Module
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Staff = (() => {

  // ══════════════════════════════════════════════════════════
  // DASHBOARD
  // ══════════════════════════════════════════════════════════

  function renderDashboard() {
    const user = Auth.currentUser();
    const pendingOrders = DB.orders.byStatus('pending').length;
    const processingOrders = DB.orders.byStatus('processing').length;
    const printingOrders = DB.orders.byStatus('printing').length;
    const readyOrders = DB.orders.byStatus('ready').length;
    const lowStock = DB.inventory.getLowStock().length;
    const pendingCustom = DB.customOrders.byStatus('pending').length;

    return `
      <div class="dashboard-grid">
        ${Components.statCard({ icon: 'fa-clock', iconClass: 'warning', label: 'Pending Orders', value: pendingOrders })}
        ${Components.statCard({ icon: 'fa-cog', iconClass: 'info', label: 'In Processing', value: processingOrders })}
        ${Components.statCard({ icon: 'fa-print', iconClass: 'gold', label: 'Printing', value: printingOrders })}
        ${Components.statCard({ icon: 'fa-check-circle', iconClass: 'success', label: 'Ready for Pickup', value: readyOrders })}
      </div>

      <div class="grid-2" style="margin-top:2rem;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-tasks card-title-icon"></i>Today's Work Queue</h3>
          </div>
          <div class="card-body">
            ${renderWorkQueue()}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-exclamation-triangle card-title-icon"></i>Alerts</h3>
          </div>
          <div class="card-body">
            ${renderStaffAlerts(lowStock, pendingCustom)}
          </div>
        </div>
      </div>
    `;
  }

  function renderWorkQueue() {
    const orders = DB.orders.getAll()
      .filter(o => ['pending','processing','printing'].includes(o.status))
      .slice(0, 6);

    if (!orders.length) return `
      <div style="text-align:center;padding:2rem;color:var(--gray);">
        <i class="fas fa-check-circle" style="font-size:2rem;display:block;margin-bottom:1rem;color:var(--success);opacity:0.5;"></i>
        All caught up! No pending work.
      </div>`;

    return `
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        ${orders.map(order => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem;
            background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div>
              <div style="font-weight:600;color:var(--white);font-size:0.875rem;">${order.order_number}</div>
              <div style="font-size:0.75rem;color:var(--gray);">${order.customer_name}</div>
            </div>
            ${Utils.statusBadge(order.status)}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderStaffAlerts(lowStock, pendingCustom) {
    const alerts = [];
    if (lowStock > 0) alerts.push({ icon: 'fa-boxes', color: 'danger', text: `${lowStock} item${lowStock !== 1 ? 's' : ''} low on stock` });
    if (pendingCustom > 0) alerts.push({ icon: 'fa-paint-brush', color: 'warning', text: `${pendingCustom} custom order${pendingCustom !== 1 ? 's' : ''} pending review` });

    if (!alerts.length) return `
      <div style="text-align:center;padding:2rem;color:var(--gray);">
        <i class="fas fa-shield-alt" style="font-size:2rem;display:block;margin-bottom:1rem;color:var(--success);opacity:0.5;"></i>
        No alerts at this time.
      </div>`;

    return `
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        ${alerts.map(a => `
          <div style="display:flex;align-items:center;gap:1rem;padding:1rem;
            background:rgba(var(--${a.color}-rgb, 231,76,60),0.1);
            border:1px solid rgba(var(--${a.color}-rgb, 231,76,60),0.3);
            border-radius:var(--radius-md);">
            <i class="fas ${a.icon}" style="color:var(--${a.color});font-size:1.25rem;"></i>
            <span style="color:var(--white-3);">${a.text}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // ORDERS
  // ══════════════════════════════════════════════════════════

  function renderOrders() {
    const orders = DB.orders.getAll().reverse();

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-shopping-bag card-title-icon"></i>Order Fulfillment</h3>
        </div>
        <div class="card-body">
          <div class="table-toolbar">
            <div class="table-search">
              <i class="fas fa-search table-search-icon"></i>
              <input type="text" placeholder="Search orders..." id="staff-order-search">
            </div>
            <select class="form-control" id="staff-order-status-filter" style="width:auto;">
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="printing">Printing</option>
              <option value="ready">Ready</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div class="table-container">
            <table class="data-table" id="staff-orders-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Type</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="staff-orders-tbody">
                ${renderStaffOrderRows(orders)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderStaffOrderRows(orders) {
    if (!orders.length) return `<tr><td colspan="7" style="text-align:center;padding:3rem;color:var(--gray);">
      <i class="fas fa-inbox" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3;"></i>No orders found</td></tr>`;

    return orders.map(order => `
      <tr>
        <td data-label="Order #"><strong style="color:var(--gold);">${order.order_number}</strong></td>
        <td data-label="Customer">${order.customer_name}</td>
        <td data-label="Type">
          <span class="badge ${order.type === 'custom' ? 'warning' : 'info'}">
            ${Utils.capitalize(order.type || 'regular')}
          </span>
        </td>
        <td data-label="Total"><strong>${Utils.formatCurrency(order.total)}</strong></td>
        <td data-label="Status">${Utils.statusBadge(order.status)}</td>
        <td data-label="Date">${Utils.formatDate(order.created_at)}</td>
        <td data-label="Actions">
          <div class="td-actions">
            <button class="action-btn view" data-action="staff-view-order" data-id="${order.id}" title="View">
              <i class="fas fa-eye"></i>
            </button>
            <button class="action-btn edit" data-action="staff-update-order" data-id="${order.id}" title="Update Status">
              <i class="fas fa-edit"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function showStaffOrderModal(orderId) {
    const order = DB.orders.findById(orderId);
    if (!order) return;
    const items = DB.orders.getItems(orderId);
    const statuses = ['pending','processing','printing','ready','completed'];

    Utils.createModal({
      id: 'staff-order-modal',
      title: `Order ${order.order_number}`,
      icon: 'fa-shopping-bag',
      size: 'modal-lg',
      body: `
        <div style="margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
            <div>
              <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Customer</div>
              <div style="font-weight:600;color:var(--white);">${order.customer_name}</div>
            </div>
            <div>${Utils.statusBadge(order.status)}</div>
          </div>
          ${Components.orderTimeline(order.status)}
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead><tr><th>Product</th><th>Size</th><th>Color</th><th>Qty</th><th>Subtotal</th></tr></thead>
            <tbody>
              ${items.map(item => {
                const product = DB.products.findById(item.product_id);
                return `
                  <tr>
                    <td>${product?.name || 'Unknown'}</td>
                    <td>${item.size || '—'}</td>
                    <td>${item.color || '—'}</td>
                    <td>${item.quantity}</td>
                    <td><strong style="color:var(--gold);">${Utils.formatCurrency(item.subtotal)}</strong></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top:1.5rem;" class="form-group">
          <label class="form-label">Update Status</label>
          <select class="form-control" id="staff-new-status">
            ${statuses.map(s => `<option value="${s}" ${order.status === s ? 'selected' : ''}>${Utils.capitalize(s)}</option>`).join('')}
          </select>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="staff-order-modal">Close</button>
        <button class="btn btn-primary" id="staff-confirm-status-btn" data-id="${orderId}">
          <i class="fas fa-check"></i> Update Status
        </button>
      `
    });

    document.getElementById('staff-confirm-status-btn').addEventListener('click', () => {
      const newStatus = document.getElementById('staff-new-status').value;
      DB.orders.update(orderId, { status: newStatus });
      Utils.toast('Order status updated', 'success');
      Utils.hideModal('staff-order-modal');
      App.navigate('orders');
    });
  }


  // ══════════════════════════════════════════════════════════
  // CUSTOM ORDERS
  // ══════════════════════════════════════════════════════════

  function renderCustomOrders() {
    const customOrders = DB.customOrders.getAll().reverse();

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-paint-brush card-title-icon"></i>Custom Order Processing</h3>
        </div>
        <div class="card-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:1.5rem;">
            ${customOrders.map(co => `
              <div class="card hover-lift" style="margin:0;">
                <div class="card-body">
                  <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1rem;">
                    <div>
                      <div style="font-weight:700;color:var(--gold);font-size:0.875rem;">${co.order_number}</div>
                      <div style="font-weight:600;color:var(--white);margin-top:2px;">${co.customer_name}</div>
                    </div>
                    ${Utils.statusBadge(co.status)}
                  </div>

                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1rem;">
                    <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                      <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Shirt Type</div>
                      <div style="font-size:0.875rem;color:var(--white);">${co.shirt_type}</div>
                    </div>
                    <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                      <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Quantity</div>
                      <div style="font-size:0.875rem;font-weight:700;color:var(--white);">${co.quantity} pcs</div>
                    </div>
                    <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                      <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Color</div>
                      <div style="font-size:0.875rem;color:var(--white);">${co.color}</div>
                    </div>
                    <div style="padding:0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                      <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Due Date</div>
                      <div style="font-size:0.875rem;color:var(--white);">${Utils.formatDate(co.due_date)}</div>
                    </div>
                  </div>

                  <div style="font-size:0.8125rem;color:var(--gray);margin-bottom:1rem;line-height:1.5;">
                    ${Utils.truncate(co.design_description, 80)}
                  </div>

                  <div style="display:flex;gap:0.5rem;">
                    <button class="btn btn-sm btn-secondary" style="flex:1;" data-action="staff-view-custom" data-id="${co.id}">
                      <i class="fas fa-eye"></i> View
                    </button>
                    <button class="btn btn-sm btn-primary" style="flex:1;" data-action="staff-update-custom" data-id="${co.id}">
                      <i class="fas fa-edit"></i> Update
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // PRODUCTION TRACKING
  // ══════════════════════════════════════════════════════════

  function renderProduction() {
    const statuses = ['pending','processing','printing','ready'];
    const allOrders = DB.orders.getAll();
    const allCustom = DB.customOrders.getAll();

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-industry card-title-icon"></i>Production Board</h3>
        </div>
        <div class="card-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.5rem;">
            ${statuses.map(status => {
              const statusOrders = allOrders.filter(o => o.status === status);
              const statusCustom = allCustom.filter(o => o.status === status);
              const total = statusOrders.length + statusCustom.length;

              const colors = { pending: 'warning', processing: 'info', printing: 'gold', ready: 'success' };
              const icons = { pending: 'fa-clock', processing: 'fa-cog fa-spin', printing: 'fa-print', ready: 'fa-check-circle' };

              return `
                <div class="card" style="margin:0;border-top:3px solid var(--${colors[status]});">
                  <div class="card-body">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
                      <div style="display:flex;align-items:center;gap:0.75rem;">
                        <div style="width:36px;height:36px;background:var(--glass-bg);border:1px solid var(--glass-border);
                          border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                          color:var(--${colors[status]});">
                          <i class="fas ${icons[status]}"></i>
                        </div>
                        <div>
                          <div style="font-weight:700;color:var(--white);text-transform:capitalize;">${status}</div>
                          <div style="font-size:0.75rem;color:var(--gray);">${total} item${total !== 1 ? 's' : ''}</div>
                        </div>
                      </div>
                      <div style="font-size:2rem;font-weight:700;color:var(--${colors[status]});">${total}</div>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:200px;overflow-y:auto;">
                      ${statusOrders.slice(0, 3).map(o => `
                        <div style="padding:0.5rem 0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);
                          border-radius:var(--radius-sm);font-size:0.8125rem;">
                          <div style="color:var(--gold);font-weight:600;">${o.order_number}</div>
                          <div style="color:var(--gray);">${o.customer_name}</div>
                        </div>
                      `).join('')}
                      ${statusCustom.slice(0, 2).map(o => `
                        <div style="padding:0.5rem 0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border-gold);
                          border-radius:var(--radius-sm);font-size:0.8125rem;">
                          <div style="color:var(--gold);font-weight:600;">${o.order_number} <span class="badge warning" style="font-size:0.6rem;">Custom</span></div>
                          <div style="color:var(--gray);">${o.customer_name}</div>
                        </div>
                      `).join('')}
                      ${total > 5 ? `<div style="text-align:center;font-size:0.75rem;color:var(--gray);padding:0.5rem;">+${total - 5} more</div>` : ''}
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // INVENTORY
  // ══════════════════════════════════════════════════════════

  function renderInventory() {
    const user = Auth.currentUser();
    const branchId = user?.branch_id;
    const inventory = branchId ? DB.inventory.byBranch(branchId) : DB.inventory.getAll();
    const products = DB.products.getAll();
    const branches = DB.branches.getAll();
    const lowStock = DB.inventory.getLowStock();

    return `
      ${lowStock.length ? `
        <div style="display:flex;align-items:center;gap:1rem;padding:1rem 1.5rem;
          background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.3);border-radius:var(--radius-lg);margin-bottom:1.5rem;">
          <i class="fas fa-exclamation-triangle" style="color:var(--danger);font-size:1.25rem;"></i>
          <span style="color:var(--white-3);"><strong style="color:var(--danger);">Low Stock Alert:</strong> ${lowStock.length} item${lowStock.length !== 1 ? 's' : ''} need restocking.</span>
        </div>
      ` : ''}

      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-boxes card-title-icon"></i>Inventory — ${branchId ? DB.branches.findById(branchId)?.name : 'All Branches'}</h3>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Branch</th>
                  <th>Stock</th>
                  <th>Min</th>
                  <th>Max</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${inventory.map(inv => {
                  const product = products.find(p => p.id === inv.product_id);
                  const branch = branches.find(b => b.id === inv.branch_id);
                  return Components.inventoryRow(inv, product, branch);
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════════
  // RAW MATERIALS
  // ══════════════════════════════════════════════════════════

  function renderRawMaterials() {
    const materials = DB.rawMaterials.getAll();
    const lowMaterials = DB.rawMaterials.getLow();

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-layer-group card-title-icon"></i>Raw Materials</h3>
          <button class="btn btn-primary btn-sm" id="add-material-btn">
            <i class="fas fa-plus"></i> Add Material
          </button>
        </div>
        <div class="card-body">
          ${lowMaterials.length ? `
            <div style="display:flex;align-items:center;gap:1rem;padding:1rem 1.5rem;
              background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.3);border-radius:var(--radius-lg);margin-bottom:1.5rem;">
              <i class="fas fa-exclamation-triangle" style="color:var(--danger);"></i>
              <span style="color:var(--white-3);">${lowMaterials.length} material${lowMaterials.length !== 1 ? 's' : ''} running low.</span>
            </div>
          ` : ''}

          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Unit</th>
                  <th>Quantity</th>
                  <th>Min Stock</th>
                  <th>Cost/Unit</th>
                  <th>Supplier</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${materials.map(mat => {
                  const isLow = mat.quantity <= mat.min_stock;
                  const pct = Math.round((mat.quantity / (mat.min_stock * 3)) * 100);
                  return `
                    <tr>
                      <td data-label="Material"><strong style="color:var(--white);">${mat.name}</strong></td>
                      <td data-label="Unit">${mat.unit}</td>
                      <td data-label="Quantity">
                        <div style="display:flex;align-items:center;gap:0.75rem;">
                          <span style="font-weight:700;color:${isLow ? 'var(--danger)' : 'var(--white)'};">${mat.quantity}</span>
                          <div class="progress" style="width:80px;">
                            <div class="progress-bar ${isLow ? 'danger' : ''}" style="width:${Math.min(pct, 100)}%"></div>
                          </div>
                        </div>
                      </td>
                      <td data-label="Min Stock">${mat.min_stock}</td>
                      <td data-label="Cost/Unit">${Utils.formatCurrency(mat.cost_per_unit)}</td>
                      <td data-label="Supplier">${mat.supplier}</td>
                      <td data-label="Status">${isLow ? Utils.statusBadge('low') : Utils.statusBadge('active')}</td>
                      <td data-label="Actions">
                        <div class="td-actions">
                          <button class="action-btn edit" data-action="update-material" data-id="${mat.id}" title="Update">
                            <i class="fas fa-edit"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function showUpdateMaterialModal(matId) {
    const mat = DB.rawMaterials.findById(matId);
    if (!mat) return;

    Utils.createModal({
      id: 'material-modal',
      title: 'Update Raw Material',
      icon: 'fa-layer-group',
      body: `
        <div style="margin-bottom:1.5rem;padding:1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
          <div style="font-weight:600;color:var(--white);">${mat.name}</div>
          <div style="font-size:0.875rem;color:var(--gray);">Current: ${mat.quantity} ${mat.unit}</div>
        </div>
        <div class="form-group">
          <label class="form-label">Adjustment Type</label>
          <select class="form-control" id="mat-type">
            <option value="set">Set Exact Quantity</option>
            <option value="add">Add (+)</option>
            <option value="deduct">Deduct (-)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Quantity (${mat.unit})</label>
          <input type="number" class="form-control" id="mat-qty" value="${mat.quantity}" min="0">
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="material-modal">Cancel</button>
        <button class="btn btn-primary" id="save-material-btn">
          <i class="fas fa-save"></i> Update
        </button>
      `
    });

    document.getElementById('save-material-btn').addEventListener('click', () => {
      const type = document.getElementById('mat-type').value;
      const qty = parseInt(document.getElementById('mat-qty').value);
      if (isNaN(qty) || qty < 0) { Utils.toast('Enter a valid quantity', 'danger'); return; }

      let newQty = qty;
      if (type === 'add') newQty = mat.quantity + qty;
      else if (type === 'deduct') newQty = Math.max(0, mat.quantity - qty);

      DB.rawMaterials.update(matId, { quantity: newQty });
      Utils.toast('Material updated', 'success');
      Utils.hideModal('material-modal');
      App.navigate('raw_materials');
    });
  }

  // ══════════════════════════════════════════════════════════
  // INIT
  // ══════════════════════════════════════════════════════════

  function init(page) {
    switch (page) {
      case 'orders':        initOrders(); break;
      case 'custom_orders': initCustomOrders(); break;
      case 'inventory':     initInventory(); break;
      case 'raw_materials': initRawMaterials(); break;
    }
  }

  function initOrders() {
    const searchInput = document.getElementById('staff-order-search');
    const statusFilter = document.getElementById('staff-order-status-filter');

    function filterOrders() {
      const query = searchInput?.value.toLowerCase() || '';
      const status = statusFilter?.value || '';
      let orders = DB.orders.getAll().reverse();
      if (query) orders = orders.filter(o => o.order_number.toLowerCase().includes(query) || o.customer_name.toLowerCase().includes(query));
      if (status) orders = orders.filter(o => o.status === status);
      const tbody = document.getElementById('staff-orders-tbody');
      if (tbody) tbody.innerHTML = renderStaffOrderRows(orders);
    }

    searchInput?.addEventListener('input', Utils.debounce(filterOrders, 300));
    statusFilter?.addEventListener('change', filterOrders);

    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);
      if (action === 'staff-view-order' || action === 'staff-update-order') showStaffOrderModal(id);
    });
  }

  function initCustomOrders() {
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);

      if (action === 'staff-view-custom' || action === 'staff-update-custom') {
        const co = DB.customOrders.findById(id);
        if (!co) return;
        const statuses = ['pending','processing','printing','ready','completed'];

        Utils.createModal({
          id: 'staff-custom-modal',
          title: `Custom Order ${co.order_number}`,
          icon: 'fa-paint-brush',
          size: 'modal-lg',
          body: `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
              <div><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Customer</div><div style="font-weight:600;color:var(--white);">${co.customer_name}</div></div>
              <div><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Shirt Type</div><div style="font-weight:600;color:var(--white);">${co.shirt_type}</div></div>
              <div><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Quantity</div><div style="font-weight:700;color:var(--gold);">${co.quantity} pcs</div></div>
              <div><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Color</div><div style="font-weight:600;color:var(--white);">${co.color}</div></div>
              <div><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Due Date</div><div style="font-weight:600;color:var(--white);">${Utils.formatDate(co.due_date)}</div></div>
              <div><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Price/pc</div><div style="font-weight:600;color:var(--gold);">${Utils.formatCurrency(co.price_per_piece)}</div></div>
            </div>
            <div style="padding:1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);margin-bottom:1.5rem;">
              <div style="font-size:0.75rem;color:var(--gray);margin-bottom:6px;">Design Description</div>
              <div style="color:var(--white-3);">${co.design_description}</div>
              ${co.placement ? `<div style="margin-top:0.75rem;"><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Placement</div><div style="color:var(--white-3);">${co.placement}</div></div>` : ''}
              ${co.text_request ? `<div style="margin-top:0.75rem;"><div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Text Request</div><div style="color:var(--white-3);">${co.text_request}</div></div>` : ''}
            </div>
            <div class="form-group">
              <label class="form-label">Update Status</label>
              <select class="form-control" id="staff-custom-new-status">
                ${statuses.map(s => `<option value="${s}" ${co.status === s ? 'selected' : ''}>${Utils.capitalize(s)}</option>`).join('')}
              </select>
            </div>
          `,
          footer: `
            <button class="btn btn-secondary" data-close="staff-custom-modal">Close</button>
            <button class="btn btn-primary" id="staff-custom-confirm-btn" data-id="${id}">
              <i class="fas fa-check"></i> Update Status
            </button>
          `
        });

        document.getElementById('staff-custom-confirm-btn').addEventListener('click', () => {
          const newStatus = document.getElementById('staff-custom-new-status').value;
          DB.customOrders.update(id, { status: newStatus });
          Utils.toast('Custom order updated', 'success');
          Utils.hideModal('staff-custom-modal');
          App.navigate('custom_orders');
        });
      }
    });
  }

  function initInventory() {
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action="update-stock"]');
      if (btn) {
        const invId = parseInt(btn.dataset.id);
        const inv = DB.inventory.getAll().find(i => i.id === invId);
        if (!inv) return;
        const product = DB.products.findById(inv.product_id);
        const branch = DB.branches.findById(inv.branch_id);

        Utils.createModal({
          id: 'staff-stock-modal',
          title: 'Update Stock',
          icon: 'fa-boxes',
          body: `
            <div style="margin-bottom:1.5rem;padding:1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
              <div style="font-weight:600;color:var(--white);">${product?.name || 'Unknown'}</div>
              <div style="font-size:0.875rem;color:var(--gray);">${branch?.name || 'Unknown Branch'}</div>
              <div style="margin-top:0.5rem;font-size:0.875rem;color:var(--white-3);">Current: <strong style="color:var(--gold);">${inv.quantity}</strong></div>
            </div>
            <div class="form-group">
              <label class="form-label">Adjustment Type</label>
              <select class="form-control" id="staff-stock-type">
                <option value="set">Set Exact Quantity</option>
                <option value="add">Add Stock (+)</option>
                <option value="deduct">Deduct Stock (-)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Quantity</label>
              <input type="number" class="form-control" id="staff-stock-qty" value="${inv.quantity}" min="0">
            </div>
          `,
          footer: `
            <button class="btn btn-secondary" data-close="staff-stock-modal">Cancel</button>
            <button class="btn btn-primary" id="staff-save-stock-btn">
              <i class="fas fa-save"></i> Update
            </button>
          `
        });

        document.getElementById('staff-save-stock-btn').addEventListener('click', () => {
          const type = document.getElementById('staff-stock-type').value;
          const qty = parseInt(document.getElementById('staff-stock-qty').value);
          if (isNaN(qty) || qty < 0) { Utils.toast('Enter a valid quantity', 'danger'); return; }
          let newQty = qty;
          if (type === 'add') newQty = inv.quantity + qty;
          else if (type === 'deduct') newQty = Math.max(0, inv.quantity - qty);
          DB.inventory.update(invId, { quantity: newQty, last_updated: DB.now() });
          Utils.toast('Stock updated', 'success');
          Utils.hideModal('staff-stock-modal');
          App.navigate('inventory');
        });
      }
    });
  }

  function initRawMaterials() {
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action="update-material"]');
      if (btn) showUpdateMaterialModal(parseInt(btn.dataset.id));
    });
  }

  // ── Public API ────────────────────────────────────────────
  return {
    renderDashboard, renderOrders, renderCustomOrders,
    renderProduction, renderInventory, renderRawMaterials,
    init
  };
})();
