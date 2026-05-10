# Yangman Online Ordering & Shirt Canvasing with Inventory Management

**A premium, modern web-based management system for Yangman's Stores in Oriental Mindoro**

---

## 🌟 Overview

This is a complete multi-role web application designed for managing online shirt ordering, shirt customization requests, inventory tracking, sales transactions, and branch operations across multiple locations in Oriental Mindoro.

### Design Philosophy
- **Premium Aesthetic**: Luxury fashion brand-inspired UI with Deep Black, Crisp White, and Metallic Gold color scheme
- **Glassmorphism**: Modern glass-effect panels with backdrop blur
- **Responsive**: Mobile-first design that works on all devices
- **Professional**: SaaS dashboard quality with smooth animations

---

## 🎨 Color Palette

```css
--gold:        #C9A84C  /* Primary brand color */
--gold-light:  #E8C96A  /* Highlights */
--gold-dark:   #A07830  /* Shadows */
--black:       #0A0A0A  /* Background */
--black-2:     #111111  /* Panels */
--black-3:     #1A1A1A  /* Cards */
--white:       #FFFFFF  /* Text */
--white-2:     #F5F5F5  /* Secondary text */
```

---

## 👥 User Roles

### 1. **Admin**
- Full system access
- User management
- Branch management
- Product & inventory management
- Sales monitoring
- Reports & analytics
- Audit logs

### 2. **Staff**
- Order fulfillment
- Custom order processing
- Production tracking
- Inventory updates
- Raw materials management

### 3. **Cashier**
- Point of Sale (POS)
- Transaction processing
- Receipt generation
- Sales history
- Cash/GCash/Card payments

### 4. **Client/Customer**
- Browse products
- Place orders
- Submit custom shirt requests
- Track order status
- Manage profile
- View order history

---

## 📁 Project Structure

```
yangman-system/
├── index.html              # Main HTML entry point
├── css/
│   └── main.css           # Complete stylesheet (3,838 lines)
├── js/
│   ├── db.js              # LocalStorage database layer
│   ├── auth.js            # Authentication & session management
│   ├── utils.js           # Utility functions
│   ├── components.js      # Reusable UI components
│   ├── landing.js         # Landing page module
│   ├── admin.js           # Admin dashboard module
│   ├── staff.js           # Staff dashboard module
│   ├── cashier.js         # Cashier/POS module
│   ├── client.js          # Client dashboard module
│   └── app.js             # Main application router
└── README.md              # This file
```

---

## 🗄️ Database Schema

The system uses **localStorage** for data persistence with the following tables:

### Core Tables
- **users** - User accounts (admin, staff, cashier, client)
- **roles** - Role definitions and permissions
- **branches** - Store locations (Calapan, Naujan, Pinamalayan)

### Product & Inventory
- **categories** - Product categories
- **products** - Shirt products with pricing, SKU, sizes, colors
- **inventory** - Stock levels per product per branch
- **raw_materials** - Fabric, ink, buttons, etc.

### Orders & Sales
- **orders** - Customer orders
- **order_items** - Line items for each order
- **custom_orders** - Custom shirt canvasing requests
- **sales** - POS transactions
- **payments** - Payment records

### System
- **audit_logs** - System activity tracking
- **notifications** - User notifications

---

## 🚀 Features

### 🛒 Online Ordering
- Browse product catalog
- Add to cart
- Select sizes and colors
- Real-time stock checking
- Order tracking

### 🎨 Shirt Customization
- Upload design images
- Specify print placement
- Text requests
- Size breakdown
- Color preferences
- Production workflow tracking

### 📦 Inventory Management
- Multi-branch stock tracking
- Real-time updates
- Low stock alerts
- Automatic deduction on sales
- Raw materials tracking

### 💰 Point of Sale (POS)
- Product scanner/search
- Shopping cart
- Multiple payment methods (Cash, GCash, Card)
- Discount system
- Receipt generation
- Change calculation

### 📊 Analytics & Reports
- Revenue charts
- Sales statistics
- Order analytics
- Top products
- Branch performance
- Exportable reports (CSV)

### 🔐 Security
- Role-based access control
- Session management
- Audit logging
- Password protection

---

## 🎯 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- No server required (runs entirely in browser)

### Installation

1. **Clone or download** this repository

2. **Open `index.html`** in your web browser

3. **Seed data** will be automatically loaded on first run

### Default Accounts

```
Admin:
  Email: admin@yangman.com
  Password: admin123

Staff:
  Email: staff@yangman.com
  Password: staff123

Cashier:
  Email: cashier@yangman.com
  Password: cashier123

Client:
  Email: client@yangman.com
  Password: client123
```

---

## 📚 Module Documentation

