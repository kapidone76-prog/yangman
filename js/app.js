/**
 * app.js - Main Application Router
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const App = (() => {
  let currentPage = 'landing';

  function init() {
    // Apply saved theme before anything renders
    applyTheme();

    DB.seed();
    if (Auth.isLoggedIn()) {
      const user = Auth.currentUser();
      navigate(getDefaultPage(user.role));
    } else {
      navigate('landing');
    }
    setupGlobalListeners();
  }

  function navigate(page) {
    currentPage = page;
    render();
  }

  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    if (currentPage === 'landing') {
      app.innerHTML = Landing.render();
      setTimeout(() => Landing.init(), 50);
      return;
    }
    if (currentPage === 'login') { app.innerHTML = renderLoginPage(); initLoginPage(); return; }
    if (currentPage === 'register') { app.innerHTML = renderRegisterPage(); initRegisterPage(); return; }
    if (currentPage === 'forgot-password') { app.innerHTML = renderForgotPage(); initForgotPage(); return; }

    if (!Auth.isLoggedIn()) { navigate('login'); return; }

    const user = Auth.currentUser();
    if (user.role === 'admin') renderAdminPage(currentPage);
    else if (user.role === 'staff') renderStaffPage(currentPage);
    else if (user.role === 'cashier') renderCashierPage(currentPage);
    else renderClientPage(currentPage);
  }

  function renderAdminPage(page) {
    const app = document.getElementById('app');
    const pages = {
      dashboard: { title: 'Dashboard', bc: [], fn: () => Admin.renderDashboard() },
      users: { title: 'User Management', bc: ['Management','Users'], fn: () => Admin.renderUsers() },
      branches: { title: 'Branch Management', bc: ['Management','Branches'], fn: () => Admin.renderBranches() },
      products: { title: 'Products', bc: ['Management','Products'], fn: () => Admin.renderProducts() },
      categories: { title: 'Categories', bc: ['Management','Categories'], fn: () => Admin.renderCategories() },
      inventory: { title: 'Inventory', bc: ['Management','Inventory'], fn: () => Admin.renderInventory() },
      orders: { title: 'Orders', bc: ['Operations','Orders'], fn: () => Admin.renderOrders() },
      custom_orders: { title: 'Custom Orders', bc: ['Operations','Custom Orders'], fn: () => Admin.renderCustomOrders() },
      sales: { title: 'Sales', bc: ['Operations','Sales'], fn: () => Admin.renderSales() },
      reports: { title: 'Reports', bc: ['Operations','Reports'], fn: () => Admin.renderReports() },
      analytics: { title: 'Analytics', bc: ['Analytics'], fn: () => Admin.renderAnalytics() },
      audit_logs: { title: 'Audit Logs', bc: ['System','Audit Logs'], fn: () => Admin.renderAuditLogs() },
      settings: { title: 'Settings', bc: ['System','Settings'], fn: () => Admin.renderSettings() },
    };
    const p = pages[page] || pages.dashboard;
    app.innerHTML = Components.pageWrapper('admin', page, p.title, p.bc, p.fn());
    Admin.init(page);
  }

  function renderStaffPage(page) {
    const app = document.getElementById('app');
    const pages = {
      dashboard: { title: 'Dashboard', bc: [], fn: () => Staff.renderDashboard() },
      orders: { title: 'Orders', bc: ['Operations','Orders'], fn: () => Staff.renderOrders() },
      custom_orders: { title: 'Custom Orders', bc: ['Operations','Custom Orders'], fn: () => Staff.renderCustomOrders() },
      production: { title: 'Production', bc: ['Operations','Production'], fn: () => Staff.renderProduction() },
      inventory: { title: 'Inventory', bc: ['Inventory'], fn: () => Staff.renderInventory() },
      raw_materials: { title: 'Raw Materials', bc: ['Inventory','Raw Materials'], fn: () => Staff.renderRawMaterials() },
    };
    const p = pages[page] || pages.dashboard;
    app.innerHTML = Components.pageWrapper('staff', page, p.title, p.bc, p.fn());
    Staff.init(page);
  }

  function renderCashierPage(page) {
    const app = document.getElementById('app');
    const pages = {
      pos: { title: 'Point of Sale', bc: [], fn: () => Cashier.renderPOS() },
      transactions: { title: 'Transactions', bc: ['Transactions'], fn: () => Cashier.renderTransactions() },
      sales_report: { title: 'Sales Report', bc: ['Reports','Sales'], fn: () => Cashier.renderSalesReport() },
    };
    const p = pages[page] || pages.pos;
    app.innerHTML = Components.pageWrapper('cashier', page, p.title, p.bc, p.fn());
    Cashier.init(page);
  }

  function renderClientPage(page) {
    const app = document.getElementById('app');
    const pages = {
      shop: { title: 'Shop', bc: [], fn: () => Client.renderShop() },
      custom_order: { title: 'Custom Order', bc: ['Shop','Custom Order'], fn: () => Client.renderCustomOrder() },
      my_orders: { title: 'My Orders', bc: ['My Account','Orders'], fn: () => Client.renderMyOrders() },
      profile: { title: 'Profile', bc: ['My Account','Profile'], fn: () => Client.renderProfile() },
    };
    const p = pages[page] || pages.shop;
    app.innerHTML = Components.pageWrapper('client', page, p.title, p.bc, p.fn());
    Client.init(page);
  }

  function renderLoginPage() {
    return `<div class="auth-centered"><div class="auth-box">
      <div class="auth-logo" style="flex-direction:column;text-align:center;margin-bottom:2rem;">
        <div class="auth-logo-icon" style="margin:0 auto 0.75rem;">Y</div>
        <div class="auth-logo-text">Yangman</div>
      </div>
      <h2 class="auth-title" style="text-align:center;">Welcome Back</h2>
      <p class="auth-subtitle" style="text-align:center;">Sign in to your account</p>
      <form class="auth-form" id="login-form">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <div class="input-group"><i class="fas fa-envelope input-icon"></i>
            <input type="email" class="form-control" id="login-email" placeholder="you@example.com" required></div>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="input-group"><i class="fas fa-lock input-icon"></i>
            <input type="password" class="form-control" id="login-password" placeholder="Password" required>
            <i class="fas fa-eye input-suffix" id="toggle-pw"></i></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
          <label class="form-check"><input type="checkbox" class="form-check-input"><span class="form-check-label">Remember me</span></label>
          <a href="#" id="forgot-link" style="font-size:0.875rem;color:var(--gold);">Forgot password?</a>
        </div>
        <button type="submit" class="btn btn-primary btn-block btn-lg"><i class="fas fa-sign-in-alt"></i> Sign In</button>
      </form>
      <div class="auth-footer">Don't have an account? <a href="#" id="register-link">Create one</a></div>
      <div style="margin-top:1.5rem;padding:1rem;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:var(--radius-md);font-size:0.8125rem;color:var(--gray);">
        <strong style="color:var(--gold);">Demo Accounts:</strong><br>
        Admin: admin@yangman.com / admin123<br>
        Staff: staff@yangman.com / staff123<br>
        Cashier: cashier@yangman.com / cashier123<br>
        Client: client@yangman.com / client123
      </div>
    </div></div>`;
  }

  function initLoginPage() {
    const togglePw = document.getElementById('toggle-pw');
    const pwInput = document.getElementById('login-password');
    if (togglePw) togglePw.addEventListener('click', () => {
      pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
      togglePw.className = pwInput.type === 'password' ? 'fas fa-eye input-suffix' : 'fas fa-eye-slash input-suffix';
    });

    const form = document.getElementById('login-form');
    if (!form) return;

    // Use onsubmit to prevent duplicate listeners on re-render
    form.onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;

      if (!email || !password) {
        Utils.toast('Please enter your email and password', 'danger');
        return;
      }

      const result = Auth.login(email, password);
      if (result.success) {
        Utils.toast('Login successful! Welcome back.', 'success');
        setTimeout(() => navigate(getDefaultPage(result.user.role)), 600);
      } else {
        Utils.toast(result.message, 'danger');
      }
    };

    document.getElementById('register-link')?.addEventListener('click', (e) => { e.preventDefault(); navigate('register'); });
    document.getElementById('forgot-link')?.addEventListener('click', (e) => { e.preventDefault(); navigate('forgot-password'); });
  }

  function initRegisterPage() {
    const form = document.getElementById('register-form');
    if (!form) return;

    // Use onsubmit to prevent duplicate listeners
    form.onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const password = document.getElementById('reg-password').value;
      const confirm = document.getElementById('reg-confirm').value;

      if (!name || !email || !password) {
        Utils.toast('Please fill in all required fields', 'danger');
        return;
      }
      if (password !== confirm) {
        Utils.toast('Passwords do not match', 'danger');
        return;
      }
      if (password.length < 6) {
        Utils.toast('Password must be at least 6 characters', 'danger');
        return;
      }

      const result = Auth.register({ name, email, phone, password });
      if (result.success) {
        Utils.toast('Account created! Please sign in.', 'success');
        setTimeout(() => navigate('login'), 1000);
      } else {
        Utils.toast(result.message, 'danger');
      }
    };

    document.getElementById('login-link')?.addEventListener('click', (e) => { e.preventDefault(); navigate('login'); });
  }

  function renderRegisterPage() {
    return `<div class="auth-centered"><div class="auth-box">
      <div class="auth-logo" style="flex-direction:column;text-align:center;margin-bottom:2rem;">
        <div class="auth-logo-icon" style="margin:0 auto 0.75rem;">Y</div>
        <div class="auth-logo-text">Yangman</div>
      </div>
      <h2 class="auth-title" style="text-align:center;">Create Account</h2>
      <p class="auth-subtitle" style="text-align:center;">Join Yangman's online platform</p>
      <form class="auth-form" id="register-form">
        <div class="form-group">
          <label class="form-label">Full Name <span class="required">*</span></label>
          <div class="input-group"><i class="fas fa-user input-icon"></i>
            <input type="text" class="form-control" id="reg-name" placeholder="Juan Dela Cruz" required></div>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address <span class="required">*</span></label>
          <div class="input-group"><i class="fas fa-envelope input-icon"></i>
            <input type="email" class="form-control" id="reg-email" placeholder="you@example.com" required></div>
        </div>
        <div class="form-group">
          <label class="form-label">Phone Number</label>
          <div class="input-group"><i class="fas fa-phone input-icon"></i>
            <input type="tel" class="form-control" id="reg-phone" placeholder="09171234567"></div>
        </div>
        <div class="form-group">
          <label class="form-label">Password <span class="required">*</span></label>
          <div class="input-group"><i class="fas fa-lock input-icon"></i>
            <input type="password" class="form-control" id="reg-password" placeholder="Min. 6 characters" required></div>
        </div>
        <div class="form-group">
          <label class="form-label">Confirm Password <span class="required">*</span></label>
          <div class="input-group"><i class="fas fa-lock input-icon"></i>
            <input type="password" class="form-control" id="reg-confirm" placeholder="Repeat password" required></div>
        </div>
        <button type="submit" class="btn btn-primary btn-block btn-lg">
          <i class="fas fa-user-plus"></i> Create Account
        </button>
      </form>
      <div class="auth-footer">Already have an account? <a href="#" id="login-link">Sign in</a></div>
    </div></div>`;
  }

  function renderForgotPage() {
    return `<div class="auth-centered"><div class="auth-box">
      <div class="auth-logo" style="flex-direction:column;text-align:center;margin-bottom:2rem;">
        <div class="auth-logo-icon" style="margin:0 auto 0.75rem;">Y</div>
        <div class="auth-logo-text">Yangman</div>
      </div>
      <h2 class="auth-title" style="text-align:center;">Reset Password</h2>
      <p class="auth-subtitle" style="text-align:center;">Enter your email to receive a reset code</p>
      <form class="auth-form" id="forgot-form">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <div class="input-group"><i class="fas fa-envelope input-icon"></i>
            <input type="email" class="form-control" id="forgot-email" placeholder="you@example.com" required></div>
        </div>
        <button type="submit" class="btn btn-primary btn-block btn-lg"><i class="fas fa-paper-plane"></i> Send Reset Code</button>
      </form>
      <div class="auth-footer"><a href="#" id="back-login">Back to Sign In</a></div>
    </div></div>`;
  }

  function initForgotPage() {
    document.getElementById('forgot-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('forgot-email').value;
      const result = Auth.requestPasswordReset(email);
      Utils.toast(result.message, result.success ? 'success' : 'danger');
    });
    document.getElementById('back-login')?.addEventListener('click', (e) => { e.preventDefault(); navigate('login'); });
  }

  function setupGlobalListeners() {
    document.addEventListener('click', (e) => {
      const navLink = e.target.closest('[data-page]');
      if (navLink && !navLink.closest('.dropdown-menu')) {
        e.preventDefault();
        navigate(navLink.dataset.page);
      }

      if (e.target.closest('#logout-btn')) {
        e.preventDefault();
        Utils.confirmDialog({
          title: 'Logout', message: 'Are you sure you want to logout?',
          type: 'warning', confirmText: 'Logout',
          onConfirm: () => { Auth.logout(); Utils.toast('Logged out', 'success'); navigate('landing'); }
        });
      }

      if (e.target.closest('#sidebar-toggle-btn')) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.toggle('mobile-open');
      }

      if (e.target.closest('#sidebar-overlay')) {
        document.getElementById('sidebar')?.classList.remove('mobile-open');
      }

      if (e.target.closest('#user-menu-btn')) {
        document.getElementById('user-dropdown')?.classList.toggle('open');
      }

      if (e.target.closest('#notifications-btn')) {
        toggleNotificationPanel();
      }

      // Theme toggle
      if (e.target.closest('#theme-toggle-btn')) {
        toggleTheme();
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
      }
      if (!e.target.closest('#notifications-btn') && !e.target.closest('#notification-panel')) {
        document.getElementById('notification-panel')?.remove();
      }
    });
  }

  function toggleNotificationPanel() {
    const existing = document.getElementById('notification-panel');
    if (existing) { existing.remove(); return; }
    document.body.insertAdjacentHTML('beforeend', Components.renderNotificationPanel());
    document.getElementById('mark-all-read')?.addEventListener('click', () => {
      DB.notifications.markAllRead(Auth.currentUser()?.id);
      Utils.toast('All notifications marked as read', 'success');
      document.getElementById('notification-panel')?.remove();
    });
  }

  // ── Theme Toggle ──────────────────────────────────────────
  function toggleTheme() {
    const html = document.documentElement;
    const isLight = html.getAttribute('data-theme') === 'light';
    const newTheme = isLight ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('yangman_theme', newTheme);

    // Update the toggle button icon
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = `<i class="fas ${newTheme === 'light' ? 'fa-moon' : 'fa-sun'}"></i>`;
      btn.title = newTheme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }

    Utils.toast(
      newTheme === 'light' ? '☀️ Light mode enabled' : '🌙 Dark mode enabled',
      'success'
    );
  }

  function applyTheme() {
    const saved = localStorage.getItem('yangman_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  }

  function getDefaultPage(role) {
    return { admin: 'dashboard', staff: 'dashboard', cashier: 'pos', client: 'shop' }[role] || 'dashboard';
  }

  return { init, navigate, toggleTheme, applyTheme };
})();

document.addEventListener('DOMContentLoaded', () => App.init());
