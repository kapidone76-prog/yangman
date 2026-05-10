/**
 * components.js — Reusable UI Components
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Components = (() => {

  // ── Sidebar ───────────────────────────────────────────────
  function renderSidebar(role, activePage) {
    const user = Auth.currentUser();
    const navItems = getNavItems(role);

    const navHTML = navItems.map(section => `
      <div class="nav-section">
        <div class="nav-section-title">${section.title}</div>
        ${section.items.map(item => `
          <div class="nav-item">
            <a href="#" class="nav-link ${activePage === item.page ? 'active' : ''}"
               data-page="${item.page}">
              <span class="nav-icon"><i class="fas ${item.icon}"></i></span>
              <span class="nav-text">${item.label}</span>
              ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
            </a>
          </div>
        `).join('')}
      </div>
    `).join('');

    return `
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
          <div class="sidebar-logo">Y</div>
          <div class="sidebar-brand">Yangman</div>
        </div>
        <nav class="sidebar-nav">${navHTML}</nav>
        <div class="sidebar-footer">
          <div class="sidebar-user" id="sidebar-user-menu">
            <div class="user-avatar">${Utils.initials(user?.name || 'U')}</div>
            <div class="user-info">
              <div class="user-name">${user?.name || 'User'}</div>
              <div class="user-role">${Utils.capitalize(user?.role || '')}</div>
            </div>
          </div>
        </div>
      </aside>
      <div class="sidebar-overlay" id="sidebar-overlay"></div>
    `;
  }

  function getNavItems(role) {
    const allNav = {
      admin: [
        {
          title: 'Overview',
          items: [
            { page: 'dashboard',   icon: 'fa-chart-pie',      label: 'Dashboard' },
            { page: 'analytics',   icon: 'fa-chart-line',     label: 'Analytics' },
          ]
        },
        {
          title: 'Management',
          items: [
            { page: 'users',       icon: 'fa-users',          label: 'Users' },
            { page: 'branches',    icon: 'fa-store',          label: 'Branches' },
            { page: 'products',    icon: 'fa-tshirt',         label: 'Products' },
            { page: 'categories',  icon: 'fa-tags',           label: 'Categories' },
            { page: 'inventory',   icon: 'fa-boxes',          label: 'Inventory' },
          ]
        },
        {
          title: 'Operations',
          items: [
            { page: 'orders',      icon: 'fa-shopping-bag',   label: 'Orders' },
            { page: 'custom_orders', icon: 'fa-paint-brush',  label: 'Custom Orders' },
            { page: 'sales',       icon: 'fa-receipt',        label: 'Sales' },
            { page: 'reports',     icon: 'fa-file-chart-bar', label: 'Reports' },
          ]
        },
        {
          title: 'System',
          items: [
            { page: 'audit_logs',  icon: 'fa-history',        label: 'Audit Logs' },
            { page: 'settings',    icon: 'fa-cog',            label: 'Settings' },
          ]
        },
      ],
      staff: [
        {
          title: 'Overview',
          items: [
            { page: 'dashboard',   icon: 'fa-chart-pie',      label: 'Dashboard' },
          ]
        },
        {
          title: 'Operations',
          items: [
            { page: 'orders',      icon: 'fa-shopping-bag',   label: 'Orders' },
            { page: 'custom_orders', icon: 'fa-paint-brush',  label: 'Custom Orders' },
            { page: 'production',  icon: 'fa-industry',       label: 'Production' },
          ]
        },
        {
          title: 'Inventory',
          items: [
            { page: 'inventory',   icon: 'fa-boxes',          label: 'Inventory' },
            { page: 'raw_materials', icon: 'fa-layer-group',  label: 'Raw Materials' },
          ]
        },
      ],
      cashier: [
        {
          title: 'POS',
          items: [
            { page: 'pos',         icon: 'fa-cash-register',  label: 'Point of Sale' },
            { page: 'transactions', icon: 'fa-receipt',       label: 'Transactions' },
          ]
        },
        {
          title: 'Reports',
          items: [
            { page: 'sales_report', icon: 'fa-chart-bar',    label: 'Sales Report' },
          ]
        },
      ],
      client: [
        {
          title: 'Shop',
          items: [
            { page: 'shop',        icon: 'fa-store',          label: 'Browse Products' },
            { page: 'custom_order', icon: 'fa-paint-brush',   label: 'Custom Order' },
          ]
        },
        {
          title: 'My Account',
          items: [
            { page: 'my_orders',   icon: 'fa-shopping-bag',   label: 'My Orders' },
            { page: 'profile',     icon: 'fa-user',           label: 'Profile' },
          ]
        },
      ],
    };
    return allNav[role] || allNav.client;
  }

  // ── Topbar ────────────────────────────────────────────────
  function renderTopbar(title, breadcrumbs = []) {
    const user = Auth.currentUser();
    // Notifications only for admin and staff
    const canSeeNotifications = user?.role === 'admin' || user?.role === 'staff';
    const unread = canSeeNotifications ? DB.notifications.getUnread(user?.id).length : 0;

    return `
      <header class="topbar" id="topbar">
        <div class="topbar-left">
          <button class="topbar-btn" id="sidebar-toggle-btn" title="Toggle Sidebar">
            <i class="fas fa-bars"></i>
          </button>
          <div>
            <h1 class="page-title">${title}</h1>
            ${breadcrumbs.length ? `
              <div class="breadcrumb">
                <span class="breadcrumb-item">Home</span>
                ${breadcrumbs.map((b, i) => `
                  <span class="breadcrumb-item ${i === breadcrumbs.length - 1 ? 'active' : ''}">${b}</span>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
        <div class="topbar-right">
          <div class="topbar-search">
            <i class="fas fa-search search-icon"></i>
            <input type="text" class="search-input" placeholder="Search…" id="global-search">
          </div>
          <div class="topbar-actions">
            <!-- Theme Toggle -->
            <button class="theme-toggle-btn" id="theme-toggle-btn"
              title="${document.documentElement.getAttribute('data-theme') === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}">
              <i class="fas ${document.documentElement.getAttribute('data-theme') === 'light' ? 'fa-moon' : 'fa-sun'}"></i>
            </button>
            ${canSeeNotifications ? `
            <button class="topbar-btn" id="notifications-btn" title="Notifications">
              <i class="fas fa-bell"></i>
              ${unread > 0 ? `<span class="badge">${unread}</span>` : ''}
            </button>
            ` : ''}
            <div class="dropdown" id="user-dropdown">
              <button class="topbar-btn" id="user-menu-btn" title="Account">
                <div class="user-avatar" style="width:32px;height:32px;font-size:0.75rem;">
                  ${Utils.initials(user?.name || 'U')}
                </div>
              </button>
              <div class="dropdown-menu">
                <div class="dropdown-item" style="pointer-events:none;opacity:0.7;">
                  <i class="fas fa-user"></i>
                  <div>
                    <div style="font-weight:700;color:var(--white)">${user?.name}</div>
                    <div style="font-size:0.75rem;color:var(--gray)">${Utils.capitalize(user?.role)}</div>
                  </div>
                </div>
                <div class="dropdown-divider"></div>
                <a class="dropdown-item" data-page="profile">
                  <i class="fas fa-user-edit"></i> My Profile
                </a>
                <a class="dropdown-item" data-page="settings">
                  <i class="fas fa-cog"></i> Settings
                </a>
                <div class="dropdown-divider"></div>
                <a class="dropdown-item danger" id="logout-btn">
                  <i class="fas fa-sign-out-alt"></i> Logout
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  // ── Stat Card ─────────────────────────────────────────────
  function statCard({ icon, iconClass = 'gold', label, value, trend, trendDir = 'up', progress, prefix = '', suffix = '' }) {
    return `
      <div class="stat-card ${iconClass}">
        <div class="stat-card-header">
          <div class="stat-icon ${iconClass}"><i class="fas ${icon}"></i></div>
          ${trend !== undefined ? `
            <div class="stat-trend ${trendDir}">
              <i class="fas fa-arrow-${trendDir}"></i> ${trend}%
            </div>
          ` : ''}
        </div>
        <div class="stat-value">${prefix}${Utils.formatNumber(value)}${suffix}</div>
        <div class="stat-label">${label}</div>
        ${progress !== undefined ? `
          <div class="stat-progress">
            <div class="stat-progress-fill" style="width:${Math.min(progress, 100)}%"></div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ── Data Table ────────────────────────────────────────────
  function dataTable({ id, columns, data, actions = true, selectable = false, searchable = true, paginated = true, perPage = 10 }) {
    const tableId = id || 'table-' + Date.now();
    let currentPage = 1;
    let currentSearch = '';
    let sortKey = '';
    let sortDir = 'asc';
    let currentData = [...data];

    function getFiltered() {
      let d = [...data];
      if (currentSearch) {
        const q = currentSearch.toLowerCase();
        d = d.filter(row => columns.some(col => String(row[col.key] || '').toLowerCase().includes(q)));
      }
      if (sortKey) {
        d = Utils.sortBy(d, sortKey, sortDir);
      }
      return d;
    }

    function renderTable() {
      const filtered = getFiltered();
      const paged = paginated ? Utils.paginate(filtered, currentPage, perPage) : { data: filtered, total: filtered.length, totalPages: 1 };

      const thead = `
        <thead>
          <tr>
            ${selectable ? '<th><input type="checkbox" class="table-checkbox" id="select-all"></th>' : ''}
            ${columns.map(col => `
              <th class="${col.sortable !== false ? 'sortable' : ''} ${sortKey === col.key ? 'sorted' : ''}"
                  data-sort="${col.key}">
                ${col.label}
                ${col.sortable !== false ? `
                  <span class="sort-icon ${sortKey === col.key ? sortDir : ''}">
                    <i class="fas fa-sort-up sort-up" style="font-size:0.6rem;display:block;line-height:1"></i>
                    <i class="fas fa-sort-down sort-down" style="font-size:0.6rem;display:block;line-height:1"></i>
                  </span>
                ` : ''}
              </th>
            `).join('')}
            ${actions ? '<th>Actions</th>' : ''}
          </tr>
        </thead>
      `;

      const tbody = paged.data.length ? `
        <tbody>
          ${paged.data.map(row => `
            <tr data-id="${row.id}">
              ${selectable ? `<td><input type="checkbox" class="table-checkbox row-check" value="${row.id}"></td>` : ''}
              ${columns.map(col => `
                <td data-label="${col.label}">
                  ${col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                </td>
              `).join('')}
              ${actions ? `
                <td data-label="Actions">
                  <div class="td-actions">
                    <button class="action-btn view" data-action="view" data-id="${row.id}" title="View">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" data-action="edit" data-id="${row.id}" title="Edit">
                      <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" data-action="delete" data-id="${row.id}" title="Delete">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              ` : ''}
            </tr>
          `).join('')}
        </tbody>
      ` : `
        <tbody>
          <tr>
            <td colspan="${columns.length + (actions ? 1 : 0) + (selectable ? 1 : 0)}" style="text-align:center;padding:3rem;color:var(--gray)">
              <i class="fas fa-inbox" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3"></i>
              No records found
            </td>
          </tr>
        </tbody>
      `;

      const pagination = paginated ? `
        <div class="pagination">
          <div class="pagination-info">
            Showing ${Math.min((currentPage - 1) * perPage + 1, paged.total)}–${Math.min(currentPage * perPage, paged.total)} of ${paged.total} records
          </div>
          <div class="pagination-controls">
            <button class="page-btn" data-page="prev" ${currentPage === 1 ? 'disabled' : ''}>
              <i class="fas fa-chevron-left"></i>
            </button>
            ${Array.from({ length: Math.min(paged.totalPages, 5) }, (_, i) => {
              const p = i + 1;
              return `<button class="page-btn ${p === currentPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
            }).join('')}
            <button class="page-btn" data-page="next" ${currentPage >= paged.totalPages ? 'disabled' : ''}>
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      ` : '';

      return `
        ${searchable ? `
          <div class="table-toolbar">
            <div class="table-toolbar-left">
              <div class="table-search">
                <i class="fas fa-search table-search-icon"></i>
                <input type="text" placeholder="Search records…" id="${tableId}-search" value="${currentSearch}">
              </div>
            </div>
            <div class="table-toolbar-right">
              <button class="btn btn-sm btn-secondary" id="${tableId}-export">
                <i class="fas fa-download"></i> Export
              </button>
            </div>
          </div>
        ` : ''}
        <div class="table-container">
          <table class="data-table" id="${tableId}">
            ${thead}
            ${tbody}
          </table>
          ${pagination}
        </div>
      `;
    }

    return {
      render: renderTable,
      tableId,
      refresh: (newData) => { if (newData) Object.assign(data, newData); },
    };
  }

  // ── Empty State ───────────────────────────────────────────
  function emptyState({ icon = 'fa-inbox', title = 'No Data', message = 'Nothing to show here yet.', action = '' }) {
    return `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4rem 2rem;text-align:center;">
        <div style="font-size:4rem;color:var(--gray);opacity:0.3;margin-bottom:1.5rem;">
          <i class="fas ${icon}"></i>
        </div>
        <h3 style="color:var(--white);margin-bottom:0.5rem;">${title}</h3>
        <p style="color:var(--gray);max-width:400px;margin-bottom:${action ? '1.5rem' : '0'}">${message}</p>
        ${action}
      </div>
    `;
  }

  // ── Loading State ─────────────────────────────────────────
  function loadingState(rows = 3) {
    return `
      <div style="padding:1.5rem;">
        ${Array.from({ length: rows }, () => `
          <div style="display:flex;gap:1rem;margin-bottom:1rem;align-items:center;">
            <div class="skeleton skeleton-circle" style="width:40px;height:40px;flex-shrink:0;"></div>
            <div style="flex:1;">
              <div class="skeleton skeleton-text w-3-4" style="margin-bottom:0.5rem;"></div>
              <div class="skeleton skeleton-text w-1-2"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ── Notification Panel ────────────────────────────────────
  function renderNotificationPanel() {
    const user = Auth.currentUser();
    const notifications = DB.notifications.getUnread(user?.id);

    return `
      <div id="notification-panel" style="
        position:fixed;top:70px;right:1.5rem;width:360px;
        background:var(--black-2);border:1px solid var(--glass-border);
        border-radius:var(--radius-xl);box-shadow:0 16px 48px rgba(0,0,0,0.6);
        z-index:var(--z-dropdown);overflow:hidden;
        animation:fadeInDown 0.25s ease both;
      ">
        <div style="padding:1rem 1.5rem;border-bottom:1px solid var(--glass-border);display:flex;align-items:center;justify-content:space-between;">
          <h4 style="margin:0;color:var(--white);font-size:1rem;">Notifications</h4>
          <button class="btn btn-xs btn-ghost" id="mark-all-read">Mark all read</button>
        </div>
        <div style="max-height:400px;overflow-y:auto;">
          ${notifications.length ? notifications.map(n => `
            <div class="notification-item" data-id="${n.id}" style="
              padding:1rem 1.5rem;border-bottom:1px solid var(--glass-border);
              display:flex;gap:1rem;align-items:flex-start;cursor:pointer;
              transition:background var(--transition-fast);
            " onmouseover="this.style.background='var(--glass-bg-hover)'" onmouseout="this.style.background=''">
              <div style="width:36px;height:36px;border-radius:var(--radius-md);background:var(--gold-muted);
                display:flex;align-items:center;justify-content:center;color:var(--gold);flex-shrink:0;">
                <i class="fas ${n.type === 'low_stock' ? 'fa-exclamation-triangle' : n.type === 'new_order' ? 'fa-shopping-bag' : 'fa-bell'}"></i>
              </div>
              <div style="flex:1;min-width:0;">
                <div style="font-weight:600;color:var(--white);font-size:0.875rem;margin-bottom:2px;">${n.title}</div>
                <div style="font-size:0.8125rem;color:var(--gray);line-height:1.5;">${n.message}</div>
                <div style="font-size:0.75rem;color:var(--gray-2);margin-top:4px;">${Utils.timeAgo(n.created_at)}</div>
              </div>
              <div style="width:8px;height:8px;border-radius:50%;background:var(--gold);flex-shrink:0;margin-top:4px;"></div>
            </div>
          `).join('') : `
            <div style="padding:3rem;text-align:center;color:var(--gray);">
              <i class="fas fa-bell-slash" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3;"></i>
              No new notifications
            </div>
          `}
        </div>
        ${notifications.length ? `
          <div style="padding:1rem 1.5rem;border-top:1px solid var(--glass-border);text-align:center;">
            <a href="#" style="font-size:0.875rem;color:var(--gold);">View all notifications</a>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ── Page Wrapper ──────────────────────────────────────────
  function pageWrapper(role, activePage, title, breadcrumbs, content) {
    return `
      <div class="app-container">
        ${renderSidebar(role, activePage)}
        <div class="main-content" id="main-content">
          ${renderTopbar(title, breadcrumbs)}
          <div class="content-wrapper">
            <div class="container-fluid page-enter">
              ${content}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ── Order Status Timeline ─────────────────────────────────
  function orderTimeline(status) {
    const steps = ['pending', 'processing', 'printing', 'ready', 'completed'];
    const currentIdx = steps.indexOf(status);

    return `
      <div style="display:flex;align-items:center;gap:0;margin:1.5rem 0;">
        ${steps.map((step, i) => `
          <div style="display:flex;align-items:center;flex:1;">
            <div style="display:flex;flex-direction:column;align-items:center;gap:0.5rem;flex:1;">
              <div style="
                width:36px;height:36px;border-radius:50%;
                background:${i <= currentIdx ? 'var(--gold)' : 'var(--black-4)'};
                border:2px solid ${i <= currentIdx ? 'var(--gold)' : 'var(--glass-border)'};
                display:flex;align-items:center;justify-content:center;
                color:${i <= currentIdx ? 'var(--black)' : 'var(--gray)'};
                font-size:0.875rem;font-weight:700;
                transition:all 0.3s ease;
              ">
                ${i < currentIdx ? '<i class="fas fa-check"></i>' : i + 1}
              </div>
              <div style="font-size:0.75rem;color:${i <= currentIdx ? 'var(--gold)' : 'var(--gray)'};text-align:center;text-transform:capitalize;">
                ${step}
              </div>
            </div>
            ${i < steps.length - 1 ? `
              <div style="
                flex:1;height:2px;
                background:${i < currentIdx ? 'var(--gold)' : 'var(--glass-border)'};
                margin-bottom:1.5rem;
              "></div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  // ── Product Card (for shop/client) ────────────────────────
  function productCard(product, showAddToCart = false) {
    const category = DB.categories.findById(product.category_id);
    return `
      <div class="product-card hover-lift" data-product-id="${product.id}">
        <div class="product-image">
          ${product.image ? `<img src="${product.image}" alt="${product.name}">` : `<i class="fas fa-tshirt"></i>`}
        </div>
        <div class="product-info">
          <div style="font-size:0.75rem;color:var(--gold);margin-bottom:4px;">${category?.name || ''}</div>
          <div class="product-name">${product.name}</div>
          <div class="product-price">${Utils.formatCurrency(product.price)}</div>
          ${showAddToCart ? `
            <button class="btn btn-primary btn-sm btn-block mt-md add-to-cart-btn" data-id="${product.id}" style="margin-top:0.75rem;">
              <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ── Branch Card ───────────────────────────────────────────
  function branchCard(branch) {
    return `
      <div class="card hover-lift">
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1rem;">
            <div style="width:48px;height:48px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
              border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:1.25rem;">
              <i class="fas fa-store"></i>
            </div>
            ${Utils.statusBadge(branch.status)}
          </div>
          <h4 style="color:var(--white);margin-bottom:0.5rem;">${branch.name}</h4>
          <p style="color:var(--gray);font-size:0.875rem;margin-bottom:1rem;">${branch.address}</p>
          <div style="display:flex;flex-direction:column;gap:0.5rem;">
            <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.875rem;color:var(--white-3);">
              <i class="fas fa-user" style="color:var(--gold);width:16px;"></i> ${branch.manager}
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.875rem;color:var(--white-3);">
              <i class="fas fa-phone" style="color:var(--gold);width:16px;"></i> ${branch.contact}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ── Inventory Row ─────────────────────────────────────────
  function inventoryRow(inv, product, branch) {
    const pct = Math.round((inv.quantity / inv.max_stock) * 100);
    const isLow = inv.quantity <= inv.min_stock;
    return `
      <tr>
        <td data-label="Product">${product?.name || '—'}</td>
        <td data-label="Branch">${branch?.name || '—'}</td>
        <td data-label="Stock">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <span style="font-weight:700;color:${isLow ? 'var(--danger)' : 'var(--white)'};">${inv.quantity}</span>
            <div class="progress" style="width:80px;">
              <div class="progress-bar ${isLow ? 'danger' : ''}" style="width:${pct}%"></div>
            </div>
          </div>
        </td>
        <td data-label="Min">${inv.min_stock}</td>
        <td data-label="Max">${inv.max_stock}</td>
        <td data-label="Status">${isLow ? Utils.statusBadge('low') : Utils.statusBadge('active')}</td>
        <td data-label="Updated">${Utils.timeAgo(inv.last_updated)}</td>
        <td data-label="Actions">
          <div class="td-actions">
            <button class="action-btn edit" data-action="update-stock" data-id="${inv.id}" title="Update Stock">
              <i class="fas fa-edit"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  return {
    renderSidebar, renderTopbar, pageWrapper,
    statCard, dataTable, emptyState, loadingState,
    renderNotificationPanel, orderTimeline,
    productCard, branchCard, inventoryRow,
    getNavItems,
  };
})();