### `DB` (db.js)
Database abstraction layer using localStorage.

**Key Methods:**
```javascript
DB.users.getAll()
DB.users.findByEmail(email)
DB.products.getActive()
DB.inventory.getLowStock()
DB.orders.byStatus(status)
DB.sales.getTodayTotal(branchId)
DB.analytics.totalRevenue()
```

### `Auth` (auth.js)
Authentication and session management.

**Key Methods:**
```javascript
Auth.login(email, password)
Auth.register(data)
Auth.logout()
Auth.currentUser()
Auth.hasRole(role)
Auth.hasPermission(permission)
```

### `Utils` (utils.js)
Utility functions for formatting, validation, DOM manipulation.

**Key Methods:**
```javascript
Utils.formatCurrency(amount)
Utils.formatDate(dateStr)
Utils.toast(message, type)
Utils.showModal(id)
Utils.confirmDialog(options)
Utils.validateForm(fields)
Utils.exportCSV(data, filename)
```

### `Components` (components.js)
Reusable UI components.

**Key Methods:**
```javascript
Components.renderSidebar(role, activePage)
Components.renderTopbar(title, breadcrumbs)
Components.statCard(options)
Components.dataTable(options)
Components.productCard(product)
```

---

## 🎨 CSS Architecture

The stylesheet is organized into 15 major sections:

1. **CSS Variables & Reset** - Color palette, spacing, typography
2. **Typography** - Headings, text utilities
3. **Layout** - Sidebar, main content, topbar
4. **Landing Page** - Hero, features, testimonials
5. **Auth Pages** - Login, register, forgot password
6. **Dashboard Cards** - Stat cards, content cards
7. **Tables** - Data tables with sort, search, pagination
8. **Forms** - Inputs, selects, checkboxes, file upload
9. **Buttons** - Primary, secondary, outline, sizes
10. **Modals** - Overlays, dialogs, drawers
11. **Toast Notifications** - Success, error, warning, info
12. **Charts** - Chart containers, legends
13. **POS Styles** - Product grid, cart, checkout
14. **Animations** - Keyframes, transitions, loading states
15. **Responsive** - Mobile, tablet, desktop breakpoints

---

## 📱 Responsive Breakpoints

```css
/* Desktop */
@media (min-width: 1281px) { ... }

/* Tablet Landscape */
@media (max-width: 1280px) { ... }

/* Tablet Portrait */
@media (max-width: 768px) { ... }

/* Mobile */
@media (max-width: 480px) { ... }
```

---

## 🔧 Customization

### Changing Colors

Edit CSS variables in `css/main.css`:

```css
:root {
  --gold: #YOUR_COLOR;
  --black: #YOUR_COLOR;
  /* ... */
}
```

### Adding New Products

Use the Admin dashboard or directly via console:

```javascript
DB.products.create({
  name: 'New Shirt',
  category_id: 1,
  price: 250,
  cost: 120,
  sku: 'NEW-001',
  sizes: ['S','M','L','XL'],
  colors: ['White','Black'],
  status: 'active'
});
```

### Adding New Branches

```javascript
DB.branches.create({
  name: 'New Branch',
  address: 'Location',
  contact: '09171234567',
  manager: 'Manager Name',
  status: 'active'
});
```

---

## 🛠️ Development

### File Structure

Each module follows this pattern:

```javascript
const ModuleName = (() => {
  // Private functions
  function _privateHelper() { ... }
  
  // Public functions
  function publicMethod() { ... }
  
  // Return public API
  return { publicMethod };
})();
```

### Adding New Features

1. **Add database table** in `db.js`
2. **Create UI components** in respective module
3. **Add navigation** in `components.js`
4. **Update router** in `app.js`

---

## 📊 Charts

The system uses **Chart.js** for data visualization:

- Line charts for revenue trends
- Bar charts for sales comparison
- Donut charts for order status
- Sparklines for quick metrics

**Chart Configuration:**
```javascript
Utils.getChartDefaults() // Returns dark theme config
```

---

## 🔒 Security Notes

⚠️ **Important**: This is a demo/prototype system using localStorage.

**For production use:**
- Implement server-side authentication
- Use proper password hashing (bcrypt)
- Add HTTPS/SSL
- Implement CSRF protection
- Use a real database (MySQL, PostgreSQL)
- Add input sanitization
- Implement rate limiting

---

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📝 License

This project is created for educational and demonstration purposes.

---

## 👨‍💻 Development Status

### ✅ Completed
- [x] Complete CSS stylesheet (3,838 lines)
- [x] Database layer (db.js)
- [x] Authentication system (auth.js)
- [x] Utility functions (utils.js)
- [x] UI Components (components.js)
- [x] Landing page (landing.js)
- [x] Project structure
- [x] Seed data

