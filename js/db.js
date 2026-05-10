/**
 * db.js — In-browser database using localStorage
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const DB = (() => {
  const PREFIX = 'yangman_';

  // ── Helpers ──────────────────────────────────────────────
  const key = (table) => PREFIX + table;

  function getAll(table) {
    try {
      return JSON.parse(localStorage.getItem(key(table))) || [];
    } catch { return []; }
  }

  function saveAll(table, data) {
    localStorage.setItem(key(table), JSON.stringify(data));
  }

  function nextId(table) {
    const rows = getAll(table);
    return rows.length ? Math.max(...rows.map(r => r.id || 0)) + 1 : 1;
  }

  function now() { return new Date().toISOString(); }

  // ── Generic CRUD ─────────────────────────────────────────
  function insert(table, record) {
    const rows = getAll(table);
    const newRecord = { ...record, id: nextId(table), created_at: now(), updated_at: now() };
    rows.push(newRecord);
    saveAll(table, rows);
    return newRecord;
  }

  function update(table, id, changes) {
    const rows = getAll(table);
    const idx = rows.findIndex(r => r.id === id);
    if (idx === -1) return null;
    rows[idx] = { ...rows[idx], ...changes, updated_at: now() };
    saveAll(table, rows);
    return rows[idx];
  }

  function remove(table, id) {
    const rows = getAll(table).filter(r => r.id !== id);
    saveAll(table, rows);
  }

  function findById(table, id) {
    return getAll(table).find(r => r.id === id) || null;
  }

  function findWhere(table, predicate) {
    return getAll(table).filter(predicate);
  }

  function findOne(table, predicate) {
    return getAll(table).find(predicate) || null;
  }

  // ── Seed Data ─────────────────────────────────────────────
  function seed() {
    if (localStorage.getItem(PREFIX + 'seeded')) return;

    // Roles
    saveAll('roles', [
      { id: 1, name: 'admin',    label: 'Administrator', permissions: ['all'] },
      { id: 2, name: 'staff',    label: 'Staff',         permissions: ['orders','inventory','production'] },
      { id: 3, name: 'cashier',  label: 'Cashier',       permissions: ['pos','sales','receipts'] },
      { id: 4, name: 'client',   label: 'Client',        permissions: ['browse','order','track'] },
    ]);

    // Branches
    saveAll('branches', [
      { id: 1, name: 'Main Branch',   address: 'Calapan City, Oriental Mindoro', contact: '09171234567', manager: 'Juan Dela Cruz', status: 'active', created_at: now() },
      { id: 2, name: 'Naujan Branch', address: 'Naujan, Oriental Mindoro',       contact: '09181234567', manager: 'Maria Santos',   status: 'active', created_at: now() },
      { id: 3, name: 'Pinamalayan Branch', address: 'Pinamalayan, Oriental Mindoro', contact: '09191234567', manager: 'Pedro Reyes', status: 'active', created_at: now() },
    ]);

    // Users (passwords are plain for demo; in production use hashing)
    saveAll('users', [
      { id: 1, name: 'Admin User',    email: 'admin@yangman.com',   password: 'admin123',   role: 'admin',   branch_id: 1, status: 'active', avatar: null, phone: '09171111111', created_at: now() },
      { id: 2, name: 'Staff Member',  email: 'staff@yangman.com',   password: 'staff123',   role: 'staff',   branch_id: 1, status: 'active', avatar: null, phone: '09172222222', created_at: now() },
      { id: 3, name: 'Cashier One',   email: 'cashier@yangman.com', password: 'cashier123', role: 'cashier', branch_id: 1, status: 'active', avatar: null, phone: '09173333333', created_at: now() },
      { id: 4, name: 'Juan Customer', email: 'client@yangman.com',  password: 'client123',  role: 'client',  branch_id: null, status: 'active', avatar: null, phone: '09174444444', created_at: now() },
    ]);

    // Product Categories
    saveAll('categories', [
      { id: 1, name: 'Plain Shirts',      description: 'Basic plain shirts',         status: 'active', created_at: now() },
      { id: 2, name: 'Printed Shirts',    description: 'Pre-printed design shirts',  status: 'active', created_at: now() },
      { id: 3, name: 'Custom Shirts',     description: 'Customized / canvased shirts', status: 'active', created_at: now() },
      { id: 4, name: 'Polo Shirts',       description: 'Polo collar shirts',         status: 'active', created_at: now() },
      { id: 5, name: 'Accessories',       description: 'Caps, bags, and more',       status: 'active', created_at: now() },
    ]);

    // Products
    saveAll('products', [
      { id: 1,  name: 'Classic White Tee',    category_id: 1, price: 150, cost: 80,  sku: 'PLN-001', sizes: ['XS','S','M','L','XL','XXL'], colors: ['White','Black','Gray'], image: null, status: 'active', description: 'Premium cotton plain white t-shirt', created_at: now() },
      { id: 2,  name: 'Black Essential Tee',  category_id: 1, price: 150, cost: 80,  sku: 'PLN-002', sizes: ['XS','S','M','L','XL','XXL'], colors: ['Black','Navy','Maroon'], image: null, status: 'active', description: 'Premium cotton plain black t-shirt', created_at: now() },
      { id: 3,  name: 'Yangman Logo Shirt',   category_id: 2, price: 280, cost: 140, sku: 'PRT-001', sizes: ['S','M','L','XL','XXL'], colors: ['White','Black'], image: null, status: 'active', description: 'Official Yangman branded shirt', created_at: now() },
      { id: 4,  name: 'Oriental Mindoro Tee', category_id: 2, price: 320, cost: 160, sku: 'PRT-002', sizes: ['S','M','L','XL'], colors: ['White','Beige'], image: null, status: 'active', description: 'Oriental Mindoro themed printed shirt', created_at: now() },
      { id: 5,  name: 'Custom Print Shirt',   category_id: 3, price: 450, cost: 200, sku: 'CST-001', sizes: ['XS','S','M','L','XL','XXL','XXXL'], colors: ['Any'], image: null, status: 'active', description: 'Fully customizable shirt with your design', created_at: now() },
      { id: 6,  name: 'Corporate Polo',       category_id: 4, price: 380, cost: 190, sku: 'POL-001', sizes: ['S','M','L','XL','XXL'], colors: ['White','Navy','Black','Gray'], image: null, status: 'active', description: 'Professional corporate polo shirt', created_at: now() },
      { id: 7,  name: 'Sports Polo',          category_id: 4, price: 350, cost: 175, sku: 'POL-002', sizes: ['S','M','L','XL','XXL'], colors: ['White','Red','Blue','Green'], image: null, status: 'active', description: 'Breathable sports polo shirt', created_at: now() },
      { id: 8,  name: 'Snapback Cap',         category_id: 5, price: 220, cost: 100, sku: 'ACC-001', sizes: ['One Size'], colors: ['Black','White','Navy'], image: null, status: 'active', description: 'Adjustable snapback cap', created_at: now() },
      { id: 9,  name: 'Tote Bag',             category_id: 5, price: 180, cost: 80,  sku: 'ACC-002', sizes: ['One Size'], colors: ['Natural','Black'], image: null, status: 'active', description: 'Canvas tote bag', created_at: now() },
      { id: 10, name: 'Sublimation Shirt',    category_id: 3, price: 520, cost: 250, sku: 'CST-002', sizes: ['S','M','L','XL','XXL'], colors: ['Full Color'], image: null, status: 'active', description: 'Full sublimation print shirt', created_at: now() },
    ]);

    // Inventory
    const inventoryData = [];
    const branches = [1, 2, 3];
    const products = Array.from({length: 10}, (_, i) => i + 1);
    let invId = 1;
    branches.forEach(bid => {
      products.forEach(pid => {
        const qty = Math.floor(Math.random() * 80) + 10;
        inventoryData.push({
          id: invId++, product_id: pid, branch_id: bid,
          quantity: qty, min_stock: 10, max_stock: 100,
          last_updated: now(), created_at: now()
        });
      });
    });
    saveAll('inventory', inventoryData);

    // Raw Materials
    saveAll('raw_materials', [
      { id: 1, name: 'Plain White Fabric (kg)',  unit: 'kg',  quantity: 50,  min_stock: 10, cost_per_unit: 120, supplier: 'Fabric World', created_at: now() },
      { id: 2, name: 'Plain Black Fabric (kg)',  unit: 'kg',  quantity: 45,  min_stock: 10, cost_per_unit: 120, supplier: 'Fabric World', created_at: now() },
      { id: 3, name: 'Printing Ink (liter)',     unit: 'L',   quantity: 8,   min_stock: 3,  cost_per_unit: 850, supplier: 'Print Supply Co.', created_at: now() },
      { id: 4, name: 'Transfer Paper (sheets)',  unit: 'pcs', quantity: 200, min_stock: 50, cost_per_unit: 15,  supplier: 'Print Supply Co.', created_at: now() },
      { id: 5, name: 'Buttons (pack)',           unit: 'pack',quantity: 30,  min_stock: 5,  cost_per_unit: 45,  supplier: 'Sewing Supplies', created_at: now() },
      { id: 6, name: 'Thread (spool)',           unit: 'spool',quantity: 60, min_stock: 10, cost_per_unit: 35,  supplier: 'Sewing Supplies', created_at: now() },
      { id: 7, name: 'Zipper (pcs)',             unit: 'pcs', quantity: 100, min_stock: 20, cost_per_unit: 12,  supplier: 'Sewing Supplies', created_at: now() },
      { id: 8, name: 'Packaging Bags (pcs)',     unit: 'pcs', quantity: 500, min_stock: 100,cost_per_unit: 5,   supplier: 'Pack & Go', created_at: now() },
    ]);

    // Generate sample orders
    const orderStatuses = ['pending','processing','printing','ready','completed','cancelled'];
    const sampleOrders = [];
    for (let i = 1; i <= 25; i++) {
      const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];
      const total = (Math.floor(Math.random() * 5) + 1) * 280 + Math.floor(Math.random() * 200);
      sampleOrders.push({
        id: i,
        order_number: `ORD-2026-${String(i).padStart(4,'0')}`,
        customer_id: 4,
        customer_name: ['Juan Customer','Maria Santos','Pedro Reyes','Ana Cruz','Jose Bautista'][i % 5],
        branch_id: (i % 3) + 1,
        status,
        type: i % 4 === 0 ? 'custom' : 'regular',
        total,
        discount: i % 5 === 0 ? total * 0.1 : 0,
        payment_method: ['cash','gcash','card'][i % 3],
        payment_status: status === 'completed' ? 'paid' : 'pending',
        notes: '',
        created_at: new Date(Date.now() - (25 - i) * 86400000 * 2).toISOString(),
        updated_at: now(),
      });
    }
    saveAll('orders', sampleOrders);

    // Order Items
    const orderItems = [];
    let oiId = 1;
    sampleOrders.forEach(order => {
      const numItems = Math.floor(Math.random() * 3) + 1;
      for (let j = 0; j < numItems; j++) {
        const pid = Math.floor(Math.random() * 10) + 1;
        const qty = Math.floor(Math.random() * 3) + 1;
        const price = [150,150,280,320,450,380,350,220,180,520][pid - 1];
        orderItems.push({
          id: oiId++, order_id: order.id, product_id: pid,
          quantity: qty, unit_price: price, subtotal: qty * price,
          size: ['S','M','L','XL'][Math.floor(Math.random() * 4)],
          color: 'White', notes: '', created_at: now()
        });
      }
    });
    saveAll('order_items', orderItems);

    // Sales / Transactions
    const sales = [];
    for (let i = 1; i <= 30; i++) {
      const total = Math.floor(Math.random() * 2000) + 300;
      const discount = i % 4 === 0 ? Math.floor(total * 0.1) : 0;
      const net = total - discount;
      const cash = Math.ceil(net / 100) * 100;
      sales.push({
        id: i,
        transaction_number: `TXN-2026-${String(i).padStart(4,'0')}`,
        cashier_id: 3,
        cashier_name: 'Cashier One',
        branch_id: (i % 3) + 1,
        subtotal: total,
        discount,
        total: net,
        payment_method: ['cash','gcash','card'][i % 3],
        amount_tendered: cash,
        change: cash - net,
        status: 'completed',
        created_at: new Date(Date.now() - (30 - i) * 86400000).toISOString(),
      });
    }
    saveAll('sales', sales);

    // Custom Orders
    const customOrders = [];
    for (let i = 1; i <= 10; i++) {
      customOrders.push({
        id: i,
        order_number: `CST-2026-${String(i).padStart(4,'0')}`,
        customer_id: 4,
        customer_name: ['Juan Customer','Maria Santos','Pedro Reyes'][i % 3],
        branch_id: (i % 3) + 1,
        shirt_type: ['Round Neck','Polo','V-Neck'][i % 3],
        quantity: Math.floor(Math.random() * 20) + 5,
        size_breakdown: { S: 2, M: 5, L: 5, XL: 3 },
        color: ['White','Black','Navy'][i % 3],
        design_description: 'Custom logo print on front chest and back',
        placement: 'Front chest left, Back center',
        text_request: i % 2 === 0 ? 'Company Name Here' : '',
        image_url: null,
        price_per_piece: 450,
        total_price: (Math.floor(Math.random() * 20) + 5) * 450,
        status: ['pending','processing','printing','ready','completed'][i % 5],
        due_date: new Date(Date.now() + i * 86400000 * 3).toISOString(),
        notes: '',
        created_at: new Date(Date.now() - i * 86400000).toISOString(),
        updated_at: now(),
      });
    }
    saveAll('custom_orders', customOrders);

    // Audit Logs
    saveAll('audit_logs', [
      { id: 1, user_id: 1, user_name: 'Admin User', action: 'LOGIN',          module: 'Auth',      description: 'Admin logged in',                  ip: '192.168.1.1', created_at: now() },
      { id: 2, user_id: 1, user_name: 'Admin User', action: 'CREATE',         module: 'Products',  description: 'Added new product: Classic White Tee', ip: '192.168.1.1', created_at: now() },
      { id: 3, user_id: 2, user_name: 'Staff Member', action: 'UPDATE',       module: 'Inventory', description: 'Updated stock for Branch 1',         ip: '192.168.1.2', created_at: now() },
      { id: 4, user_id: 3, user_name: 'Cashier One', action: 'SALE',          module: 'POS',       description: 'Processed transaction TXN-2026-0001', ip: '192.168.1.3', created_at: now() },
      { id: 5, user_id: 4, user_name: 'Juan Customer', action: 'ORDER',       module: 'Orders',    description: 'Placed order ORD-2026-0001',          ip: '192.168.1.4', created_at: now() },
    ]);

    // Notifications
    saveAll('notifications', [
      { id: 1, user_id: null, type: 'low_stock',   title: 'Low Stock Alert',    message: 'Printing Ink is running low (8L remaining)', read: false, created_at: now() },
      { id: 2, user_id: null, type: 'new_order',   title: 'New Order Received', message: 'Order ORD-2026-0025 has been placed',         read: false, created_at: now() },
      { id: 3, user_id: null, type: 'custom_order',title: 'New Custom Request', message: 'Custom order CST-2026-0010 needs review',     read: false, created_at: now() },
      { id: 4, user_id: 4,    type: 'order_update',title: 'Order Ready',        message: 'Your order ORD-2026-0001 is ready for pickup', read: false, created_at: now() },
    ]);

    localStorage.setItem(PREFIX + 'seeded', '1');
    console.log('[Yangman DB] Seed data loaded successfully.');
  }

  // ── Public API ────────────────────────────────────────────
  return {
    // Core CRUD
    insert, update, remove, findById, findWhere, findOne,
    getAll, saveAll,

    // Convenience
    now,

    // Seed
    seed,

    // Domain helpers
    users: {
      findByEmail: (email) => findOne('users', u => u.email.toLowerCase() === email.toLowerCase()),
      findByRole:  (role)  => findWhere('users', u => u.role === role),
      getAll:      ()      => getAll('users'),
      create:      (data)  => insert('users', data),
      update:      (id, d) => update('users', id, d),
      remove:      (id)    => remove('users', id),
      findById:    (id)    => findById('users', id),
    },

    products: {
      getAll:      ()      => getAll('products'),
      getActive:   ()      => findWhere('products', p => p.status === 'active'),
      findById:    (id)    => findById('products', id),
      create:      (data)  => insert('products', data),
      update:      (id, d) => update('products', id, d),
      remove:      (id)    => remove('products', id),
      byCategory:  (cid)   => findWhere('products', p => p.category_id === cid),
    },

    inventory: {
      getAll:      ()      => getAll('inventory'),
      byBranch:    (bid)   => findWhere('inventory', i => i.branch_id === bid),
      byProduct:   (pid)   => findWhere('inventory', i => i.product_id === pid),
      getStock:    (pid, bid) => findOne('inventory', i => i.product_id === pid && i.branch_id === bid),
      getLowStock: ()      => findWhere('inventory', i => i.quantity <= i.min_stock),
      update:      (id, d) => update('inventory', id, d),
      deduct:      (pid, bid, qty) => {
        const inv = findOne('inventory', i => i.product_id === pid && i.branch_id === bid);
        if (inv && inv.quantity >= qty) {
          return update('inventory', inv.id, { quantity: inv.quantity - qty });
        }
        return null;
      },
    },

    orders: {
      getAll:      ()      => getAll('orders'),
      findById:    (id)    => findById('orders', id),
      byStatus:    (s)     => findWhere('orders', o => o.status === s),
      byCustomer:  (cid)   => findWhere('orders', o => o.customer_id === cid),
      byBranch:    (bid)   => findWhere('orders', o => o.branch_id === bid),
      create:      (data)  => insert('orders', data),
      update:      (id, d) => update('orders', id, d),
      getItems:    (oid)   => findWhere('order_items', i => i.order_id === oid),
    },

    sales: {
      getAll:      ()      => getAll('sales'),
      findById:    (id)    => findById('sales', id),
      byBranch:    (bid)   => findWhere('sales', s => s.branch_id === bid),
      byCashier:   (cid)   => findWhere('sales', s => s.cashier_id === cid),
      create:      (data)  => insert('sales', data),
      getTodayTotal: (bid) => {
        const today = new Date().toDateString();
        return findWhere('sales', s =>
          new Date(s.created_at).toDateString() === today &&
          (!bid || s.branch_id === bid)
        ).reduce((sum, s) => sum + (s.total || 0), 0);
      },
    },

    customOrders: {
      getAll:      ()      => getAll('custom_orders'),
      findById:    (id)    => findById('custom_orders', id),
      byStatus:    (s)     => findWhere('custom_orders', o => o.status === s),
      byCustomer:  (cid)   => findWhere('custom_orders', o => o.customer_id === cid),
      create:      (data)  => insert('custom_orders', data),
      update:      (id, d) => update('custom_orders', id, d),
    },

    branches: {
      getAll:      ()      => getAll('branches'),
      findById:    (id)    => findById('branches', id),
      getActive:   ()      => findWhere('branches', b => b.status === 'active'),
      create:      (data)  => insert('branches', data),
      update:      (id, d) => update('branches', id, d),
      remove:      (id)    => remove('branches', id),
    },

    categories: {
      getAll:      ()      => getAll('categories'),
      findById:    (id)    => findById('categories', id),
      create:      (data)  => insert('categories', data),
      update:      (id, d) => update('categories', id, d),
      remove:      (id)    => remove('categories', id),
    },

    auditLogs: {
      getAll:      ()      => getAll('audit_logs'),
      log:         (userId, userName, action, module, description) =>
        insert('audit_logs', { user_id: userId, user_name: userName, action, module, description, ip: '127.0.0.1' }),
    },

    notifications: {
      getAll:      ()      => getAll('notifications'),
      getUnread:   (uid)   => findWhere('notifications', n => !n.read && (!n.user_id || n.user_id === uid)),
      markRead:    (id)    => update('notifications', id, { read: true }),
      markAllRead: (uid)   => {
        const all = getAll('notifications');
        all.forEach(n => {
          if (!n.read && (!n.user_id || n.user_id === uid)) {
            update('notifications', n.id, { read: true });
          }
        });
      },
      create:      (data)  => insert('notifications', data),
    },

    rawMaterials: {
      getAll:      ()      => getAll('raw_materials'),
      findById:    (id)    => findById('raw_materials', id),
      getLow:      ()      => findWhere('raw_materials', m => m.quantity <= m.min_stock),
      update:      (id, d) => update('raw_materials', id, d),
      create:      (data)  => insert('raw_materials', data),
    },

    // Analytics helpers
    analytics: {
      totalRevenue: () => getAll('sales').reduce((s, t) => s + (t.total || 0), 0),
      totalOrders:  () => getAll('orders').length,
      totalCustomers: () => findWhere('users', u => u.role === 'client').length,
      revenueByDay: (days = 7) => {
        const result = [];
        for (let i = days - 1; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const label = d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
          const total = getAll('sales')
            .filter(s => new Date(s.created_at).toDateString() === d.toDateString())
            .reduce((sum, s) => sum + (s.total || 0), 0);
          result.push({ label, total });
        }
        return result;
      },
      ordersByStatus: () => {
        const statuses = ['pending','processing','printing','ready','completed','cancelled'];
        return statuses.map(s => ({
          status: s,
          count: findWhere('orders', o => o.status === s).length
        }));
      },
      topProducts: (limit = 5) => {
        const items = getAll('order_items');
        const counts = {};
        items.forEach(i => {
          counts[i.product_id] = (counts[i.product_id] || 0) + i.quantity;
        });
        return Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, limit)
          .map(([pid, qty]) => {
            const p = findById('products', parseInt(pid));
            return { product: p, quantity: qty };
          });
      },
    },
  };
})();
