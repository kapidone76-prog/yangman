/**
 * admin.js — Admin Module
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Admin = (() => {

  // ══════════════════════════════════════════════════════════
  // DASHBOARD
  // ══════════════════════════════════════════════════════════
  
  function renderDashboard() {
    const revenue = DB.analytics.totalRevenue();
    const orders = DB.analytics.totalOrders();
    const customers = DB.analytics.totalCustomers();
    const lowStock = DB.inventory.getLowStock().length;
    
    return `
      <div class="dashboard-grid">
        ${Components.statCard({ icon: 'fa-peso-sign', iconClass: 'gold', label: 'Total Revenue', value: revenue, prefix: '₱' })}
        ${Components.statCard({ icon: 'fa-shopping-bag', iconClass: 'info', label: 'Total Orders', value: orders })}
        ${Components.statCard({ icon: 'fa-users', iconClass: 'success', label: 'Total Customers', value: customers })}
        ${Components.statCard({ icon: 'fa-exclamation-triangle', iconClass: 'danger', label: 'Low Stock Items', value: lowStock })}
      </div>
      
      <div class="grid-2" style="margin-top:2rem;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-chart-line card-title-icon"></i>Revenue (Last 7 Days)</h3>
          </div>
          <div class="card-body">
            <canvas id="revenue-chart" style="height:300px;"></canvas>
          </div>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-chart-donut card-title-icon"></i>Order Status</h3>
          </div>
          <div class="card-body">
            <canvas id="status-chart" style="height:300px;"></canvas>
          </div>
        </div>
      </div>
      
      <div class="grid-2" style="margin-top:2rem;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-fire card-title-icon"></i>Top Products</h3>
          </div>
          <div class="card-body">
            ${renderTopProducts()}
          </div>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-clock card-title-icon"></i>Recent Orders</h3>
          </div>
          <div class="card-body">
            ${renderRecentOrders()}
          </div>
        </div>
      </div>
    `;
  }

  function renderTopProducts() {
    const topProducts = DB.analytics.topProducts(5);
    if (!topProducts.length) return '<p style="color:var(--gray);text-align:center;padding:2rem;">No data available</p>';
    
    return `
      <div style="display:flex;flex-direction:column;gap:1rem;">
        ${topProducts.map((item, i) => `
          <div style="display:flex;align-items:center;gap:1rem;">
            <div style="width:32px;height:32px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
              border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
              color:var(--gold);font-weight:700;font-size:0.875rem;flex-shrink:0;">${i + 1}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;color:var(--white);font-size:0.875rem;margin-bottom:2px;">${item.product?.name || 'Unknown'}</div>
              <div style="font-size:0.75rem;color:var(--gray);">${item.quantity} sold</div>
            </div>
            <div style="font-weight:700;color:var(--gold);font-size:0.875rem;">${Utils.formatCurrency((item.product?.price || 0) * item.quantity)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderRecentOrders() {
    const orders = DB.orders.getAll().slice(-5).reverse();
    if (!orders.length) return '<p style="color:var(--gray);text-align:center;padding:2rem;">No orders yet</p>';
    
    return `
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        ${orders.map(order => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem;
            background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;color:var(--white);font-size:0.875rem;margin-bottom:2px;">${order.order_number}</div>
              <div style="font-size:0.75rem;color:var(--gray);">${order.customer_name}</div>
            </div>
            <div style="text-align:right;">
              ${Utils.statusBadge(order.status)}
              <div style="font-size:0.75rem;color:var(--gray);margin-top:4px;">${Utils.formatCurrency(order.total)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }


  // ══════════════════════════════════════════════════════════
  // USER MANAGEMENT
  // ══════════════════════════════════════════════════════════
  
  function renderUsers() {
    const users = DB.users.getAll();
    
    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-users card-title-icon"></i>User Management</h3>
          <button class="btn btn-primary btn-sm" id="add-user-btn">
            <i class="fas fa-plus"></i> Add User
          </button>
        </div>
        <div class="card-body">
          <table class="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Branch</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${users.map(user => {
                const branch = user.branch_id ? DB.branches.findById(user.branch_id) : null;
                return `
                  <tr>
                    <td data-label="Name">
                      <div style="display:flex;align-items:center;gap:0.75rem;">
                        <div class="user-avatar" style="width:32px;height:32px;font-size:0.75rem;">${Utils.initials(user.name)}</div>
                        <span>${user.name}</span>
                      </div>
                    </td>
                    <td data-label="Email">${user.email}</td>
                    <td data-label="Role">${Utils.capitalize(user.role)}</td>
                    <td data-label="Branch">${branch?.name || '—'}</td>
                    <td data-label="Status">${Utils.statusBadge(user.status)}</td>
                    <td data-label="Created">${Utils.formatDate(user.created_at)}</td>
                    <td data-label="Actions">
                      <div class="td-actions">
                        <button class="action-btn edit" data-action="edit-user" data-id="${user.id}" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" data-action="delete-user" data-id="${user.id}" title="Delete">
                          <i class="fas fa-trash"></i>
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
    `;
  }

  function showUserModal(userId = null) {
    const user = userId ? DB.users.findById(userId) : null;
    const branches = DB.branches.getAll();
    const roles = ['admin', 'staff', 'cashier', 'client'];
    
    Utils.createModal({
      id: 'user-modal',
      title: user ? 'Edit User' : 'Add New User',
      icon: 'fa-user',
      size: 'modal-md',
      body: `
        <form id="user-form">
          <input type="hidden" id="user-id" value="${user?.id || ''}">
          
          <div class="form-group">
            <label class="form-label">Full Name <span class="required">*</span></label>
            <input type="text" class="form-control" id="user-name" value="${user?.name || ''}" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Email Address <span class="required">*</span></label>
            <input type="email" class="form-control" id="user-email" value="${user?.email || ''}" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-control" id="user-phone" value="${user?.phone || ''}">
          </div>
          
          <div class="form-group">
            <label class="form-label">Role <span class="required">*</span></label>
            <select class="form-control" id="user-role" required>
              ${roles.map(role => `<option value="${role}" ${user?.role === role ? 'selected' : ''}>${Utils.capitalize(role)}</option>`).join('')}
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">Branch</label>
            <select class="form-control" id="user-branch">
              <option value="">No Branch</option>
              ${branches.map(b => `<option value="${b.id}" ${user?.branch_id === b.id ? 'selected' : ''}>${b.name}</option>`).join('')}
            </select>
          </div>
          
          ${!user ? `
            <div class="form-group">
              <label class="form-label">Password <span class="required">*</span></label>
              <input type="password" class="form-control" id="user-password" required>
            </div>
          ` : ''}
          
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-control" id="user-status">
              <option value="active" ${user?.status === 'active' ? 'selected' : ''}>Active</option>
              <option value="inactive" ${user?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </form>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="user-modal">Cancel</button>
        <button class="btn btn-primary" id="save-user-btn">
          <i class="fas fa-save"></i> ${user ? 'Update' : 'Create'} User
        </button>
      `
    });
    
    document.getElementById('save-user-btn').addEventListener('click', () => saveUser(userId));
  }

  function saveUser(userId) {
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const phone = document.getElementById('user-phone').value.trim();
    const role = document.getElementById('user-role').value;
    const branchId = document.getElementById('user-branch').value;
    const status = document.getElementById('user-status').value;
    const password = userId ? null : document.getElementById('user-password').value;
    
    if (!name || !email || (!userId && !password)) {
      Utils.toast('Please fill in all required fields', 'danger');
      return;
    }
    
    const data = {
      name,
      email,
      phone,
      role,
      branch_id: branchId ? parseInt(branchId) : null,
      status
    };
    
    if (password) data.password = password;
    
    if (userId) {
      DB.users.update(userId, data);
      Utils.toast('User updated successfully', 'success');
    } else {
      DB.users.create(data);
      Utils.toast('User created successfully', 'success');
    }
    
    Utils.hideModal('user-modal');
    App.navigate('users');
  }


  // ══════════════════════════════════════════════════════════
  // BRANCH MANAGEMENT
  // ══════════════════════════════════════════════════════════
  
  function renderBranches() {
    const branches = DB.branches.getAll();
    
    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-store card-title-icon"></i>Branch Management</h3>
          <button class="btn btn-primary btn-sm" id="add-branch-btn">
            <i class="fas fa-plus"></i> Add Branch
          </button>
        </div>
        <div class="card-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem;">
            ${branches.map(branch => Components.branchCard(branch)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function showBranchModal(branchId = null) {
    const branch = branchId ? DB.branches.findById(branchId) : null;
    
    Utils.createModal({
      id: 'branch-modal',
      title: branch ? 'Edit Branch' : 'Add New Branch',
      icon: 'fa-store',
      body: `
        <form id="branch-form">
          <div class="form-group">
            <label class="form-label">Branch Name <span class="required">*</span></label>
            <input type="text" class="form-control" id="branch-name" value="${branch?.name || ''}" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Address <span class="required">*</span></label>
            <textarea class="form-control" id="branch-address" rows="2" required>${branch?.address || ''}</textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">Contact Number <span class="required">*</span></label>
            <input type="tel" class="form-control" id="branch-contact" value="${branch?.contact || ''}" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Manager Name</label>
            <input type="text" class="form-control" id="branch-manager" value="${branch?.manager || ''}">
          </div>
          
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-control" id="branch-status">
              <option value="active" ${branch?.status === 'active' ? 'selected' : ''}>Active</option>
              <option value="inactive" ${branch?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </form>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="branch-modal">Cancel</button>
        <button class="btn btn-primary" id="save-branch-btn">
          <i class="fas fa-save"></i> ${branch ? 'Update' : 'Create'} Branch
        </button>
      `
    });
    
    document.getElementById('save-branch-btn').addEventListener('click', () => saveBranch(branchId));
  }

  function saveBranch(branchId) {
    const name = document.getElementById('branch-name').value.trim();
    const address = document.getElementById('branch-address').value.trim();
    const contact = document.getElementById('branch-contact').value.trim();
    const manager = document.getElementById('branch-manager').value.trim();
    const status = document.getElementById('branch-status').value;
    
    if (!name || !address || !contact) {
      Utils.toast('Please fill in all required fields', 'danger');
      return;
    }
    
    const data = { name, address, contact, manager, status };
    
    if (branchId) {
      DB.branches.update(branchId, data);
      Utils.toast('Branch updated successfully', 'success');
    } else {
      DB.branches.create(data);
      Utils.toast('Branch created successfully', 'success');
    }
    
    Utils.hideModal('branch-modal');
    App.navigate('branches');
  }


  // ══════════════════════════════════════════════════════════
  // PRODUCT MANAGEMENT
  // ══════════════════════════════════════════════════════════
  
  function renderProducts() {
    const products = DB.products.getAll();
    const categories = DB.categories.getAll();
    const branches = DB.branches.getAll();

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-tshirt card-title-icon"></i>Product Management</h3>
          <div style="display:flex;gap:0.5rem;align-items:center;">
            <button class="btn btn-sm ${_productView === 'grid' ? 'btn-primary' : 'btn-secondary'}" id="view-grid-btn" title="Grid View">
              <i class="fas fa-th"></i>
            </button>
            <button class="btn btn-sm ${_productView === 'table' ? 'btn-primary' : 'btn-secondary'}" id="view-table-btn" title="Table View">
              <i class="fas fa-list"></i>
            </button>
            <button class="btn btn-primary btn-sm" id="add-product-btn">
              <i class="fas fa-plus"></i> Add Product
            </button>
          </div>
        </div>
        <div class="card-body">
          <div class="table-toolbar">
            <div class="table-search">
              <i class="fas fa-search table-search-icon"></i>
              <input type="text" placeholder="Search products..." id="product-search">
            </div>
            <div style="display:flex;gap:0.5rem;">
              <select class="form-control" id="product-category-filter" style="width:auto;">
                <option value="">All Categories</option>
                ${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
              </select>
              <button class="btn btn-sm btn-secondary" id="export-products-btn">
                <i class="fas fa-download"></i> Export
              </button>
            </div>
          </div>

          <!-- Products display area -->
          <div id="products-display">
            ${_productView === 'grid'
              ? renderProductGrid(products, categories, branches)
              : renderProductTable(products, categories, branches)
            }
          </div>
        </div>
      </div>
    `;
  }

  // Track current view mode
  let _productView = 'grid';

  // ── GRID VIEW ─────────────────────────────────────────────
  function renderProductGrid(products, categories, branches) {
    if (!products.length) return `
      <div style="text-align:center;padding:4rem;color:var(--gray);">
        <i class="fas fa-tshirt" style="font-size:3rem;display:block;margin-bottom:1rem;opacity:0.2;"></i>
        No products found
      </div>`;

    return `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1.25rem;padding-top:0.5rem;">
      ${products.map(product => {
        const category = categories.find(c => c.id === product.category_id);
        const allInv = DB.inventory.byProduct(product.id);
        const totalStock = allInv.reduce((s, i) => s + (i.quantity || 0), 0);
        const isLow = allInv.some(i => i.quantity <= (i.min_stock || 10));

        return `
          <div class="card hover-lift" style="margin:0;position:relative;" data-product-id="${product.id}">
            <!-- Product Image -->
            <div style="height:160px;background:var(--glass-bg);border-bottom:1px solid var(--glass-border);
              border-radius:var(--radius-lg) var(--radius-lg) 0 0;
              display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;">
              ${product.image
                ? `<img src="${product.image}" alt="${product.name}"
                    style="width:100%;height:100%;object-fit:cover;">`
                : `<i class="fas fa-tshirt" style="font-size:3.5rem;color:var(--gold);opacity:0.3;"></i>`
              }
              <!-- Status badge overlay -->
              <div style="position:absolute;top:8px;right:8px;">
                ${Utils.statusBadge(product.status)}
              </div>
              <!-- Quick upload overlay -->
              <label style="position:absolute;bottom:8px;right:8px;
                width:32px;height:32px;background:rgba(0,0,0,0.6);border:1px solid var(--glass-border);
                border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                cursor:pointer;color:var(--white);font-size:0.875rem;transition:all var(--transition-fast);"
                title="Upload image" onmouseover="this.style.background='var(--gold)';this.style.color='var(--black)'"
                onmouseout="this.style.background='rgba(0,0,0,0.6)';this.style.color='var(--white)'">
                <i class="fas fa-camera"></i>
                <input type="file" accept="image/*" class="product-img-upload" data-id="${product.id}"
                  style="display:none;">
              </label>
            </div>

            <div class="card-body" style="padding:1rem;">
              <div style="font-size:0.7rem;color:var(--gold);margin-bottom:4px;">${category?.name || ''}</div>
              <div style="font-weight:700;color:var(--white);margin-bottom:4px;font-size:0.9375rem;">${product.name}</div>
              <div style="font-size:0.75rem;color:var(--gray);margin-bottom:0.75rem;">${product.sku}</div>

              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
                <div style="font-weight:700;color:var(--gold);font-size:1.125rem;">${Utils.formatCurrency(product.price)}</div>
                <div style="font-size:0.8125rem;color:${isLow ? 'var(--danger)' : 'var(--gray)'};">
                  <i class="fas fa-boxes" style="margin-right:4px;"></i>
                  <span id="total-stock-${product.id}">${totalStock}</span> units
                  ${isLow ? `<span class="badge danger" style="font-size:0.6rem;margin-left:4px;">Low</span>` : ''}
                </div>
              </div>

              <!-- Per-branch stock controls -->
              <div style="display:flex;flex-direction:column;gap:0.375rem;margin-bottom:0.875rem;
                padding:0.625rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                ${branches.map(branch => {
                  const inv = DB.inventory.getStock(product.id, branch.id);
                  const qty = inv?.quantity ?? 0;
                  return `
                    <div style="display:flex;align-items:center;gap:0.5rem;" data-branch-stock="${product.id}-${branch.id}">
                      <span style="font-size:0.7rem;color:var(--gray);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                        title="${branch.name}">${branch.name.replace(' Branch','')}</span>
                      <button class="stock-adj-btn" data-product="${product.id}" data-branch="${branch.id}" data-action="minus"
                        style="width:20px;height:20px;background:rgba(231,76,60,0.15);border:1px solid rgba(231,76,60,0.3);
                        border-radius:3px;color:var(--danger);cursor:pointer;font-size:0.5rem;
                        display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                        <i class="fas fa-minus"></i>
                      </button>
                      <span class="branch-qty-display" id="bqty-${product.id}-${branch.id}"
                        style="min-width:24px;text-align:center;font-weight:700;font-size:0.8125rem;
                        color:${qty <= (inv?.min_stock || 10) ? 'var(--danger)' : 'var(--white)'};">${qty}</span>
                      <button class="stock-adj-btn" data-product="${product.id}" data-branch="${branch.id}" data-action="plus"
                        style="width:20px;height:20px;background:rgba(46,204,113,0.15);border:1px solid rgba(46,204,113,0.3);
                        border-radius:3px;color:var(--success);cursor:pointer;font-size:0.5rem;
                        display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                        <i class="fas fa-plus"></i>
                      </button>
                      <button class="stock-adj-btn" data-product="${product.id}" data-branch="${branch.id}" data-action="edit"
                        style="width:20px;height:20px;background:var(--glass-bg);border:1px solid var(--glass-border);
                        border-radius:3px;color:var(--gray);cursor:pointer;font-size:0.5rem;
                        display:flex;align-items:center;justify-content:center;flex-shrink:0;" title="Set exact">
                        <i class="fas fa-edit"></i>
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Actions -->
              <div style="display:flex;gap:0.5rem;">
                <button class="btn btn-secondary btn-sm" style="flex:1;" data-action="edit-product" data-id="${product.id}">
                  <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete" data-action="delete-product" data-id="${product.id}"
                  style="width:32px;height:32px;flex-shrink:0;" title="Delete">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>`;
  }

  // ── TABLE VIEW (compact) ──────────────────────────────────
  function renderProductTable(products, categories, branches) {
    if (!products.length) return `<div style="text-align:center;padding:3rem;color:var(--gray);">No products found</div>`;

    return `
      <div class="table-container">
        <table class="data-table" id="products-table">
          <thead>
            <tr>
              <th style="width:48px;">Img</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="products-tbody">
            ${renderProductRows(products, categories, branches)}
          </tbody>
        </table>
      </div>`;
  }

  function renderProductRows(products, categories, branches) {
    if (!branches) branches = DB.branches.getAll();
    if (!products.length) return `<tr><td colspan="7" style="text-align:center;padding:3rem;color:var(--gray);">No products found</td></tr>`;

    return products.map(product => {
      const category = categories.find(c => c.id === product.category_id);
      const allInv = DB.inventory.byProduct(product.id);
      const totalStock = allInv.reduce((s, i) => s + (i.quantity || 0), 0);
      const isLow = allInv.some(i => i.quantity <= (i.min_stock || 10));

      return `
        <tr data-product-id="${product.id}">
          <td>
            <div style="width:40px;height:40px;border-radius:var(--radius-md);overflow:hidden;
              background:var(--glass-bg);border:1px solid var(--glass-border);
              display:flex;align-items:center;justify-content:center;position:relative;">
              ${product.image
                ? `<img src="${product.image}" style="width:100%;height:100%;object-fit:cover;">`
                : `<i class="fas fa-tshirt" style="color:var(--gold);opacity:0.5;"></i>`
              }
              <label style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
                background:rgba(0,0,0,0.5);opacity:0;transition:opacity 0.2s;cursor:pointer;border-radius:var(--radius-md);"
                onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0'">
                <i class="fas fa-camera" style="color:var(--white);font-size:0.75rem;"></i>
                <input type="file" accept="image/*" class="product-img-upload" data-id="${product.id}" style="display:none;">
              </label>
            </div>
          </td>
          <td data-label="Product">
            <div style="font-weight:600;color:var(--white);font-size:0.875rem;">${product.name}</div>
            <code style="color:var(--gold);font-size:0.75rem;">${product.sku}</code>
          </td>
          <td data-label="Category" style="font-size:0.875rem;">${category?.name || '—'}</td>
          <td data-label="Price"><strong style="color:var(--gold);">${Utils.formatCurrency(product.price)}</strong></td>
          <td data-label="Stock">
            <div style="display:flex;flex-direction:column;gap:0.375rem;">
              <div style="font-weight:700;color:${isLow ? 'var(--danger)' : 'var(--white)'};" id="total-stock-${product.id}">
                ${totalStock} <span style="font-size:0.7rem;font-weight:400;color:var(--gray);">total</span>
                ${isLow ? `<span class="badge danger" style="font-size:0.6rem;">Low</span>` : ''}
              </div>
              ${branches.map(branch => {
                const inv = DB.inventory.getStock(product.id, branch.id);
                const qty = inv?.quantity ?? 0;
                return `
                  <div style="display:flex;align-items:center;gap:0.375rem;" data-branch-stock="${product.id}-${branch.id}">
                    <span style="font-size:0.65rem;color:var(--gray);min-width:55px;">${branch.name.replace(' Branch','')}</span>
                    <button class="stock-adj-btn" data-product="${product.id}" data-branch="${branch.id}" data-action="minus"
                      style="width:18px;height:18px;background:rgba(231,76,60,0.15);border:1px solid rgba(231,76,60,0.3);
                      border-radius:3px;color:var(--danger);cursor:pointer;font-size:0.5rem;
                      display:flex;align-items:center;justify-content:center;">
                      <i class="fas fa-minus"></i>
                    </button>
                    <span class="branch-qty-display" id="bqty-${product.id}-${branch.id}"
                      style="min-width:22px;text-align:center;font-weight:700;font-size:0.8125rem;
                      color:${qty <= (inv?.min_stock || 10) ? 'var(--danger)' : 'var(--white)'};">${qty}</span>
                    <button class="stock-adj-btn" data-product="${product.id}" data-branch="${branch.id}" data-action="plus"
                      style="width:18px;height:18px;background:rgba(46,204,113,0.15);border:1px solid rgba(46,204,113,0.3);
                      border-radius:3px;color:var(--success);cursor:pointer;font-size:0.5rem;
                      display:flex;align-items:center;justify-content:center;">
                      <i class="fas fa-plus"></i>
                    </button>
                    <button class="stock-adj-btn" data-product="${product.id}" data-branch="${branch.id}" data-action="edit"
                      style="width:18px;height:18px;background:var(--glass-bg);border:1px solid var(--glass-border);
                      border-radius:3px;color:var(--gray);cursor:pointer;font-size:0.5rem;
                      display:flex;align-items:center;justify-content:center;" title="Set exact">
                      <i class="fas fa-edit"></i>
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </td>
          <td data-label="Status">${Utils.statusBadge(product.status)}</td>
          <td data-label="Actions">
            <div class="td-actions">
              <button class="action-btn edit" data-action="edit-product" data-id="${product.id}" title="Edit">
                <i class="fas fa-edit"></i>
              </button>
              <button class="action-btn delete" data-action="delete-product" data-id="${product.id}" title="Delete">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function showProductModal(productId = null) {
    const product = productId ? DB.products.findById(productId) : null;
    const categories = DB.categories.getAll();
    const allSizes = ['XS','S','M','L','XL','XXL','XXXL','One Size'];
    const allColors = ['White','Black','Gray','Navy','Red','Blue','Green','Yellow','Maroon','Beige','Natural','Full Color','Any'];

    Utils.createModal({
      id: 'product-modal',
      title: product ? 'Edit Product' : 'Add New Product',
      icon: 'fa-tshirt',
      size: 'modal-lg',
      body: `
        <form id="product-form">
          <div style="display:grid;grid-template-columns:180px 1fr;gap:1.5rem;margin-bottom:1.5rem;">
            <!-- Image Upload -->
            <div>
              <label class="form-label">Product Image</label>
              <div id="product-img-preview" style="width:100%;height:180px;background:var(--glass-bg);
                border:2px dashed var(--glass-border);border-radius:var(--radius-lg);
                display:flex;flex-direction:column;align-items:center;justify-content:center;
                cursor:pointer;overflow:hidden;position:relative;transition:border-color var(--transition-fast);"
                onmouseover="this.style.borderColor='var(--gold)'" onmouseout="this.style.borderColor='var(--glass-border)'">
                ${product?.image
                  ? `<img id="img-preview-el" src="${product.image}" style="width:100%;height:100%;object-fit:cover;">`
                  : `<div id="img-placeholder" style="text-align:center;padding:1rem;">
                      <i class="fas fa-cloud-upload-alt" style="font-size:2rem;color:var(--gold);opacity:0.5;display:block;margin-bottom:0.5rem;"></i>
                      <div style="font-size:0.75rem;color:var(--gray);">Click to upload</div>
                      <div style="font-size:0.7rem;color:var(--gray-2);margin-top:4px;">JPG, PNG, WEBP</div>
                    </div>`
                }
                <input type="file" id="product-image-file" accept="image/*"
                  style="position:absolute;inset:0;opacity:0;cursor:pointer;">
              </div>
              ${product?.image ? `
                <button type="button" id="remove-product-img" class="btn btn-sm btn-secondary btn-block"
                  style="margin-top:0.5rem;font-size:0.75rem;">
                  <i class="fas fa-trash"></i> Remove Image
                </button>
              ` : ''}
            </div>

            <!-- Basic Info -->
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              <div class="form-group" style="margin:0;">
                <label class="form-label">Product Name <span class="required">*</span></label>
                <input type="text" class="form-control" id="product-name" value="${product?.name || ''}" required>
              </div>
              <div class="form-group" style="margin:0;">
                <label class="form-label">SKU <span class="required">*</span></label>
                <input type="text" class="form-control" id="product-sku" value="${product?.sku || ''}" required>
              </div>
              <div class="grid-2" style="gap:0.75rem;">
                <div class="form-group" style="margin:0;">
                  <label class="form-label">Category <span class="required">*</span></label>
                  <select class="form-control" id="product-category" required>
                    ${categories.map(c => `<option value="${c.id}" ${product?.category_id === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group" style="margin:0;">
                  <label class="form-label">Status</label>
                  <select class="form-control" id="product-status">
                    <option value="active" ${product?.status === 'active' ? 'selected' : ''}>Active</option>
                    <option value="inactive" ${product?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-control" id="product-description" rows="2">${product?.description || ''}</textarea>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Selling Price (₱) <span class="required">*</span></label>
              <input type="number" class="form-control" id="product-price" value="${product?.price || ''}" min="0" step="0.01" required>
            </div>
            <div class="form-group">
              <label class="form-label">Cost Price (₱)</label>
              <input type="number" class="form-control" id="product-cost" value="${product?.cost || ''}" min="0" step="0.01">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Available Sizes</label>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              ${allSizes.map(size => `
                <label style="display:flex;align-items:center;gap:0.375rem;cursor:pointer;
                  padding:0.375rem 0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);
                  border-radius:var(--radius-full);font-size:0.8125rem;color:var(--white-3);">
                  <input type="checkbox" name="product-sizes" value="${size}"
                    ${(product?.sizes || []).includes(size) ? 'checked' : ''}
                    style="accent-color:var(--gold);">
                  ${size}
                </label>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Available Colors</label>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              ${allColors.map(color => `
                <label style="display:flex;align-items:center;gap:0.375rem;cursor:pointer;
                  padding:0.375rem 0.75rem;background:var(--glass-bg);border:1px solid var(--glass-border);
                  border-radius:var(--radius-full);font-size:0.8125rem;color:var(--white-3);">
                  <input type="checkbox" name="product-colors" value="${color}"
                    ${(product?.colors || []).includes(color) ? 'checked' : ''}
                    style="accent-color:var(--gold);">
                  ${color}
                </label>
              `).join('')}
            </div>
          </div>
        </form>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="product-modal">Cancel</button>
        <button class="btn btn-primary" id="save-product-btn">
          <i class="fas fa-save"></i> ${product ? 'Update' : 'Create'} Product
        </button>
      `
    });

    // Image preview on file select
    let _imageDataUrl = product?.image || null;

    document.getElementById('product-image-file')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { Utils.toast('Image must be under 5MB', 'danger'); return; }

      const reader = new FileReader();
      reader.onload = (ev) => {
        _imageDataUrl = ev.target.result;
        const preview = document.getElementById('product-img-preview');
        if (preview) {
          preview.innerHTML = `
            <img id="img-preview-el" src="${_imageDataUrl}"
              style="width:100%;height:100%;object-fit:cover;pointer-events:none;">
            <input type="file" id="product-image-file" accept="image/*"
              style="position:absolute;inset:0;opacity:0;cursor:pointer;">
          `;
          // Re-attach listener
          document.getElementById('product-image-file')?.addEventListener('change', arguments.callee);
        }
      };
      reader.readAsDataURL(file);
    });

    // Remove image
    document.getElementById('remove-product-img')?.addEventListener('click', () => {
      _imageDataUrl = null;
      const preview = document.getElementById('product-img-preview');
      if (preview) {
        preview.innerHTML = `
          <div id="img-placeholder" style="text-align:center;padding:1rem;">
            <i class="fas fa-cloud-upload-alt" style="font-size:2rem;color:var(--gold);opacity:0.5;display:block;margin-bottom:0.5rem;"></i>
            <div style="font-size:0.75rem;color:var(--gray);">Click to upload</div>
            <div style="font-size:0.7rem;color:var(--gray-2);margin-top:4px;">JPG, PNG, WEBP</div>
          </div>
          <input type="file" id="product-image-file" accept="image/*"
            style="position:absolute;inset:0;opacity:0;cursor:pointer;">
        `;
      }
    });

    document.getElementById('save-product-btn').addEventListener('click', () => saveProduct(productId, _imageDataUrl));
  }

  function saveProduct(productId, imageDataUrl = null) {
    const name = document.getElementById('product-name').value.trim();
    const sku = document.getElementById('product-sku').value.trim();
    const description = document.getElementById('product-description').value.trim();
    const categoryId = parseInt(document.getElementById('product-category').value);
    const price = parseFloat(document.getElementById('product-price').value);
    const cost = parseFloat(document.getElementById('product-cost').value) || 0;
    const status = document.getElementById('product-status').value;
    const sizes = [...document.querySelectorAll('input[name="product-sizes"]:checked')].map(cb => cb.value);
    const colors = [...document.querySelectorAll('input[name="product-colors"]:checked')].map(cb => cb.value);

    if (!name || !sku || !price) {
      Utils.toast('Please fill in all required fields', 'danger');
      return;
    }

    const data = { name, sku, description, category_id: categoryId, price, cost, status, sizes, colors };

    // Only update image if a new one was provided; keep existing if null was passed
    if (imageDataUrl !== undefined) {
      data.image = imageDataUrl;
    }

    if (productId) {
      DB.products.update(productId, data);
      Utils.toast('Product updated successfully', 'success');
    } else {
      DB.products.create(data);
      Utils.toast('Product created successfully', 'success');
    }
    
    Utils.hideModal('product-modal');
    App.navigate('products');
  }


  // ══════════════════════════════════════════════════════════
  // CATEGORIES
  // ══════════════════════════════════════════════════════════
  
  function renderCategories() {
    const categories = DB.categories.getAll();
    
    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-tags card-title-icon"></i>Product Categories</h3>
          <button class="btn btn-primary btn-sm" id="add-category-btn">
            <i class="fas fa-plus"></i> Add Category
          </button>
        </div>
        <div class="card-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;">
            ${categories.map(cat => {
              const productCount = DB.products.byCategory(cat.id).length;
              return `
                <div class="card hover-lift" style="margin:0;">
                  <div class="card-body">
                    <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1rem;">
                      <div style="width:48px;height:48px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
                        border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:1.25rem;">
                        <i class="fas fa-tags"></i>
                      </div>
                      ${Utils.statusBadge(cat.status)}
                    </div>
                    <h4 style="color:var(--white);margin-bottom:0.5rem;">${cat.name}</h4>
                    <p style="color:var(--gray);font-size:0.875rem;margin-bottom:1rem;">${cat.description || 'No description'}</p>
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                      <span style="font-size:0.8125rem;color:var(--gray);">${productCount} product${productCount !== 1 ? 's' : ''}</span>
                      <div class="td-actions">
                        <button class="action-btn edit" data-action="edit-category" data-id="${cat.id}" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" data-action="delete-category" data-id="${cat.id}" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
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

  function showCategoryModal(categoryId = null) {
    const category = categoryId ? DB.categories.findById(categoryId) : null;
    
    Utils.createModal({
      id: 'category-modal',
      title: category ? 'Edit Category' : 'Add New Category',
      icon: 'fa-tags',
      body: `
        <form id="category-form">
          <div class="form-group">
            <label class="form-label">Category Name <span class="required">*</span></label>
            <input type="text" class="form-control" id="category-name" value="${category?.name || ''}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-control" id="category-description" rows="3">${category?.description || ''}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-control" id="category-status">
              <option value="active" ${category?.status === 'active' ? 'selected' : ''}>Active</option>
              <option value="inactive" ${category?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
            </select>
          </div>
        </form>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="category-modal">Cancel</button>
        <button class="btn btn-primary" id="save-category-btn">
          <i class="fas fa-save"></i> ${category ? 'Update' : 'Create'} Category
        </button>
      `
    });
    
    document.getElementById('save-category-btn').addEventListener('click', () => {
      const name = document.getElementById('category-name').value.trim();
      const description = document.getElementById('category-description').value.trim();
      const status = document.getElementById('category-status').value;
      
      if (!name) { Utils.toast('Category name is required', 'danger'); return; }
      
      if (categoryId) {
        DB.categories.update(categoryId, { name, description, status });
        Utils.toast('Category updated', 'success');
      } else {
        DB.categories.create({ name, description, status });
        Utils.toast('Category created', 'success');
      }
      
      Utils.hideModal('category-modal');
      App.navigate('categories');
    });
  }


  // ══════════════════════════════════════════════════════════
  // INVENTORY MANAGEMENT
  // ══════════════════════════════════════════════════════════
  
  function renderInventory() {
    const inventory = DB.inventory.getAll();
    const products = DB.products.getAll();
    const branches = DB.branches.getAll();
    const lowStock = DB.inventory.getLowStock();

    return `
      ${lowStock.length ? `
        <div style="display:flex;align-items:center;gap:1rem;padding:1rem 1.5rem;
          background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.3);
          border-radius:var(--radius-lg);margin-bottom:1.5rem;">
          <i class="fas fa-exclamation-triangle" style="color:var(--danger);font-size:1.25rem;"></i>
          <div style="flex:1;">
            <strong style="color:var(--danger);">Low Stock Alert!</strong>
            <span style="color:var(--white-3);margin-left:0.5rem;">
              ${lowStock.length} item${lowStock.length !== 1 ? 's' : ''} running low on stock.
            </span>
          </div>
        </div>
      ` : ''}

      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-boxes card-title-icon"></i>Inventory Management</h3>
          <div style="display:flex;gap:0.5rem;align-items:center;">
            <div class="table-search" style="width:200px;">
              <i class="fas fa-search table-search-icon"></i>
              <input type="text" placeholder="Search product..." id="inv-search">
            </div>
            <select class="form-control" id="inv-branch-filter" style="width:auto;">
              <option value="">All Branches</option>
              ${branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('')}
            </select>
            <button class="btn btn-sm btn-secondary" id="export-inventory-btn">
              <i class="fas fa-download"></i> Export
            </button>
          </div>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table" id="inventory-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Branch</th>
                  <th>Stock</th>
                  <th>Min Stock</th>
                  <th>Max Stock</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="inventory-tbody">
                ${renderInventoryRows(inventory, products, branches)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderInventoryRows(inventory, products, branches) {
    if (!inventory.length) return `<tr><td colspan="8" style="text-align:center;padding:3rem;color:var(--gray);">
      <i class="fas fa-inbox" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3;"></i>No inventory records</td></tr>`;

    return inventory.map(inv => {
      const product = products.find(p => p.id === inv.product_id);
      const branch = branches.find(b => b.id === inv.branch_id);
      const pct = Math.min(Math.round((inv.quantity / (inv.max_stock || 100)) * 100), 100);
      const isLow = inv.quantity <= inv.min_stock;

      return `
        <tr data-inv-id="${inv.id}">
          <td data-label="Product">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <div style="width:36px;height:36px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
                border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                color:var(--gold);font-size:0.875rem;flex-shrink:0;">
                <i class="fas fa-tshirt"></i>
              </div>
              <span style="font-weight:600;color:var(--white);">${product?.name || '—'}</span>
            </div>
          </td>
          <td data-label="Branch">${branch?.name || '—'}</td>
          <td data-label="Stock">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <span style="font-weight:700;font-size:1.125rem;color:${isLow ? 'var(--danger)' : 'var(--white)'};"
                id="qty-display-${inv.id}">${inv.quantity}</span>
              <div style="width:70px;">
                <div style="height:6px;background:var(--black-4);border-radius:var(--radius-full);overflow:hidden;">
                  <div style="height:100%;width:${pct}%;background:${isLow ? 'var(--danger)' : 'linear-gradient(90deg,var(--gold-dark),var(--gold))'};
                    border-radius:var(--radius-full);transition:width 0.3s ease;"></div>
                </div>
              </div>
            </div>
          </td>
          <td data-label="Min Stock">
            <span style="color:var(--gray);">${inv.min_stock}</span>
          </td>
          <td data-label="Max Stock">
            <span style="color:var(--gray);">${inv.max_stock}</span>
          </td>
          <td data-label="Status">
            ${isLow
              ? `<span class="badge danger"><i class="fas fa-exclamation-triangle"></i> Low Stock</span>`
              : `<span class="badge success"><i class="fas fa-check"></i> In Stock</span>`
            }
          </td>
          <td data-label="Last Updated" style="font-size:0.8125rem;color:var(--gray);">
            ${Utils.timeAgo(inv.last_updated)}
          </td>
          <td data-label="Actions">
            <div class="td-actions">
              <button class="action-btn edit" data-action="edit-stock" data-id="${inv.id}"
                title="Edit Stock" style="display:flex;align-items:center;gap:4px;padding:0.375rem 0.75rem;width:auto;">
                <i class="fas fa-edit"></i>
                <span style="font-size:0.75rem;">Edit</span>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function showUpdateStockModal(invId) {
    const inv = DB.inventory.getAll().find(i => i.id === invId);
    if (!inv) return;
    const product = DB.products.findById(inv.product_id);
    const branch = DB.branches.findById(inv.branch_id);

    Utils.createModal({
      id: 'stock-modal',
      title: 'Edit Stock',
      icon: 'fa-boxes',
      size: 'modal-md',
      body: `
        <!-- Product Info -->
        <div style="display:flex;align-items:center;gap:1rem;padding:1rem;
          background:var(--gold-muted);border:1px solid var(--glass-border-gold);
          border-radius:var(--radius-md);margin-bottom:1.5rem;">
          <div style="width:48px;height:48px;background:var(--black-2);border:1px solid var(--glass-border-gold);
            border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
            color:var(--gold);font-size:1.25rem;flex-shrink:0;">
            <i class="fas fa-tshirt"></i>
          </div>
          <div style="flex:1;">
            <div style="font-weight:700;color:var(--white);font-size:1rem;">${product?.name || 'Unknown'}</div>
            <div style="font-size:0.8125rem;color:var(--gray);">${branch?.name || 'Unknown Branch'}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:2px;">Current Stock</div>
            <div style="font-size:1.75rem;font-weight:700;color:var(--gold);" id="current-qty-display">${inv.quantity}</div>
          </div>
        </div>

        <!-- Adjustment Type -->
        <div class="form-group">
          <label class="form-label">Adjustment Type</label>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;" id="adj-type-selector">
            <button type="button" class="btn btn-primary adj-type-btn" data-type="set"
              style="flex-direction:column;gap:4px;padding:0.875rem 0.5rem;font-size:0.8125rem;">
              <i class="fas fa-equals"></i> Set Exact
            </button>
            <button type="button" class="btn btn-secondary adj-type-btn" data-type="add"
              style="flex-direction:column;gap:4px;padding:0.875rem 0.5rem;font-size:0.8125rem;">
              <i class="fas fa-plus"></i> Add Stock
            </button>
            <button type="button" class="btn btn-secondary adj-type-btn" data-type="deduct"
              style="flex-direction:column;gap:4px;padding:0.875rem 0.5rem;font-size:0.8125rem;">
              <i class="fas fa-minus"></i> Deduct
            </button>
          </div>
        </div>

        <!-- Quantity Input -->
        <div class="form-group">
          <label class="form-label">Quantity <span class="required">*</span></label>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <button type="button" id="qty-minus-btn"
              style="width:44px;height:44px;background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-md);color:var(--white);cursor:pointer;font-size:1rem;flex-shrink:0;">
              <i class="fas fa-minus"></i>
            </button>
            <input type="number" class="form-control" id="stock-qty" min="0" value="${inv.quantity}"
              style="text-align:center;font-size:1.25rem;font-weight:700;">
            <button type="button" id="qty-plus-btn"
              style="width:44px;height:44px;background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-md);color:var(--white);cursor:pointer;font-size:1rem;flex-shrink:0;">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>

        <!-- Live Preview -->
        <div id="stock-preview" style="padding:0.875rem 1rem;background:var(--glass-bg);
          border:1px solid var(--glass-border);border-radius:var(--radius-md);margin-bottom:1rem;
          display:flex;justify-content:space-between;align-items:center;">
          <span style="color:var(--gray);font-size:0.875rem;">New Stock Will Be:</span>
          <span id="new-qty-preview" style="font-size:1.5rem;font-weight:700;color:var(--gold);">${inv.quantity}</span>
        </div>

        <!-- Min / Max -->
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Min Stock (Alert Threshold)</label>
            <input type="number" class="form-control" id="stock-min" min="0" value="${inv.min_stock}">
          </div>
          <div class="form-group">
            <label class="form-label">Max Stock (Capacity)</label>
            <input type="number" class="form-control" id="stock-max" min="0" value="${inv.max_stock}">
          </div>
        </div>

        <!-- Reason -->
        <div class="form-group">
          <label class="form-label">Reason / Notes</label>
          <input type="text" class="form-control" id="stock-reason"
            placeholder="e.g. Restocked from supplier, Damaged goods removed...">
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="stock-modal">Cancel</button>
        <button class="btn btn-primary btn-lg" id="save-stock-btn">
          <i class="fas fa-save"></i> Save Changes
        </button>
      `
    });

    // State
    let adjType = 'set';

    // Adjustment type buttons
    document.querySelectorAll('.adj-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        adjType = btn.dataset.type;
        document.querySelectorAll('.adj-type-btn').forEach(b => {
          b.className = `btn ${b.dataset.type === adjType ? 'btn-primary' : 'btn-secondary'} adj-type-btn`;
          b.style.cssText = 'flex-direction:column;gap:4px;padding:0.875rem 0.5rem;font-size:0.8125rem;';
        });
        updatePreview();
      });
    });

    // +/- buttons
    document.getElementById('qty-minus-btn')?.addEventListener('click', () => {
      const input = document.getElementById('stock-qty');
      input.value = Math.max(0, parseInt(input.value || 0) - 1);
      updatePreview();
    });
    document.getElementById('qty-plus-btn')?.addEventListener('click', () => {
      const input = document.getElementById('stock-qty');
      input.value = parseInt(input.value || 0) + 1;
      updatePreview();
    });
    document.getElementById('stock-qty')?.addEventListener('input', updatePreview);

    function updatePreview() {
      const qty = parseInt(document.getElementById('stock-qty').value) || 0;
      let newQty = qty;
      if (adjType === 'add') newQty = inv.quantity + qty;
      else if (adjType === 'deduct') newQty = Math.max(0, inv.quantity - qty);

      const preview = document.getElementById('new-qty-preview');
      if (preview) {
        preview.textContent = newQty;
        const minStock = parseInt(document.getElementById('stock-min')?.value) || inv.min_stock;
        preview.style.color = newQty <= minStock ? 'var(--danger)' : 'var(--gold)';
      }
    }

    // Save
    document.getElementById('save-stock-btn')?.addEventListener('click', () => {
      const qty = parseInt(document.getElementById('stock-qty').value);
      const minStock = parseInt(document.getElementById('stock-min').value) || inv.min_stock;
      const maxStock = parseInt(document.getElementById('stock-max').value) || inv.max_stock;
      const reason = document.getElementById('stock-reason').value.trim();

      if (isNaN(qty) || qty < 0) { Utils.toast('Enter a valid quantity', 'danger'); return; }

      let newQty = qty;
      if (adjType === 'add') newQty = inv.quantity + qty;
      else if (adjType === 'deduct') newQty = Math.max(0, inv.quantity - qty);

      DB.inventory.update(invId, {
        quantity: newQty,
        min_stock: minStock,
        max_stock: maxStock,
        last_updated: DB.now()
      });

      DB.auditLogs.log(
        Auth.currentUser().id, Auth.currentUser().name,
        'UPDATE', 'Inventory',
        `Updated stock for ${product?.name} @ ${branch?.name}: ${inv.quantity} → ${newQty}${reason ? ' (' + reason + ')' : ''}`
      );

      Utils.toast(`Stock updated: ${product?.name} → ${newQty} units`, 'success');
      Utils.hideModal('stock-modal');

      // Refresh the row inline — no page reload
      _refreshInventoryRow(invId);
    });
  }

  // Refresh a single inventory row without full re-render
  function _refreshInventoryRow(invId) {
    const inv = DB.inventory.getAll().find(i => i.id === invId);
    if (!inv) return;
    const product = DB.products.findById(inv.product_id);
    const branch = DB.branches.findById(inv.branch_id);
    const row = document.querySelector(`tr[data-inv-id="${invId}"]`);
    if (!row) return;

    const pct = Math.min(Math.round((inv.quantity / (inv.max_stock || 100)) * 100), 100);
    const isLow = inv.quantity <= inv.min_stock;

    // Update qty display
    const qtyDisplay = row.querySelector(`#qty-display-${invId}`);
    if (qtyDisplay) {
      qtyDisplay.textContent = inv.quantity;
      qtyDisplay.style.color = isLow ? 'var(--danger)' : 'var(--white)';
    }

    // Update progress bar
    const bar = row.querySelector('.progress-bar, [style*="width:"]');
    // Update status badge
    const statusCell = row.querySelector('[data-label="Status"]');
    if (statusCell) {
      statusCell.innerHTML = isLow
        ? `<span class="badge danger"><i class="fas fa-exclamation-triangle"></i> Low Stock</span>`
        : `<span class="badge success"><i class="fas fa-check"></i> In Stock</span>`;
    }

    // Update last updated
    const updatedCell = row.querySelector('[data-label="Last Updated"]');
    if (updatedCell) updatedCell.textContent = Utils.timeAgo(inv.last_updated);

    // Flash the row to indicate update
    row.style.transition = 'background 0.3s ease';
    row.style.background = 'rgba(201,168,76,0.1)';
    setTimeout(() => { row.style.background = ''; }, 1000);
  }


  // ══════════════════════════════════════════════════════════
  // ORDERS MANAGEMENT
  // ══════════════════════════════════════════════════════════
  
  function renderOrders() {
    const orders = DB.orders.getAll().reverse();

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-shopping-bag card-title-icon"></i>Orders Management</h3>
          <div style="display:flex;gap:0.5rem;">
            <button class="btn btn-sm btn-secondary" id="export-orders-btn">
              <i class="fas fa-download"></i> Export
            </button>
          </div>
        </div>
        <div class="card-body">
          <div class="table-toolbar">
            <div class="table-search">
              <i class="fas fa-search table-search-icon"></i>
              <input type="text" placeholder="Search by order # or customer..." id="order-search">
            </div>
            <select class="form-control" id="order-status-filter" style="width:auto;">
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="printing">Printing</option>
              <option value="ready">Ready</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div class="table-container">
            <table class="data-table" id="orders-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Branch</th>
                  <th>Type</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="orders-tbody">
                ${renderOrderRows(orders)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderOrderRows(orders) {
    const branches = DB.branches.getAll();
    if (!orders.length) return `<tr><td colspan="9" style="text-align:center;padding:3rem;color:var(--gray);">
      <i class="fas fa-inbox" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3;"></i>No orders found</td></tr>`;

    const statuses = ['pending','processing','printing','ready','completed','cancelled'];

    return orders.map(order => {
      const branch = branches.find(b => b.id === order.branch_id);
      const orderTypeIcon = order.order_type === 'delivery' ? 'fa-motorcycle' : order.order_type === 'walkin' ? 'fa-walking' : 'fa-store';
      const orderTypeLabel = order.order_type === 'delivery' ? 'Delivery' : order.order_type === 'walkin' ? 'Walk In' : 'Pick Up';

      return `
        <tr data-order-id="${order.id}">
          <td data-label="Order #">
            <strong style="color:var(--gold);">${order.order_number}</strong>
          </td>
          <td data-label="Customer">${order.customer_name}</td>
          <td data-label="Branch">${branch?.name || '—'}</td>
          <td data-label="Type">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span class="badge ${order.type === 'custom' ? 'warning' : 'info'}" style="font-size:0.7rem;">
                <i class="fas ${order.type === 'custom' ? 'fa-paint-brush' : 'fa-shopping-bag'}"></i>
                ${Utils.capitalize(order.type || 'regular')}
              </span>
              ${order.order_type ? `
                <span class="badge" style="font-size:0.65rem;">
                  <i class="fas ${orderTypeIcon}"></i> ${orderTypeLabel}
                </span>
              ` : ''}
            </div>
          </td>
          <td data-label="Total"><strong>${Utils.formatCurrency(order.total)}</strong></td>
          <td data-label="Payment">${Utils.paymentBadge(order.payment_method)}</td>
          <td data-label="Status">
            <!-- Inline status dropdown -->
            <select class="form-control inline-status-select" data-order-id="${order.id}"
              style="padding:0.25rem 0.5rem;font-size:0.8125rem;width:auto;min-width:120px;
              background:var(--glass-bg);border:1px solid var(--glass-border);color:var(--white);
              border-radius:var(--radius-sm);cursor:pointer;">
              ${statuses.map(s => `
                <option value="${s}" ${order.status === s ? 'selected' : ''}
                  style="background:var(--black-2);">${Utils.capitalize(s)}</option>
              `).join('')}
            </select>
          </td>
          <td data-label="Date">${Utils.formatDate(order.created_at)}</td>
          <td data-label="Actions">
            <div class="td-actions">
              <button class="action-btn view" data-action="view-order" data-id="${order.id}" title="View Details">
                <i class="fas fa-eye"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function showOrderModal(orderId) {
    const order = DB.orders.findById(orderId);
    if (!order) return;
    const items = DB.orders.getItems(orderId);
    const branch = DB.branches.findById(order.branch_id);
    const statuses = ['pending','processing','printing','ready','completed','cancelled'];
    const orderTypeIcon = order.order_type === 'delivery' ? 'fa-motorcycle' : order.order_type === 'walkin' ? 'fa-walking' : 'fa-store';
    const orderTypeLabel = order.order_type === 'delivery' ? 'Delivery' : order.order_type === 'walkin' ? 'Walk In' : 'Pick Up';

    Utils.createModal({
      id: 'order-view-modal',
      title: `Order ${order.order_number}`,
      icon: 'fa-shopping-bag',
      size: 'modal-lg',
      body: `
        <!-- Info Grid -->
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1rem;margin-bottom:1.5rem;">
          <div style="padding:0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">Customer</div>
            <div style="font-weight:600;color:var(--white);font-size:0.9375rem;">${order.customer_name}</div>
          </div>
          <div style="padding:0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">Branch</div>
            <div style="font-weight:600;color:var(--white);font-size:0.9375rem;">${branch?.name || '—'}</div>
          </div>
          <div style="padding:0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">Payment</div>
            <div>${Utils.paymentBadge(order.payment_method)}</div>
          </div>
          <div style="padding:0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">Order Type</div>
            <div style="font-size:0.875rem;color:var(--white);">
              <i class="fas ${orderTypeIcon}" style="color:var(--gold);margin-right:4px;"></i>${orderTypeLabel}
            </div>
          </div>
          <div style="padding:0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">Date</div>
            <div style="font-size:0.875rem;color:var(--white);">${Utils.formatDateTime(order.created_at)}</div>
          </div>
          <div style="padding:0.875rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="font-size:0.7rem;color:var(--gray);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">Total</div>
            <div style="font-weight:700;color:var(--gold);font-size:1.125rem;">${Utils.formatCurrency(order.total)}</div>
          </div>
        </div>

        ${order.delivery_address ? `
          <div style="display:flex;align-items:flex-start;gap:0.75rem;padding:0.875rem 1rem;
            background:rgba(52,152,219,0.08);border:1px solid rgba(52,152,219,0.25);
            border-radius:var(--radius-md);margin-bottom:1.5rem;">
            <i class="fas fa-map-marker-alt" style="color:var(--info);margin-top:2px;flex-shrink:0;"></i>
            <div>
              <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Delivery Address</div>
              <div style="color:var(--white-3);">${order.delivery_address}</div>
            </div>
          </div>
        ` : ''}

        <!-- Status Timeline -->
        ${Components.orderTimeline(order.status)}

        <!-- Inline Status Update -->
        <div style="padding:1rem;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
          border-radius:var(--radius-md);margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
          <div style="flex:1;min-width:200px;">
            <div style="font-size:0.75rem;color:var(--gold);font-weight:600;margin-bottom:6px;">
              <i class="fas fa-edit"></i> Update Status
            </div>
            <select class="form-control" id="modal-order-status" style="background:var(--black-2);">
              ${statuses.map(s => `
                <option value="${s}" ${order.status === s ? 'selected' : ''}>${Utils.capitalize(s)}</option>
              `).join('')}
            </select>
          </div>
          <div style="flex:2;min-width:200px;">
            <div style="font-size:0.75rem;color:var(--gold);font-weight:600;margin-bottom:6px;">
              <i class="fas fa-sticky-note"></i> Notes
            </div>
            <input type="text" class="form-control" id="modal-order-notes"
              value="${order.notes || ''}" placeholder="Optional notes..."
              style="background:var(--black-2);">
          </div>
          <button class="btn btn-primary" id="modal-save-status-btn" data-id="${orderId}"
            style="align-self:flex-end;white-space:nowrap;">
            <i class="fas fa-check"></i> Save
          </button>
        </div>

        <!-- Order Items -->
        <div style="font-size:0.875rem;font-weight:600;color:var(--white);margin-bottom:0.75rem;">Order Items</div>
        <div class="table-container" style="margin-bottom:1.5rem;">
          <table class="data-table">
            <thead>
              <tr><th>Product</th><th>Size</th><th>Color</th><th>Qty</th><th>Unit Price</th><th>Subtotal</th></tr>
            </thead>
            <tbody>
              ${items.map(item => {
                const product = DB.products.findById(item.product_id);
                return `
                  <tr>
                    <td>${product?.name || 'Unknown'}</td>
                    <td>${item.size || '—'}</td>
                    <td>${item.color || '—'}</td>
                    <td><strong>${item.quantity}</strong></td>
                    <td>${Utils.formatCurrency(item.unit_price)}</td>
                    <td><strong style="color:var(--gold);">${Utils.formatCurrency(item.subtotal)}</strong></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Order Total -->
        <div style="display:flex;justify-content:flex-end;">
          <div style="min-width:260px;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);padding:1rem;">
            <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;font-size:0.875rem;color:var(--gray);">
              <span>Subtotal</span>
              <span style="color:var(--white);">${Utils.formatCurrency(order.total + (order.discount || 0))}</span>
            </div>
            ${order.discount ? `
              <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;font-size:0.875rem;color:var(--gray);">
                <span>Discount</span>
                <span style="color:var(--danger);">-${Utils.formatCurrency(order.discount)}</span>
              </div>
            ` : ''}
            <div style="display:flex;justify-content:space-between;padding-top:0.75rem;
              border-top:1px solid var(--glass-border);font-weight:700;font-size:1.125rem;">
              <span style="color:var(--white);">Total</span>
              <span style="color:var(--gold);">${Utils.formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="order-view-modal">Close</button>
      `
    });

    // Save status from inside modal
    document.getElementById('modal-save-status-btn')?.addEventListener('click', () => {
      const newStatus = document.getElementById('modal-order-status').value;
      const notes = document.getElementById('modal-order-notes').value;
      DB.orders.update(orderId, { status: newStatus, notes });
      DB.auditLogs.log(
        Auth.currentUser().id, Auth.currentUser().name,
        'UPDATE', 'Orders', `Updated order ${order.order_number} status to ${newStatus}`
      );
      Utils.toast(`Order ${order.order_number} → ${Utils.capitalize(newStatus)}`, 'success');
      Utils.hideModal('order-view-modal');
      // Refresh the table row inline without full page reload
      _refreshOrderRow(orderId);
    });
  }

  // Refresh a single row in the orders table without full re-render
  function _refreshOrderRow(orderId) {
    const order = DB.orders.findById(orderId);
    if (!order) return;
    const row = document.querySelector(`tr[data-order-id="${orderId}"]`);
    if (!row) { App.navigate('orders'); return; }

    // Update the inline status select
    const select = row.querySelector('.inline-status-select');
    if (select) select.value = order.status;
  }

  function showUpdateOrderStatusModal(orderId) {
    // Kept for backward compat — just open the full view modal
    showOrderModal(orderId);
  }


  // ══════════════════════════════════════════════════════════
  // CUSTOM ORDERS
  // ══════════════════════════════════════════════════════════
  
  function renderCustomOrders() {
    const customOrders = DB.customOrders.getAll().reverse();
    const statuses = ['pending','processing','printing','ready','completed'];

    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-paint-brush card-title-icon"></i>Custom Orders</h3>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table" id="custom-orders-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Shirt Type</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${customOrders.map(co => `
                  <tr data-co-id="${co.id}">
                    <td data-label="Order #"><strong style="color:var(--gold);">${co.order_number}</strong></td>
                    <td data-label="Customer">${co.customer_name}</td>
                    <td data-label="Shirt Type">${co.shirt_type}</td>
                    <td data-label="Quantity"><strong>${co.quantity}</strong></td>
                    <td data-label="Total"><strong>${Utils.formatCurrency(co.total_price)}</strong></td>
                    <td data-label="Due Date">${Utils.formatDate(co.due_date)}</td>
                    <td data-label="Status">
                      <select class="form-control inline-co-status-select" data-co-id="${co.id}"
                        style="padding:0.25rem 0.5rem;font-size:0.8125rem;width:auto;min-width:120px;
                        background:var(--glass-bg);border:1px solid var(--glass-border);color:var(--white);
                        border-radius:var(--radius-sm);cursor:pointer;">
                        ${statuses.map(s => `
                          <option value="${s}" ${co.status === s ? 'selected' : ''}
                            style="background:var(--black-2);">${Utils.capitalize(s)}</option>
                        `).join('')}
                      </select>
                    </td>
                    <td data-label="Actions">
                      <div class="td-actions">
                        <button class="action-btn view" data-action="view-custom-order" data-id="${co.id}" title="View">
                          <i class="fas fa-eye"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function showCustomOrderModal(coId) {
    const co = DB.customOrders.findById(coId);
    if (!co) return;
    const branch = DB.branches.findById(co.branch_id);
    
    Utils.createModal({
      id: 'custom-order-modal',
      title: `Custom Order ${co.order_number}`,
      icon: 'fa-paint-brush',
      size: 'modal-lg',
      body: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Customer</div>
            <div style="font-weight:600;color:var(--white);">${co.customer_name}</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Branch</div>
            <div style="font-weight:600;color:var(--white);">${branch?.name || '—'}</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Shirt Type</div>
            <div style="font-weight:600;color:var(--white);">${co.shirt_type}</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Color</div>
            <div style="font-weight:600;color:var(--white);">${co.color}</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Total Quantity</div>
            <div style="font-weight:600;color:var(--white);">${co.quantity} pcs</div>
          </div>
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Due Date</div>
            <div style="font-weight:600;color:var(--white);">${Utils.formatDate(co.due_date)}</div>
          </div>
        </div>
        
        <div style="margin-bottom:1.5rem;">
          <div style="font-size:0.875rem;font-weight:600;color:var(--white);margin-bottom:0.75rem;">Size Breakdown</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            ${Object.entries(co.size_breakdown || {}).map(([size, qty]) => `
              <div style="padding:0.75rem 1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                <div style="font-size:0.75rem;color:var(--gray);margin-bottom:2px;">Size ${size}</div>
                <div style="font-weight:700;color:var(--gold);">${qty} pcs</div>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div style="margin-bottom:1.5rem;">
          <div style="font-size:0.875rem;font-weight:600;color:var(--white);margin-bottom:0.75rem;">Design Details</div>
          <div style="padding:1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
            <div style="margin-bottom:0.75rem;">
              <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Description</div>
              <div style="color:var(--white-3);">${co.design_description || 'No description'}</div>
            </div>
            <div style="margin-bottom:0.75rem;">
              <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Placement</div>
              <div style="color:var(--white-3);">${co.placement || 'Not specified'}</div>
            </div>
            ${co.text_request ? `
              <div>
                <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Text Request</div>
                <div style="color:var(--white-3);">${co.text_request}</div>
              </div>
            ` : ''}
          </div>
        </div>
        
        <div style="display:flex;justify-content:space-between;align-items:center;padding:1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
          <div>
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Price per Piece</div>
            <div style="font-weight:600;color:var(--white);">${Utils.formatCurrency(co.price_per_piece)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.75rem;color:var(--gray);margin-bottom:4px;">Total Price</div>
            <div style="font-weight:700;color:var(--gold);font-size:1.25rem;">${Utils.formatCurrency(co.total_price)}</div>
          </div>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="custom-order-modal">Close</button>
        <button class="btn btn-primary" id="update-custom-status-btn" data-id="${coId}">
          <i class="fas fa-edit"></i> Update Status
        </button>
      `
    });
    
    document.getElementById('update-custom-status-btn').addEventListener('click', () => {
      Utils.hideModal('custom-order-modal');
      showUpdateCustomStatusModal(coId);
    });
  }

  function showUpdateCustomStatusModal(coId) {
    const co = DB.customOrders.findById(coId);
    if (!co) return;
    const statuses = ['pending','processing','printing','ready','completed'];
    
    Utils.createModal({
      id: 'custom-status-modal',
      title: 'Update Custom Order Status',
      icon: 'fa-edit',
      body: `
        <p style="color:var(--gray);margin-bottom:1.5rem;">Order: <strong style="color:var(--gold);">${co.order_number}</strong></p>
        <div class="form-group">
          <label class="form-label">New Status</label>
          <select class="form-control" id="new-custom-status">
            ${statuses.map(s => `<option value="${s}" ${co.status === s ? 'selected' : ''}>${Utils.capitalize(s)}</option>`).join('')}
          </select>
        </div>
      `,
      footer: `
        <button class="btn btn-secondary" data-close="custom-status-modal">Cancel</button>
        <button class="btn btn-primary" id="confirm-custom-status-btn">
          <i class="fas fa-check"></i> Update Status
        </button>
      `
    });
    
    document.getElementById('confirm-custom-status-btn').addEventListener('click', () => {
      const newStatus = document.getElementById('new-custom-status').value;
      DB.customOrders.update(coId, { status: newStatus });
      Utils.toast('Custom order status updated', 'success');
      Utils.hideModal('custom-status-modal');
      App.navigate('custom_orders');
    });
  }


  // ══════════════════════════════════════════════════════════
  // SALES
  // ══════════════════════════════════════════════════════════
  
  function renderSales() {
    const sales = DB.sales.getAll().reverse();
    const totalToday = DB.sales.getTodayTotal();
    const totalAll = sales.reduce((s, t) => s + (t.total || 0), 0);
    
    return `
      <div class="dashboard-grid" style="margin-bottom:2rem;">
        ${Components.statCard({ icon: 'fa-peso-sign', iconClass: 'gold', label: "Today's Sales", value: totalToday, prefix: '₱' })}
        ${Components.statCard({ icon: 'fa-receipt', iconClass: 'info', label: 'Total Transactions', value: sales.length })}
        ${Components.statCard({ icon: 'fa-chart-line', iconClass: 'success', label: 'Total Revenue', value: totalAll, prefix: '₱' })}
      </div>
      
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-receipt card-title-icon"></i>Sales Transactions</h3>
          <button class="btn btn-sm btn-secondary" id="export-sales-btn">
            <i class="fas fa-download"></i> Export CSV
          </button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Transaction #</th>
                  <th>Cashier</th>
                  <th>Branch</th>
                  <th>Subtotal</th>
                  <th>Discount</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                ${sales.map(sale => {
                  const branch = DB.branches.findById(sale.branch_id);
                  return `
                    <tr>
                      <td data-label="Transaction #"><strong style="color:var(--gold);">${sale.transaction_number}</strong></td>
                      <td data-label="Cashier">${sale.cashier_name}</td>
                      <td data-label="Branch">${branch?.name || '—'}</td>
                      <td data-label="Subtotal">${Utils.formatCurrency(sale.subtotal)}</td>
                      <td data-label="Discount">${sale.discount ? `<span style="color:var(--danger);">-${Utils.formatCurrency(sale.discount)}</span>` : '—'}</td>
                      <td data-label="Total"><strong style="color:var(--gold);">${Utils.formatCurrency(sale.total)}</strong></td>
                      <td data-label="Payment">${Utils.paymentBadge(sale.payment_method)}</td>
                      <td data-label="Date">${Utils.formatDateTime(sale.created_at)}</td>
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

  // ══════════════════════════════════════════════════════════
  // REPORTS
  // ══════════════════════════════════════════════════════════
  
  function renderReports() {
    const sales = DB.sales.getAll();
    const orders = DB.orders.getAll();
    const totalRevenue = sales.reduce((s, t) => s + (t.total || 0), 0);
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    const branches = DB.branches.getAll();
    
    return `
      <div class="card" style="margin-bottom:2rem;">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-file-chart-bar card-title-icon"></i>Reports Overview</h3>
          <button class="btn btn-primary btn-sm" id="print-report-btn">
            <i class="fas fa-print"></i> Print Report
          </button>
        </div>
        <div class="card-body" id="report-content">
          <div class="dashboard-grid" style="margin-bottom:2rem;">
            ${Components.statCard({ icon: 'fa-peso-sign', iconClass: 'gold', label: 'Total Revenue', value: totalRevenue, prefix: '₱' })}
            ${Components.statCard({ icon: 'fa-shopping-bag', iconClass: 'info', label: 'Total Orders', value: orders.length })}
            ${Components.statCard({ icon: 'fa-check-circle', iconClass: 'success', label: 'Completed Orders', value: completedOrders })}
            ${Components.statCard({ icon: 'fa-receipt', iconClass: 'warning', label: 'Transactions', value: sales.length })}
          </div>
          
          <div class="grid-2">
            <div>
              <h4 style="color:var(--white);margin-bottom:1rem;">Sales by Branch</h4>
              <div style="display:flex;flex-direction:column;gap:0.75rem;">
                ${branches.map(branch => {
                  const branchSales = sales.filter(s => s.branch_id === branch.id);
                  const branchRevenue = branchSales.reduce((s, t) => s + (t.total || 0), 0);
                  const pct = totalRevenue > 0 ? Math.round((branchRevenue / totalRevenue) * 100) : 0;
                  return `
                    <div>
                      <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.875rem;">
                        <span style="color:var(--white);">${branch.name}</span>
                        <span style="color:var(--gold);">${Utils.formatCurrency(branchRevenue)}</span>
                      </div>
                      <div style="height:8px;background:var(--black-4);border-radius:var(--radius-full);overflow:hidden;">
                        <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--gold-dark),var(--gold));border-radius:var(--radius-full);"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
            
            <div>
              <h4 style="color:var(--white);margin-bottom:1rem;">Orders by Status</h4>
              <div style="display:flex;flex-direction:column;gap:0.75rem;">
                ${DB.analytics.ordersByStatus().map(item => `
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem;
                    background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);">
                    <span style="color:var(--white-3);">${Utils.capitalize(item.status)}</span>
                    <div style="display:flex;align-items:center;gap:0.75rem;">
                      <strong style="color:var(--white);">${item.count}</strong>
                      ${Utils.statusBadge(item.status)}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }


  // ══════════════════════════════════════════════════════════
  // ANALYTICS
  // ══════════════════════════════════════════════════════════
  
  function renderAnalytics() {
    const revenue = DB.analytics.totalRevenue();
    const orders = DB.analytics.totalOrders();
    const customers = DB.analytics.totalCustomers();
    const topProducts = DB.analytics.topProducts(5);
    
    return `
      <div class="dashboard-grid" style="margin-bottom:2rem;">
        ${Components.statCard({ icon: 'fa-peso-sign', iconClass: 'gold', label: 'Total Revenue', value: revenue, prefix: '₱' })}
        ${Components.statCard({ icon: 'fa-shopping-bag', iconClass: 'info', label: 'Total Orders', value: orders })}
        ${Components.statCard({ icon: 'fa-users', iconClass: 'success', label: 'Total Customers', value: customers })}
        ${Components.statCard({ icon: 'fa-chart-line', iconClass: 'warning', label: 'Avg Order Value', value: orders > 0 ? Math.round(revenue / orders) : 0, prefix: '₱' })}
      </div>
      
      <div class="grid-2" style="margin-bottom:2rem;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-chart-area card-title-icon"></i>Revenue Trend (30 Days)</h3>
          </div>
          <div class="card-body">
            <canvas id="analytics-revenue-chart" style="height:300px;"></canvas>
          </div>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-chart-pie card-title-icon"></i>Order Distribution</h3>
          </div>
          <div class="card-body">
            <canvas id="analytics-orders-chart" style="height:300px;"></canvas>
          </div>
        </div>
      </div>
      
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-fire card-title-icon"></i>Top Selling Products</h3>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Units Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                ${topProducts.map((item, i) => {
                  const category = DB.categories.findById(item.product?.category_id);
                  return `
                    <tr>
                      <td data-label="Rank">
                        <div style="width:32px;height:32px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
                          border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                          color:var(--gold);font-weight:700;font-size:0.875rem;">${i + 1}</div>
                      </td>
                      <td data-label="Product">
                        <div style="font-weight:600;color:var(--white);">${item.product?.name || 'Unknown'}</div>
                      </td>
                      <td data-label="Category">${category?.name || '—'}</td>
                      <td data-label="Units Sold"><strong style="color:var(--info);">${item.quantity}</strong></td>
                      <td data-label="Revenue"><strong style="color:var(--gold);">${Utils.formatCurrency((item.product?.price || 0) * item.quantity)}</strong></td>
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

  function initAnalyticsCharts() {
    setTimeout(() => {
      const revData = DB.analytics.revenueByDay(30);
      const revCtx = document.getElementById('analytics-revenue-chart');
      if (revCtx) {
        new Chart(revCtx, {
          type: 'line',
          data: {
            labels: revData.map(d => d.label),
            datasets: [{
              label: 'Revenue',
              data: revData.map(d => d.total),
              borderColor: '#C9A84C',
              backgroundColor: 'rgba(201,168,76,0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: Utils.getChartDefaults()
        });
      }
      
      const orderData = DB.analytics.ordersByStatus();
      const ordersCtx = document.getElementById('analytics-orders-chart');
      if (ordersCtx) {
        new Chart(ordersCtx, {
          type: 'pie',
          data: {
            labels: orderData.map(d => Utils.capitalize(d.status)),
            datasets: [{
              data: orderData.map(d => d.count),
              backgroundColor: ['#F39C12','#3498DB','#C9A84C','#2ECC71','#E74C3C','#888888']
            }]
          },
          options: { ...Utils.getChartDefaults(), plugins: { legend: { display: true, position: 'bottom' } } }
        });
      }
    }, 100);
  }

  // ══════════════════════════════════════════════════════════
  // AUDIT LOGS
  // ══════════════════════════════════════════════════════════
  
  function renderAuditLogs() {
    const logs = DB.auditLogs.getAll().reverse();
    
    return `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-history card-title-icon"></i>Audit Logs</h3>
          <button class="btn btn-sm btn-secondary" id="export-logs-btn">
            <i class="fas fa-download"></i> Export
          </button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Module</th>
                  <th>Description</th>
                  <th>IP Address</th>
                </tr>
              </thead>
              <tbody>
                ${logs.map(log => `
                  <tr>
                    <td data-label="Timestamp">${Utils.formatDateTime(log.created_at)}</td>
                    <td data-label="User">${log.user_name}</td>
                    <td data-label="Action">
                      <span class="badge ${log.action === 'LOGIN' ? 'success' : log.action === 'DELETE' ? 'danger' : 'info'}">
                        ${log.action}
                      </span>
                    </td>
                    <td data-label="Module">${log.module}</td>
                    <td data-label="Description">${log.description}</td>
                    <td data-label="IP"><code style="font-size:0.75rem;color:var(--gray);">${log.ip}</code></td>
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
  // SETTINGS
  // ══════════════════════════════════════════════════════════
  
  function renderSettings() {
    const user = Auth.currentUser();
    
    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-user card-title-icon"></i>Profile Settings</h3>
          </div>
          <div class="card-body">
            <form id="profile-form">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-control" id="settings-name" value="${user?.name || ''}">
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" id="settings-email" value="${user?.email || ''}" disabled>
              </div>
              <div class="form-group">
                <label class="form-label">Phone</label>
                <input type="tel" class="form-control" id="settings-phone" value="${user?.phone || ''}">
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
            <form id="password-form">
              <div class="form-group">
                <label class="form-label">Current Password</label>
                <input type="password" class="form-control" id="current-password" required>
              </div>
              <div class="form-group">
                <label class="form-label">New Password</label>
                <input type="password" class="form-control" id="new-password" required>
              </div>
              <div class="form-group">
                <label class="form-label">Confirm New Password</label>
                <input type="password" class="form-control" id="confirm-password" required>
              </div>
              <button type="submit" class="btn btn-primary">
                <i class="fas fa-key"></i> Change Password
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <div class="card" style="margin-top:2rem;">
        <div class="card-header">
          <h3 class="card-title"><i class="fas fa-cog card-title-icon"></i>System Settings</h3>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label class="form-check">
              <input type="checkbox" class="form-check-input" id="email-notifications" checked>
              <span class="form-check-label">Enable email notifications</span>
            </label>
          </div>
          <div class="form-group">
            <label class="form-check">
              <input type="checkbox" class="form-check-input" id="low-stock-alerts" checked>
              <span class="form-check-label">Low stock alerts</span>
            </label>
          </div>
          <div class="form-group">
            <label class="form-check">
              <input type="checkbox" class="form-check-input" id="order-notifications" checked>
              <span class="form-check-label">New order notifications</span>
            </label>
          </div>
          <button class="btn btn-primary">
            <i class="fas fa-save"></i> Save Preferences
          </button>
        </div>
      </div>
    `;
  }


  // ══════════════════════════════════════════════════════════
  // INIT & EVENT HANDLERS
  // ══════════════════════════════════════════════════════════
  
  function init(page) {
    switch (page) {
      case 'dashboard':   initDashboard(); break;
      case 'users':       initUsers(); break;
      case 'branches':    initBranches(); break;
      case 'products':    initProducts(); break;
      case 'categories':  initCategories(); break;
      case 'inventory':   initInventory(); break;
      case 'orders':      initOrders(); break;
      case 'custom_orders': initCustomOrders(); break;
      case 'sales':       initSales(); break;
      case 'reports':     initReports(); break;
      case 'analytics':   initAnalytics(); break;
      case 'audit_logs':  initAuditLogs(); break;
      case 'settings':    initSettings(); break;
    }
  }

  function initDashboard() {
    setTimeout(() => {
      const revCtx = document.getElementById('revenue-chart');
      if (revCtx) {
        const data = DB.analytics.revenueByDay(7);
        new Chart(revCtx, {
          type: 'line',
          data: {
            labels: data.map(d => d.label),
            datasets: [{
              label: 'Revenue',
              data: data.map(d => d.total),
              borderColor: '#C9A84C',
              backgroundColor: 'rgba(201,168,76,0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: Utils.getChartDefaults()
        });
      }
      
      const statusCtx = document.getElementById('status-chart');
      if (statusCtx) {
        const data = DB.analytics.ordersByStatus();
        new Chart(statusCtx, {
          type: 'doughnut',
          data: {
            labels: data.map(d => Utils.capitalize(d.status)),
            datasets: [{
              data: data.map(d => d.count),
              backgroundColor: ['#F39C12','#3498DB','#C9A84C','#2ECC71','#E74C3C','#888888']
            }]
          },
          options: { ...Utils.getChartDefaults(), cutout: '70%', plugins: { legend: { display: true, position: 'bottom' } } }
        });
      }
    }, 100);
  }

  function initUsers() {
    document.getElementById('add-user-btn')?.addEventListener('click', () => showUserModal());
    
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);
      
      if (action === 'edit-user') {
        showUserModal(id);
      } else if (action === 'delete-user') {
        Utils.confirmDialog({
          title: 'Delete User',
          message: 'Are you sure you want to delete this user? This action cannot be undone.',
          type: 'danger',
          confirmText: 'Delete',
          onConfirm: () => {
            DB.users.remove(id);
            Utils.toast('User deleted', 'success');
            App.navigate('users');
          }
        });
      }
    });
  }

  function initBranches() {
    document.getElementById('add-branch-btn')?.addEventListener('click', () => showBranchModal());
    
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);
      
      if (action === 'edit-branch') showBranchModal(id);
      else if (action === 'delete-branch') {
        Utils.confirmDialog({
          title: 'Delete Branch',
          message: 'Are you sure you want to delete this branch?',
          type: 'danger',
          confirmText: 'Delete',
          onConfirm: () => { DB.branches.remove(id); Utils.toast('Branch deleted', 'success'); App.navigate('branches'); }
        });
      }
    });
  }

  function initProducts() {
    document.getElementById('add-product-btn')?.addEventListener('click', () => showProductModal());

    const searchInput = document.getElementById('product-search');
    const categoryFilter = document.getElementById('product-category-filter');
    const branches = DB.branches.getAll();

    // View toggle
    document.getElementById('view-grid-btn')?.addEventListener('click', () => {
      _productView = 'grid';
      App.navigate('products');
    });
    document.getElementById('view-table-btn')?.addEventListener('click', () => {
      _productView = 'table';
      App.navigate('products');
    });

    function getFilteredProducts() {
      const query = searchInput?.value.toLowerCase() || '';
      const catId = categoryFilter?.value ? parseInt(categoryFilter.value) : null;
      let products = DB.products.getAll();
      if (query) products = products.filter(p => p.name.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query));
      if (catId) products = products.filter(p => p.category_id === catId);
      return products;
    }

    function refreshDisplay() {
      const products = getFilteredProducts();
      const categories = DB.categories.getAll();
      const display = document.getElementById('products-display');
      if (!display) return;
      display.innerHTML = _productView === 'grid'
        ? renderProductGrid(products, categories, branches)
        : renderProductTable(products, categories, branches);
    }

    searchInput?.addEventListener('input', Utils.debounce(refreshDisplay, 300));
    categoryFilter?.addEventListener('change', refreshDisplay);

    document.getElementById('export-products-btn')?.addEventListener('click', () => {
      Utils.exportCSV(DB.products.getAll().map(p => ({
        Name: p.name, SKU: p.sku, Price: p.price, Cost: p.cost, Status: p.status
      })), 'products.csv');
    });

    // ── Quick image upload (camera icon on card/table) ────
    document.getElementById('products-display')?.addEventListener('change', (e) => {
      const fileInput = e.target.closest('.product-img-upload');
      if (!fileInput) return;
      const productId = parseInt(fileInput.dataset.id);
      const file = fileInput.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { Utils.toast('Image must be under 5MB', 'danger'); return; }

      const reader = new FileReader();
      reader.onload = (ev) => {
        DB.products.update(productId, { image: ev.target.result });
        Utils.toast('Product image updated!', 'success');
        refreshDisplay();
      };
      reader.readAsDataURL(file);
    });

    // ── Stock +/- buttons ─────────────────────────────────
    document.getElementById('products-display')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.stock-adj-btn');
      if (!btn) return;
      const productId = parseInt(btn.dataset.product);
      const branchId  = parseInt(btn.dataset.branch);
      const action    = btn.dataset.action;
      const inv = DB.inventory.getStock(productId, branchId);
      if (!inv) { Utils.toast('Inventory record not found', 'danger'); return; }

      if (action === 'plus')  _quickStockAdjust(productId, branchId, inv, 'add', 1);
      else if (action === 'minus') {
        if (inv.quantity <= 0) { Utils.toast('Stock is already 0', 'warning'); return; }
        _quickStockAdjust(productId, branchId, inv, 'deduct', 1);
      } else if (action === 'edit') {
        _showInlineStockInput(productId, branchId, inv);
      }
    });

    // ── Edit / Delete product buttons ─────────────────────
    document.getElementById('products-display')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn || btn.classList.contains('stock-adj-btn')) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);

      if (action === 'edit-product') showProductModal(id);
      else if (action === 'delete-product') {
        Utils.confirmDialog({
          title: 'Delete Product',
          message: 'Are you sure you want to delete this product?',
          type: 'danger', confirmText: 'Delete',
          onConfirm: () => {
            DB.products.remove(id);
            Utils.toast('Product deleted', 'success');
            refreshDisplay();
          }
        });
      }
    });
  }

  // Quick +1 / -1 stock adjust — no modal, instant
  function _quickStockAdjust(productId, branchId, inv, type, amount) {
    let newQty = inv.quantity;
    if (type === 'add')    newQty = inv.quantity + amount;
    if (type === 'deduct') newQty = Math.max(0, inv.quantity - amount);

    DB.inventory.update(inv.id, { quantity: newQty, last_updated: DB.now() });

    // Update qty display inline
    const qtyEl = document.getElementById(`bqty-${productId}-${branchId}`);
    if (qtyEl) {
      qtyEl.textContent = newQty;
      qtyEl.style.color = newQty <= (inv.min_stock || 10) ? 'var(--danger)' : 'var(--white)';
      // Flash animation
      qtyEl.style.transition = 'transform 0.15s ease, color 0.2s ease';
      qtyEl.style.transform = 'scale(1.4)';
      setTimeout(() => { qtyEl.style.transform = 'scale(1)'; }, 150);
    }

    // Update total stock display
    _refreshProductTotalStock(productId);

    const product = DB.products.findById(productId);
    const branch  = DB.branches.findById(branchId);
    DB.auditLogs.log(
      Auth.currentUser().id, Auth.currentUser().name,
      'UPDATE', 'Inventory',
      `${type === 'add' ? '+' : '-'}${amount} stock for ${product?.name} @ ${branch?.name}: ${inv.quantity} → ${newQty}`
    );
  }

  // Show a small inline input to set exact quantity
  function _showInlineStockInput(productId, branchId, inv) {
    const container = document.querySelector(`[data-branch-stock="${productId}-${branchId}"]`);
    if (!container) return;

    // Replace the display with an input
    const qtyEl = document.getElementById(`bqty-${productId}-${branchId}`);
    if (!qtyEl) return;

    const input = document.createElement('input');
    input.type = 'number';
    input.value = inv.quantity;
    input.min = '0';
    input.style.cssText = `
      width:52px;padding:2px 4px;text-align:center;font-weight:700;font-size:0.875rem;
      background:var(--black-2);border:1px solid var(--gold);border-radius:4px;
      color:var(--gold);outline:none;
    `;

    qtyEl.replaceWith(input);
    input.focus();
    input.select();

    const commit = () => {
      const newQty = Math.max(0, parseInt(input.value) || 0);
      DB.inventory.update(inv.id, { quantity: newQty, last_updated: DB.now() });

      // Restore the span
      const span = document.createElement('span');
      span.className = 'branch-qty-display';
      span.id = `bqty-${productId}-${branchId}`;
      span.style.cssText = `min-width:28px;text-align:center;font-weight:700;font-size:0.875rem;
        color:${newQty <= (inv.min_stock || 10) ? 'var(--danger)' : 'var(--white)'};`;
      span.textContent = newQty;
      input.replaceWith(span);

      _refreshProductTotalStock(productId);

      const product = DB.products.findById(productId);
      const branch  = DB.branches.findById(branchId);
      DB.auditLogs.log(
        Auth.currentUser().id, Auth.currentUser().name,
        'UPDATE', 'Inventory',
        `Set stock for ${product?.name} @ ${branch?.name}: ${inv.quantity} → ${newQty}`
      );

      if (newQty !== inv.quantity) {
        Utils.toast(`Stock updated: ${newQty} units`, 'success');
      }
    };

    input.addEventListener('blur', commit);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      if (e.key === 'Escape') { input.value = inv.quantity; input.blur(); }
    });
  }

  // Recalculate and update the total stock display for a product
  function _refreshProductTotalStock(productId) {
    const allInv = DB.inventory.byProduct(productId);
    const total  = allInv.reduce((s, i) => s + (i.quantity || 0), 0);
    const isLow  = allInv.some(i => i.quantity <= (i.min_stock || 10));

    const totalEl = document.getElementById(`total-stock-${productId}`);
    if (totalEl) {
      totalEl.textContent = total;
      totalEl.style.color = isLow ? 'var(--danger)' : 'var(--white)';
    }
  }

  function initCategories() {
    document.getElementById('add-category-btn')?.addEventListener('click', () => showCategoryModal());
    
    document.addEventListener('click', function handler(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.id);
      
      if (action === 'edit-category') showCategoryModal(id);
      else if (action === 'delete-category') {
        Utils.confirmDialog({
          title: 'Delete Category',
          message: 'Are you sure you want to delete this category?',
          type: 'danger',
          confirmText: 'Delete',
          onConfirm: () => { DB.categories.remove(id); Utils.toast('Category deleted', 'success'); App.navigate('categories'); }
        });
      }
    });
  }

  function initInventory() {
    const branchFilter = document.getElementById('inv-branch-filter');
    const searchInput = document.getElementById('inv-search');

    function getFilteredInventory() {
      const branchId = branchFilter?.value ? parseInt(branchFilter.value) : null;
      const query = searchInput?.value.toLowerCase() || '';
      const products = DB.products.getAll();
      let inventory = branchId ? DB.inventory.byBranch(branchId) : DB.inventory.getAll();
      if (query) {
        inventory = inventory.filter(inv => {
          const product = products.find(p => p.id === inv.product_id);
          return product?.name.toLowerCase().includes(query);
        });
      }
      return inventory;
    }

    function refreshTable() {
      const inventory = getFilteredInventory();
      const products = DB.products.getAll();
      const branches = DB.branches.getAll();
      const tbody = document.getElementById('inventory-tbody');
      if (tbody) tbody.innerHTML = renderInventoryRows(inventory, products, branches);
    }

    branchFilter?.addEventListener('change', refreshTable);
    searchInput?.addEventListener('input', Utils.debounce(refreshTable, 300));

    // Export
    document.getElementById('export-inventory-btn')?.addEventListener('click', () => {
      const products = DB.products.getAll();
      const branches = DB.branches.getAll();
      Utils.exportCSV(DB.inventory.getAll().map(inv => {
        const product = products.find(p => p.id === inv.product_id);
        const branch = branches.find(b => b.id === inv.branch_id);
        return {
          Product: product?.name || '',
          Branch: branch?.name || '',
          Stock: inv.quantity,
          'Min Stock': inv.min_stock,
          'Max Stock': inv.max_stock,
          Status: inv.quantity <= inv.min_stock ? 'Low Stock' : 'In Stock',
          'Last Updated': inv.last_updated
        };
      }), 'inventory.csv');
    });

    // Edit stock button — scoped to table
    document.getElementById('inventory-table')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="edit-stock"]');
      if (btn) showUpdateStockModal(parseInt(btn.dataset.id));
    });
  }

  function initOrders() {
    const searchInput = document.getElementById('order-search');
    const statusFilter = document.getElementById('order-status-filter');

    function filterOrders() {
      const query = searchInput?.value.toLowerCase() || '';
      const status = statusFilter?.value || '';
      let orders = DB.orders.getAll().reverse();
      if (query) orders = orders.filter(o =>
        o.order_number.toLowerCase().includes(query) ||
        o.customer_name.toLowerCase().includes(query)
      );
      if (status) orders = orders.filter(o => o.status === status);
      const tbody = document.getElementById('orders-tbody');
      if (tbody) tbody.innerHTML = renderOrderRows(orders);
    }

    searchInput?.addEventListener('input', Utils.debounce(filterOrders, 300));
    statusFilter?.addEventListener('change', filterOrders);

    document.getElementById('export-orders-btn')?.addEventListener('click', () => {
      Utils.exportCSV(DB.orders.getAll().map(o => ({
        'Order #': o.order_number,
        Customer: o.customer_name,
        Branch: DB.branches.findById(o.branch_id)?.name || '',
        Type: o.order_type || 'pickup',
        Total: o.total,
        Payment: o.payment_method,
        Status: o.status,
        Date: o.created_at
      })), 'orders.csv');
    });

    // Inline status dropdown — change fires immediately
    document.getElementById('orders-table')?.addEventListener('change', (e) => {
      const select = e.target.closest('.inline-status-select');
      if (!select) return;
      const orderId = parseInt(select.dataset.orderId);
      const newStatus = select.value;
      const order = DB.orders.findById(orderId);
      if (!order) return;

      DB.orders.update(orderId, { status: newStatus });
      DB.auditLogs.log(
        Auth.currentUser().id, Auth.currentUser().name,
        'UPDATE', 'Orders', `Updated order ${order.order_number} status to ${newStatus}`
      );
      Utils.toast(`${order.order_number} → ${Utils.capitalize(newStatus)}`, 'success');
    });

    // View order button
    document.getElementById('orders-table')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="view-order"]');
      if (btn) showOrderModal(parseInt(btn.dataset.id));
    });
  }

  function initCustomOrders() {
    // Inline status dropdown
    document.getElementById('custom-orders-table')?.addEventListener('change', (e) => {
      const select = e.target.closest('.inline-co-status-select');
      if (!select) return;
      const coId = parseInt(select.dataset.coId);
      const newStatus = select.value;
      const co = DB.customOrders.findById(coId);
      if (!co) return;
      DB.customOrders.update(coId, { status: newStatus });
      DB.auditLogs.log(
        Auth.currentUser().id, Auth.currentUser().name,
        'UPDATE', 'Custom Orders', `Updated custom order ${co.order_number} status to ${newStatus}`
      );
      Utils.toast(`${co.order_number} → ${Utils.capitalize(newStatus)}`, 'success');
    });

    // View button
    document.getElementById('custom-orders-table')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="view-custom-order"]');
      if (btn) showCustomOrderModal(parseInt(btn.dataset.id));
    });
  }

  function initSales() {
    document.getElementById('export-sales-btn')?.addEventListener('click', () => {
      Utils.exportCSV(DB.sales.getAll().map(s => ({
        'Transaction #': s.transaction_number, Cashier: s.cashier_name, Total: s.total,
        Payment: s.payment_method, Date: s.created_at
      })), 'sales.csv');
    });
  }

  function initReports() {
    document.getElementById('print-report-btn')?.addEventListener('click', () => {
      const content = document.getElementById('report-content');
      if (content) Utils.printElement(content);
    });
  }

  function initAnalytics() {
    initAnalyticsCharts();
  }

  function initAuditLogs() {
    document.getElementById('export-logs-btn')?.addEventListener('click', () => {
      Utils.exportCSV(DB.auditLogs.getAll().map(l => ({
        Timestamp: l.created_at, User: l.user_name, Action: l.action, Module: l.module, Description: l.description
      })), 'audit_logs.csv');
    });
  }

  function initSettings() {
    document.getElementById('profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = Auth.currentUser();
      const name = document.getElementById('settings-name').value.trim();
      const phone = document.getElementById('settings-phone').value.trim();
      Auth.updateProfile(user.id, { name, phone });
      Utils.toast('Profile updated successfully', 'success');
    });
    
    document.getElementById('password-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = Auth.currentUser();
      const current = document.getElementById('current-password').value;
      const newPw = document.getElementById('new-password').value;
      const confirm = document.getElementById('confirm-password').value;
      
      if (newPw !== confirm) { Utils.toast('Passwords do not match', 'danger'); return; }
      
      const result = Auth.changePassword(user.id, current, newPw);
      Utils.toast(result.message, result.success ? 'success' : 'danger');
      if (result.success) document.getElementById('password-form').reset();
    });
  }

  // ── Public API ────────────────────────────────────────────
  return {
    renderDashboard, renderUsers, renderBranches, renderProducts,
    renderCategories, renderInventory, renderOrders, renderCustomOrders,
    renderSales, renderReports, renderAnalytics, renderAuditLogs, renderSettings,
    init
  };
})();