### 🚧 To Complete
- [ ] Admin module (admin.js) - Dashboard, user management, products, inventory, orders, reports
- [ ] Staff module (staff.js) - Order fulfillment, production tracking
- [ ] Cashier module (cashier.js) - POS system, transactions
- [ ] Client module (client.js) - Shop, custom orders, profile
- [ ] App router (app.js) - Navigation, page rendering

---

## 📖 Module Implementation Guide

### Admin Module (admin.js)

Should include:
```javascript
const Admin = (() => {
  function renderDashboard() { /* Stats, charts, recent activity */ }
  function renderUsers() { /* User management table */ }
  function renderBranches() { /* Branch cards */ }
  function renderProducts() { /* Product management */ }
  function renderInventory() { /* Stock levels */ }
  function renderOrders() { /* Order management */ }
  function renderCustomOrders() { /* Custom requests */ }
  function renderSales() { /* Transaction history */ }
  function renderReports() { /* Analytics & exports */ }
  function renderAuditLogs() { /* System logs */ }
  function renderSettings() { /* System settings */ }
  function renderAnalytics() { /* Charts & metrics */ }
  function renderCategories() { /* Category management */ }
  function init(page) { /* Initialize page */ }
  function initCharts() { /* Setup Chart.js */ }
  
  return { renderDashboard, renderUsers, renderBranches, renderProducts, 
           renderInventory, renderOrders, renderCustomOrders, renderSales, 
           renderReports, renderAuditLogs, renderSettings, renderAnalytics, 
           renderCategories, init, initCharts };
})();
```

### Staff Module (staff.js)

Should include:
```javascript
const Staff = (() => {
  function renderDashboard() { /* Staff overview */ }
  function renderOrders() { /* Pending orders */ }
  function renderCustomOrders() { /* Custom requests */ }
  function renderProduction() { /* Production queue */ }
  function renderInventory() { /* Stock management */ }
  function renderRawMaterials() { /* Materials tracking */ }
  function init(page) { /* Initialize */ }
  
  return { renderDashboard, renderOrders, renderCustomOrders, 
           renderProduction, renderInventory, renderRawMaterials, init };
})();
```

### Cashier Module (cashier.js)

Should include:
```javascript
const Cashier = (() => {
  function renderPOS() { /* Point of sale interface */ }
  function renderTransactions() { /* Transaction history */ }
  function renderSalesReport() { /* Daily/weekly reports */ }
  function init(page) { /* Initialize */ }
  
  return { renderPOS, renderTransactions, renderSalesReport, init };
})();
```

### Client Module (client.js)

Should include:
```javascript
const Client = (() => {
  function renderShop() { /* Product catalog */ }
  function renderCustomOrder() { /* Custom shirt form */ }
  function renderMyOrders() { /* Order history */ }
  function renderProfile() { /* User profile */ }
  function init(page) { /* Initialize */ }
  
  return { renderShop, renderCustomOrder, renderMyOrders, renderProfile, init };
})();
```

### App Router (app.js)

Should include:
```javascript
const App = (() => {
  function init() { /* Initialize app */ }
  function navigate(page) { /* Route to page */ }
  function render() { /* Render current page */ }
  function checkAuth() { /* Verify session */ }
  
  return { init, navigate };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  DB.seed(); // Load seed data
  App.init(); // Start app
});
```

---

## 🎯 Implementation Checklist

### Admin Module
- [ ] Dashboard with 4 stat cards
- [ ] Revenue line chart (Chart.js)
- [ ] Order status donut chart
- [ ] Recent orders table
- [ ] User management CRUD
- [ ] Branch management CRUD
- [ ] Product management CRUD
- [ ] Inventory management with low stock alerts
- [ ] Order management with status updates
- [ ] Custom order approval workflow
- [ ] Sales transaction history
- [ ] Reports with date range and export
- [ ] Audit logs table
- [ ] System settings form
- [ ] Analytics page with multiple charts
- [ ] Category management CRUD

### Staff Module
- [ ] Dashboard with pending orders count
- [ ] Order fulfillment interface
- [ ] Custom order processing
- [ ] Production queue with status updates
- [ ] Inventory stock updates
- [ ] Raw materials tracking
- [ ] Low stock notifications

### Cashier Module
- [ ] POS product grid
- [ ] Shopping cart with add/remove
- [ ] Quantity controls
- [ ] Payment method selection (Cash/GCash/Card)
- [ ] Discount input
- [ ] Total calculation
- [ ] Change calculation
- [ ] Receipt generation
- [ ] Transaction history
- [ ] Daily sales report

### Client Module
- [ ] Product catalog with categories
- [ ] Product detail view
- [ ] Add to cart functionality
- [ ] Custom order form with:
  - [ ] Design upload
  - [ ] Text input
  - [ ] Size breakdown
  - [ ] Color selection
  - [ ] Placement instructions
- [ ] Order history with status tracking
- [ ] Order detail view
- [ ] Profile management
- [ ] Password change

### App Router
- [ ] Route handling
- [ ] Authentication check
- [ ] Role-based page access
- [ ] Page rendering
- [ ] Navigation event listeners
- [ ] Session management
- [ ] Logout functionality

---

## 🎨 UI Components Reference

### Stat Card
```javascript
Components.statCard({
  icon: 'fa-dollar-sign',
  iconClass: 'gold',
  label: 'Total Revenue',
  value: 48250,
  trend: 12.5,
  trendDir: 'up',
  prefix: '₱'
})
```

### Data Table
```javascript
Components.dataTable({
  id: 'users-table',
  columns: [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role', render: (val) => Utils.capitalize(val) }
  ],
  data: DB.users.getAll(),
  actions: true,
  searchable: true,
  paginated: true,
  perPage: 10
})
```

### Toast Notification
```javascript
Utils.toast('Order created successfully!', 'success');
Utils.toast('Error processing payment', 'danger');
Utils.toast('Low stock alert', 'warning');
```

### Confirm Dialog
```javascript
Utils.confirmDialog({
  title: 'Delete User?',
  message: 'This action cannot be undone.',
  type: 'danger',
  confirmText: 'Delete',
  onConfirm: () => {
    DB.users.remove(userId);
    Utils.toast('User deleted', 'success');
  }
});
```

### Modal
```javascript
Utils.createModal({
  id: 'add-product-modal',
  title: 'Add New Product',
  icon: 'fa-plus',
  size: 'modal-lg',
  body: `<form id="product-form">...</form>`,
  footer: `
    <button class="btn btn-secondary" data-close="add-product-modal">Cancel</button>
    <button class="btn btn-primary" id="save-product-btn">Save Product</button>
  `
});
```

---

## 📈 Chart.js Integration

### Revenue Chart Example
```javascript
const ctx = document.getElementById('revenue-chart').getContext('2d');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Revenue',
      data: [5200, 6800, 5900, 8100, 7200, 9500, 8300],
      borderColor: '#C9A84C',
      backgroundColor: 'rgba(201, 168, 76, 0.1)',
      tension: 0.4
    }]
  },
  options: Utils.getChartDefaults()
});
```

---

## 🔍 Search & Filter Examples

### Product Search
```javascript
const products = DB.products.getAll();
const query = 'shirt';
const filtered = Utils.searchFilter(products, query, ['name', 'sku', 'description']);
```

### Order Filter by Status
```javascript
const orders = DB.orders.byStatus('pending');
```

### Inventory Low Stock
```javascript
const lowStock = DB.inventory.getLowStock();
```

---

## 💾 Data Export

### Export to CSV
```javascript
const data = DB.sales.getAll().map(s => ({
  'Transaction #': s.transaction_number,
  'Date': Utils.formatDate(s.created_at),
  'Cashier': s.cashier_name,
  'Total': s.total,
  'Payment': s.payment_method
}));

Utils.exportCSV(data, 'sales-report.csv');
```

---

## 🎓 Learning Resources

### Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling (Glassmorphism, Animations)
- **JavaScript (ES6+)** - Logic
- **Chart.js** - Data visualization
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Inter, Playfair Display)

### Key Concepts
- Module pattern
- LocalStorage API
- Event delegation
- Intersection Observer
- CSS Grid & Flexbox
- Responsive design
- Role-based access control

---

## 🐛 Troubleshooting

### Data Not Persisting
- Check browser localStorage quota
- Clear localStorage: `localStorage.clear()`
- Re-seed data: `DB.seed()`

### Charts Not Rendering
- Ensure Chart.js is loaded
- Check canvas element exists
- Verify data format

### Login Issues
- Use default credentials
- Check console for errors
- Clear session: `sessionStorage.clear()`

---

## 📞 Support

For questions or issues:
1. Check this README
2. Review module documentation
3. Inspect browser console for errors
4. Check localStorage data: `localStorage`

---

## 🎉 Acknowledgments

Built with modern web technologies and best practices for a premium user experience.

**Design Inspiration:**
- Luxury fashion e-commerce sites
- Modern SaaS dashboards
- Premium admin templates

---

## 📅 Version History

### v1.0.0 (Current)
- Initial release
- Complete CSS framework
- Database layer
- Authentication system
- Landing page
- Core utilities and components

---

**Made with ❤️ for Yangman's Stores, Oriental Mindoro**
#   y a n g m a n 1 . 0  
 