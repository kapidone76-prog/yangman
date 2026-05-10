/**
 * landing.js — Landing Page Module
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Landing = (() => {

  // ── render() ─────────────────────────────────────────────
  function render() {
    return `
      <div class="landing-page" id="landing-page">

        <!-- ═══════════════════════════════════════════════
             NAVIGATION BAR
        ═══════════════════════════════════════════════ -->
        <nav class="landing-nav" id="landing-nav">
          <a href="#" class="nav-logo" aria-label="Yangman Home">
            <div class="nav-logo-icon">Y</div>
            <span>Yangman</span>
          </a>

          <div class="nav-links" id="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#preview">Preview</a>
          </div>

          <div class="nav-cta">
            <button class="btn btn-ghost btn-sm" id="nav-login-btn">
              <i class="fas fa-sign-in-alt"></i> Login
            </button>
            <button class="btn btn-primary btn-sm" id="nav-register-btn">
              <i class="fas fa-user-plus"></i> Get Started
            </button>
          </div>
        </nav>

        <!-- ═══════════════════════════════════════════════
             HERO SECTION
        ═══════════════════════════════════════════════ -->
        <section class="hero" id="hero">
          <div class="hero-bg"></div>
          <div class="hero-grid"></div>

          <!-- Floating orbs for visual depth -->
          <div style="position:absolute;width:400px;height:400px;border-radius:50%;
            background:radial-gradient(circle,rgba(201,168,76,0.08) 0%,transparent 70%);
            top:-100px;right:-100px;pointer-events:none;animation:float 8s ease-in-out infinite;"></div>
          <div style="position:absolute;width:300px;height:300px;border-radius:50%;
            background:radial-gradient(circle,rgba(201,168,76,0.05) 0%,transparent 70%);
            bottom:100px;left:-80px;pointer-events:none;animation:float 10s ease-in-out infinite reverse;"></div>

          <div class="hero-content">
            <div class="hero-badge">
              <i class="fas fa-star"></i>
              Oriental Mindoro&apos;s Premier Shirt Store
            </div>

            <h1 class="hero-title">
              Customize, Order, and<br>
              <span class="highlight">Manage with Ease</span>
            </h1>

            <p class="hero-subtitle">
              Yangman&apos;s complete online platform for shirt ordering, custom canvasing,
              and inventory management — serving all branches across Oriental Mindoro.
            </p>

            <div class="hero-actions">
              <button class="btn btn-primary btn-lg" id="hero-get-started-btn">
                <i class="fas fa-rocket"></i>
                Get Started
              </button>
              <a href="#features" class="btn btn-ghost btn-lg" id="hero-learn-more-btn">
                <i class="fas fa-play-circle"></i>
                Learn More
              </a>
            </div>

            <div class="hero-stats">
              <div class="hero-stat">
                <div class="hero-stat-value">500+</div>
                <div class="hero-stat-label">Orders Fulfilled</div>
              </div>
              <div class="hero-stat">
                <div class="hero-stat-value">3</div>
                <div class="hero-stat-label">Branches</div>
              </div>
              <div class="hero-stat">
                <div class="hero-stat-value">100+</div>
                <div class="hero-stat-label">Products</div>
              </div>
              <div class="hero-stat">
                <div class="hero-stat-value">4</div>
                <div class="hero-stat-label">User Roles</div>
              </div>
            </div>
          </div>
        </section>


        <!-- ═══════════════════════════════════════════════
             FEATURES SECTION
        ═══════════════════════════════════════════════ -->
        <section class="features-section" id="features">
          <div class="section-header scroll-reveal">
            <div class="section-tag">
              <i class="fas fa-bolt"></i> Features
            </div>
            <h2 class="section-title">Everything You Need to Run Your Store</h2>
            <p class="section-subtitle">
              A powerful, all-in-one platform built specifically for Yangman&apos;s
              multi-branch shirt business in Oriental Mindoro.
            </p>
          </div>

          <div class="features-grid">

            <div class="feature-card scroll-reveal">
              <div class="feature-icon">
                <i class="fas fa-shopping-cart"></i>
              </div>
              <div class="feature-title">Online Ordering</div>
              <p class="feature-desc">
                Customers can browse products, place orders, and track their delivery
                status in real time — anytime, anywhere.
              </p>
            </div>

            <div class="feature-card scroll-reveal">
              <div class="feature-icon">
                <i class="fas fa-paint-brush"></i>
              </div>
              <div class="feature-title">Shirt Customization</div>
              <p class="feature-desc">
                Full shirt canvasing with custom print placement, text requests,
                size breakdowns, and design upload support.
              </p>
            </div>

            <div class="feature-card scroll-reveal">
              <div class="feature-icon">
                <i class="fas fa-boxes"></i>
              </div>
              <div class="feature-title">Inventory Management</div>
              <p class="feature-desc">
                Track stock levels across all branches, get low-stock alerts,
                and manage raw materials with ease.
              </p>
            </div>

            <div class="feature-card scroll-reveal">
              <div class="feature-icon">
                <i class="fas fa-store"></i>
              </div>
              <div class="feature-title">Multi-Branch Support</div>
              <p class="feature-desc">
                Manage Calapan, Naujan, and Pinamalayan branches from a single
                dashboard with branch-specific data views.
              </p>
            </div>

            <div class="feature-card scroll-reveal">
              <div class="feature-icon">
                <i class="fas fa-cash-register"></i>
              </div>
              <div class="feature-title">POS System</div>
              <p class="feature-desc">
                Built-in point-of-sale for cashiers with cash, GCash, and card
                payment support, receipts, and daily summaries.
              </p>
            </div>

            <div class="feature-card scroll-reveal">
              <div class="feature-icon">
                <i class="fas fa-chart-line"></i>
              </div>
              <div class="feature-title">Analytics &amp; Reports</div>
              <p class="feature-desc">
                Visual sales charts, revenue breakdowns, top products, and
                exportable reports to drive smarter business decisions.
              </p>
            </div>

          </div>
        </section>


        <!-- ═══════════════════════════════════════════════
             HOW IT WORKS SECTION
        ═══════════════════════════════════════════════ -->
        <section style="padding:var(--space-3xl) var(--space-xl);background:var(--black);" id="how-it-works">
          <div class="section-header scroll-reveal">
            <div class="section-tag">
              <i class="fas fa-map-signs"></i> Process
            </div>
            <h2 class="section-title">How It Works</h2>
            <p class="section-subtitle">
              Get started in three simple steps — from browsing to delivery.
            </p>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--space-xl);max-width:1000px;margin:0 auto;position:relative;">

            <!-- Connector line (desktop) -->
            <div style="position:absolute;top:60px;left:calc(16.66% + 40px);right:calc(16.66% + 40px);
              height:2px;background:linear-gradient(90deg,var(--gold),var(--gold-light),var(--gold));
              opacity:0.3;display:none;" class="hiw-connector"></div>

            <!-- Step 1 -->
            <div class="scroll-reveal" style="text-align:center;padding:var(--space-xl);">
              <div style="width:80px;height:80px;border-radius:50%;
                background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                display:flex;align-items:center;justify-content:center;
                margin:0 auto var(--space-xl);
                box-shadow:0 8px 32px var(--gold-glow);
                font-size:1.75rem;color:var(--black);font-weight:700;
                font-family:var(--font-display);">
                1
              </div>
              <div style="width:56px;height:56px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
                border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;
                color:var(--gold);font-size:1.5rem;margin:0 auto var(--space-lg);">
                <i class="fas fa-user-plus"></i>
              </div>
              <h3 style="color:var(--white);margin-bottom:var(--space-sm);">Create an Account</h3>
              <p style="color:var(--gray);line-height:1.7;margin:0;">
                Register as a client to unlock online ordering, custom shirt requests,
                and real-time order tracking across all Yangman branches.
              </p>
            </div>

            <!-- Step 2 -->
            <div class="scroll-reveal" style="text-align:center;padding:var(--space-xl);">
              <div style="width:80px;height:80px;border-radius:50%;
                background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                display:flex;align-items:center;justify-content:center;
                margin:0 auto var(--space-xl);
                box-shadow:0 8px 32px var(--gold-glow);
                font-size:1.75rem;color:var(--black);font-weight:700;
                font-family:var(--font-display);">
                2
              </div>
              <div style="width:56px;height:56px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
                border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;
                color:var(--gold);font-size:1.5rem;margin:0 auto var(--space-lg);">
                <i class="fas fa-tshirt"></i>
              </div>
              <h3 style="color:var(--white);margin-bottom:var(--space-sm);">Browse &amp; Customize</h3>
              <p style="color:var(--gray);line-height:1.7;margin:0;">
                Explore our catalog of plain, printed, and polo shirts. Submit a custom
                canvasing request with your design, size breakdown, and preferred branch.
              </p>
            </div>

            <!-- Step 3 -->
            <div class="scroll-reveal" style="text-align:center;padding:var(--space-xl);">
              <div style="width:80px;height:80px;border-radius:50%;
                background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                display:flex;align-items:center;justify-content:center;
                margin:0 auto var(--space-xl);
                box-shadow:0 8px 32px var(--gold-glow);
                font-size:1.75rem;color:var(--black);font-weight:700;
                font-family:var(--font-display);">
                3
              </div>
              <div style="width:56px;height:56px;background:var(--gold-muted);border:1px solid var(--glass-border-gold);
                border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;
                color:var(--gold);font-size:1.5rem;margin:0 auto var(--space-lg);">
                <i class="fas fa-check-circle"></i>
              </div>
              <h3 style="color:var(--white);margin-bottom:var(--space-sm);">Track &amp; Receive</h3>
              <p style="color:var(--gray);line-height:1.7;margin:0;">
                Monitor your order through every stage — from processing to printing to
                ready for pickup — and get notified when it&apos;s done.
              </p>
            </div>

          </div>
        </section>


        <!-- ═══════════════════════════════════════════════
             TESTIMONIALS SECTION
        ═══════════════════════════════════════════════ -->
        <section style="padding:var(--space-3xl) var(--space-xl);background:var(--black-2);" id="testimonials">
          <div class="section-header scroll-reveal">
            <div class="section-tag">
              <i class="fas fa-quote-left"></i> Testimonials
            </div>
            <h2 class="section-title">What Our Customers Say</h2>
            <p class="section-subtitle">
              Real feedback from clients and staff across Oriental Mindoro.
            </p>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:var(--space-xl);max-width:1100px;margin:0 auto;">

            <!-- Testimonial 1 -->
            <div class="scroll-reveal" style="background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-xl);padding:var(--space-xl);
              transition:all var(--transition-base);position:relative;overflow:hidden;">
              <div style="position:absolute;top:var(--space-lg);right:var(--space-lg);
                font-size:3rem;color:var(--gold);opacity:0.15;font-family:Georgia,serif;line-height:1;">&ldquo;</div>
              <div style="display:flex;gap:var(--space-xs);color:var(--gold);margin-bottom:var(--space-lg);">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                <i class="fas fa-star"></i><i class="fas fa-star"></i>
              </div>
              <p style="color:var(--white-3);line-height:1.8;margin-bottom:var(--space-xl);font-style:italic;">
                &ldquo;Ordering custom shirts for our company event was so easy! I submitted the design,
                chose the sizes, and tracked everything online. The Calapan branch had it ready ahead of schedule.&rdquo;
              </p>
              <div style="display:flex;align-items:center;gap:var(--space-md);">
                <div style="width:44px;height:44px;border-radius:50%;
                  background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                  display:flex;align-items:center;justify-content:center;
                  font-weight:700;color:var(--black);font-size:1rem;flex-shrink:0;">MC</div>
                <div>
                  <div style="font-weight:700;color:var(--white);font-size:0.9375rem;">Maria Cruz</div>
                  <div style="font-size:0.8125rem;color:var(--gold);">Corporate Client &mdash; Calapan City</div>
                </div>
              </div>
            </div>

            <!-- Testimonial 2 -->
            <div class="scroll-reveal" style="background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-xl);padding:var(--space-xl);
              transition:all var(--transition-base);position:relative;overflow:hidden;">
              <div style="position:absolute;top:var(--space-lg);right:var(--space-lg);
                font-size:3rem;color:var(--gold);opacity:0.15;font-family:Georgia,serif;line-height:1;">&ldquo;</div>
              <div style="display:flex;gap:var(--space-xs);color:var(--gold);margin-bottom:var(--space-lg);">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                <i class="fas fa-star"></i><i class="fas fa-star"></i>
              </div>
              <p style="color:var(--white-3);line-height:1.8;margin-bottom:var(--space-xl);font-style:italic;">
                &ldquo;The inventory system has completely changed how we manage stock at the Naujan branch.
                Low-stock alerts save us from running out during peak season. Highly recommended!&rdquo;
              </p>
              <div style="display:flex;align-items:center;gap:var(--space-md);">
                <div style="width:44px;height:44px;border-radius:50%;
                  background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                  display:flex;align-items:center;justify-content:center;
                  font-weight:700;color:var(--black);font-size:1rem;flex-shrink:0;">JR</div>
                <div>
                  <div style="font-weight:700;color:var(--white);font-size:0.9375rem;">Jose Reyes</div>
                  <div style="font-size:0.8125rem;color:var(--gold);">Branch Staff &mdash; Naujan</div>
                </div>
              </div>
            </div>

            <!-- Testimonial 3 -->
            <div class="scroll-reveal" style="background:var(--glass-bg);border:1px solid var(--glass-border);
              border-radius:var(--radius-xl);padding:var(--space-xl);
              transition:all var(--transition-base);position:relative;overflow:hidden;">
              <div style="position:absolute;top:var(--space-lg);right:var(--space-lg);
                font-size:3rem;color:var(--gold);opacity:0.15;font-family:Georgia,serif;line-height:1;">&ldquo;</div>
              <div style="display:flex;gap:var(--space-xs);color:var(--gold);margin-bottom:var(--space-lg);">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                <i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
              </div>
              <p style="color:var(--white-3);line-height:1.8;margin-bottom:var(--space-xl);font-style:italic;">
                &ldquo;The POS system at our Pinamalayan branch is fast and reliable. GCash integration
                is a game-changer. The daily sales report makes end-of-day closing so much smoother.&rdquo;
              </p>
              <div style="display:flex;align-items:center;gap:var(--space-md);">
                <div style="width:44px;height:44px;border-radius:50%;
                  background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                  display:flex;align-items:center;justify-content:center;
                  font-weight:700;color:var(--black);font-size:1rem;flex-shrink:0;">AB</div>
                <div>
                  <div style="font-weight:700;color:var(--white);font-size:0.9375rem;">Ana Bautista</div>
                  <div style="font-size:0.8125rem;color:var(--gold);">Cashier &mdash; Pinamalayan</div>
                </div>
              </div>
            </div>

          </div>
        </section>


        <!-- ═══════════════════════════════════════════════
             DASHBOARD PREVIEW SECTION
        ═══════════════════════════════════════════════ -->
        <section style="padding:var(--space-3xl) var(--space-xl);background:var(--black);overflow:hidden;" id="preview">
          <div class="section-header scroll-reveal">
            <div class="section-tag">
              <i class="fas fa-desktop"></i> Preview
            </div>
            <h2 class="section-title">A Powerful Dashboard at Your Fingertips</h2>
            <p class="section-subtitle">
              Get a bird&apos;s-eye view of your entire operation — orders, inventory,
              sales, and analytics — all in one place.
            </p>
          </div>

          <!-- Mock Dashboard Preview -->
          <div class="scroll-reveal" style="max-width:1100px;margin:0 auto;
            background:var(--black-2);border:1px solid var(--glass-border);
            border-radius:var(--radius-xl);overflow:hidden;
            box-shadow:0 40px 80px rgba(0,0,0,0.6),0 0 0 1px var(--glass-border-gold);">

            <!-- Browser chrome bar -->
            <div style="background:var(--black-3);padding:var(--space-md) var(--space-lg);
              border-bottom:1px solid var(--glass-border);
              display:flex;align-items:center;gap:var(--space-md);">
              <div style="display:flex;gap:6px;">
                <div style="width:12px;height:12px;border-radius:50%;background:#FF5F57;"></div>
                <div style="width:12px;height:12px;border-radius:50%;background:#FFBD2E;"></div>
                <div style="width:12px;height:12px;border-radius:50%;background:#28CA41;"></div>
              </div>
              <div style="flex:1;background:var(--black-4);border-radius:var(--radius-full);
                padding:var(--space-xs) var(--space-lg);font-size:0.8125rem;color:var(--gray);
                display:flex;align-items:center;gap:var(--space-sm);">
                <i class="fas fa-lock" style="color:var(--success);font-size:0.75rem;"></i>
                yangman.app/dashboard
              </div>
            </div>

            <!-- Dashboard body -->
            <div style="display:flex;min-height:480px;">

              <!-- Mock sidebar -->
              <div style="width:200px;background:var(--black-3);border-right:1px solid var(--glass-border);
                padding:var(--space-lg) 0;flex-shrink:0;">
                <div style="padding:var(--space-md) var(--space-lg);margin-bottom:var(--space-md);">
                  <div style="display:flex;align-items:center;gap:var(--space-sm);">
                    <div style="width:28px;height:28px;background:linear-gradient(135deg,var(--gold),var(--gold-light));
                      border-radius:6px;display:flex;align-items:center;justify-content:center;
                      font-weight:700;color:var(--black);font-size:0.75rem;">Y</div>
                    <span style="font-weight:700;color:var(--white);font-size:0.875rem;">Yangman</span>
                  </div>
                </div>
                ${_mockNavItem('fa-chart-pie', 'Dashboard', true)}
                ${_mockNavItem('fa-shopping-bag', 'Orders', false)}
                ${_mockNavItem('fa-paint-brush', 'Custom Orders', false)}
                ${_mockNavItem('fa-boxes', 'Inventory', false)}
                ${_mockNavItem('fa-cash-register', 'POS', false)}
                ${_mockNavItem('fa-chart-line', 'Analytics', false)}
                ${_mockNavItem('fa-users', 'Users', false)}
                ${_mockNavItem('fa-cog', 'Settings', false)}
              </div>

              <!-- Mock main content -->
              <div style="flex:1;padding:var(--space-lg);overflow:hidden;">

                <!-- Topbar -->
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-lg);">
                  <div>
                    <div style="font-size:1.125rem;font-weight:700;color:var(--white);">Dashboard</div>
                    <div style="font-size:0.75rem;color:var(--gray);">Welcome back, Admin User</div>
                  </div>
                  <div style="display:flex;align-items:center;gap:var(--space-sm);">
                    <div style="width:32px;height:32px;background:var(--glass-bg);border:1px solid var(--glass-border);
                      border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                      color:var(--gray);font-size:0.75rem;">
                      <i class="fas fa-bell"></i>
                    </div>
                    <div style="width:32px;height:32px;background:linear-gradient(135deg,var(--gold-dark),var(--gold));
                      border-radius:50%;display:flex;align-items:center;justify-content:center;
                      font-weight:700;color:var(--black);font-size:0.75rem;">A</div>
                  </div>
                </div>

                <!-- Stat cards row -->
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-md);margin-bottom:var(--space-lg);">
                  ${_mockStatCard('fa-peso-sign', '&#8369;48,250', 'Total Revenue', 'gold')}
                  ${_mockStatCard('fa-shopping-bag', '25', 'Total Orders', 'info')}
                  ${_mockStatCard('fa-tshirt', '10', 'Custom Orders', 'warning')}
                  ${_mockStatCard('fa-users', '4', 'Active Users', 'success')}
                </div>

                <!-- Charts row -->
                <div style="display:grid;grid-template-columns:2fr 1fr;gap:var(--space-md);">

                  <!-- Revenue chart mock -->
                  <div style="background:var(--glass-bg);border:1px solid var(--glass-border);
                    border-radius:var(--radius-lg);padding:var(--space-md);">
                    <div style="font-size:0.8125rem;font-weight:700;color:var(--white);margin-bottom:var(--space-md);">
                      <i class="fas fa-chart-area" style="color:var(--gold);margin-right:6px;"></i>
                      Revenue (Last 7 Days)
                    </div>
                    <!-- SVG bar chart -->
                    <svg viewBox="0 0 300 100" style="width:100%;height:80px;" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#C9A84C" stop-opacity="0.9"/>
                          <stop offset="100%" stop-color="#C9A84C" stop-opacity="0.2"/>
                        </linearGradient>
                      </defs>
                      <rect x="5"  y="60" width="30" height="40" rx="3" fill="url(#barGrad)"/>
                      <rect x="48" y="40" width="30" height="60" rx="3" fill="url(#barGrad)"/>
                      <rect x="91" y="50" width="30" height="50" rx="3" fill="url(#barGrad)"/>
                      <rect x="134" y="20" width="30" height="80" rx="3" fill="url(#barGrad)"/>
                      <rect x="177" y="35" width="30" height="65" rx="3" fill="url(#barGrad)"/>
                      <rect x="220" y="10" width="30" height="90" rx="3" fill="url(#barGrad)"/>
                      <rect x="263" y="30" width="30" height="70" rx="3" fill="url(#barGrad)"/>
                    </svg>
                    <div style="display:flex;justify-content:space-between;margin-top:4px;">
                      ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d =>
                        `<span style="font-size:0.625rem;color:var(--gray);flex:1;text-align:center;">${d}</span>`
                      ).join('')}
                    </div>
                  </div>

                  <!-- Order status mock -->
                  <div style="background:var(--glass-bg);border:1px solid var(--glass-border);
                    border-radius:var(--radius-lg);padding:var(--space-md);">
                    <div style="font-size:0.8125rem;font-weight:700;color:var(--white);margin-bottom:var(--space-md);">
                      <i class="fas fa-chart-donut" style="color:var(--gold);margin-right:6px;"></i>
                      Order Status
                    </div>
                    ${[
                      { label: 'Completed', pct: 48, color: 'var(--success)' },
                      { label: 'Processing', pct: 24, color: 'var(--info)' },
                      { label: 'Pending', pct: 16, color: 'var(--warning)' },
                      { label: 'Cancelled', pct: 12, color: 'var(--danger)' },
                    ].map(s => `
                      <div style="margin-bottom:var(--space-sm);">
                        <div style="display:flex;justify-content:space-between;font-size:0.6875rem;
                          color:var(--gray);margin-bottom:3px;">
                          <span>${s.label}</span><span>${s.pct}%</span>
                        </div>
                        <div style="height:4px;background:var(--black-4);border-radius:var(--radius-full);overflow:hidden;">
                          <div style="height:100%;width:${s.pct}%;background:${s.color};border-radius:var(--radius-full);"></div>
                        </div>
                      </div>
                    `).join('')}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>


        <!-- ═══════════════════════════════════════════════
             CTA SECTION
        ═══════════════════════════════════════════════ -->
        <section style="padding:var(--space-3xl) var(--space-xl);background:var(--black-2);
          position:relative;overflow:hidden;" id="cta">

          <!-- Background glow -->
          <div style="position:absolute;inset:0;
            background:radial-gradient(ellipse 70% 80% at 50% 50%,rgba(201,168,76,0.08) 0%,transparent 70%);
            pointer-events:none;"></div>

          <div class="scroll-reveal" style="max-width:700px;margin:0 auto;text-align:center;position:relative;z-index:1;">
            <div class="section-tag" style="margin-bottom:var(--space-xl);">
              <i class="fas fa-rocket"></i> Get Started Today
            </div>
            <h2 style="font-family:var(--font-display);font-size:clamp(1.75rem,4vw,3rem);
              color:var(--white);margin-bottom:var(--space-lg);line-height:1.2;">
              Ready to Transform Your<br>
              <span style="background:linear-gradient(135deg,var(--gold),var(--gold-light));
                -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
                Shirt Business?
              </span>
            </h2>
            <p style="font-size:1.125rem;color:var(--gray);margin-bottom:var(--space-2xl);line-height:1.7;">
              Join Yangman&apos;s digital platform and manage orders, inventory, and
              custom shirts across all Oriental Mindoro branches — all from one dashboard.
            </p>
            <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-lg);flex-wrap:wrap;">
              <button class="btn btn-primary btn-lg" id="cta-register-btn">
                <i class="fas fa-user-plus"></i>
                Create Free Account
              </button>
              <button class="btn btn-ghost btn-lg" id="cta-login-btn">
                <i class="fas fa-sign-in-alt"></i>
                Sign In
              </button>
            </div>
            <p style="margin-top:var(--space-xl);font-size:0.875rem;color:var(--gray);">
              <i class="fas fa-shield-alt" style="color:var(--gold);margin-right:6px;"></i>
              No credit card required &bull; Free to use &bull; Secure &amp; private
            </p>
          </div>
        </section>

        <!-- ═══════════════════════════════════════════════
             FOOTER
        ═══════════════════════════════════════════════ -->
        <footer style="background:var(--black);border-top:1px solid var(--glass-border);
          padding:var(--space-3xl) var(--space-xl) var(--space-xl);" id="footer">

          <div style="max-width:1200px;margin:0 auto;">

            <!-- Footer top grid -->
            <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:var(--space-3xl);
              margin-bottom:var(--space-3xl);">

              <!-- Brand column -->
              <div>
                <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg);">
                  <div style="width:40px;height:40px;background:linear-gradient(135deg,var(--gold),var(--gold-light));
                    border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                    font-weight:700;color:var(--black);font-size:1.125rem;
                    box-shadow:0 4px 12px var(--gold-glow);">Y</div>
                  <span style="font-size:1.25rem;font-weight:700;color:var(--white);">Yangman</span>
                </div>
                <p style="color:var(--gray);line-height:1.8;font-size:0.9375rem;margin-bottom:var(--space-lg);">
                  Oriental Mindoro&apos;s premier online shirt ordering and customization platform.
                  Serving Calapan, Naujan, and Pinamalayan branches.
                </p>
                <div style="display:flex;gap:var(--space-md);">
                  <a href="#" style="width:36px;height:36px;background:var(--glass-bg);border:1px solid var(--glass-border);
                    border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                    color:var(--gray);transition:all var(--transition-fast);"
                    onmouseover="this.style.color='var(--gold)';this.style.borderColor='var(--glass-border-gold)'"
                    onmouseout="this.style.color='var(--gray)';this.style.borderColor='var(--glass-border)'"
                    aria-label="Facebook">
                    <i class="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" style="width:36px;height:36px;background:var(--glass-bg);border:1px solid var(--glass-border);
                    border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                    color:var(--gray);transition:all var(--transition-fast);"
                    onmouseover="this.style.color='var(--gold)';this.style.borderColor='var(--glass-border-gold)'"
                    onmouseout="this.style.color='var(--gray)';this.style.borderColor='var(--glass-border)'"
                    aria-label="Instagram">
                    <i class="fab fa-instagram"></i>
                  </a>
                  <a href="#" style="width:36px;height:36px;background:var(--glass-bg);border:1px solid var(--glass-border);
                    border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;
                    color:var(--gray);transition:all var(--transition-fast);"
                    onmouseover="this.style.color='var(--gold)';this.style.borderColor='var(--glass-border-gold)'"
                    onmouseout="this.style.color='var(--gray)';this.style.borderColor='var(--glass-border)'"
                    aria-label="Messenger">
                    <i class="fab fa-facebook-messenger"></i>
                  </a>
                </div>
              </div>

              <!-- Quick Links -->
              <div>
                <h4 style="color:var(--white);font-size:0.9375rem;font-weight:700;
                  margin-bottom:var(--space-lg);text-transform:uppercase;letter-spacing:0.05em;">
                  Quick Links
                </h4>
                <ul style="display:flex;flex-direction:column;gap:var(--space-md);">
                  ${['#features:Features','#how-it-works:How It Works','#testimonials:Testimonials','#preview:Dashboard Preview'].map(l => {
                    const [href, label] = l.split(':');
                    return `<li><a href="${href}" style="color:var(--gray);font-size:0.9375rem;
                      transition:color var(--transition-fast);"
                      onmouseover="this.style.color='var(--gold)'"
                      onmouseout="this.style.color='var(--gray)'">${label}</a></li>`;
                  }).join('')}
                </ul>
              </div>

              <!-- Services -->
              <div>
                <h4 style="color:var(--white);font-size:0.9375rem;font-weight:700;
                  margin-bottom:var(--space-lg);text-transform:uppercase;letter-spacing:0.05em;">
                  Services
                </h4>
                <ul style="display:flex;flex-direction:column;gap:var(--space-md);">
                  ${['Online Ordering','Shirt Customization','Bulk Orders','Corporate Shirts','Sublimation Print'].map(s =>
                    `<li><span style="color:var(--gray);font-size:0.9375rem;">${s}</span></li>`
                  ).join('')}
                </ul>
              </div>

              <!-- Contact -->
              <div>
                <h4 style="color:var(--white);font-size:0.9375rem;font-weight:700;
                  margin-bottom:var(--space-lg);text-transform:uppercase;letter-spacing:0.05em;">
                  Contact
                </h4>
                <ul style="display:flex;flex-direction:column;gap:var(--space-md);">
                  <li style="display:flex;align-items:flex-start;gap:var(--space-sm);">
                    <i class="fas fa-map-marker-alt" style="color:var(--gold);margin-top:3px;flex-shrink:0;"></i>
                    <span style="color:var(--gray);font-size:0.875rem;line-height:1.6;">
                      Calapan City, Oriental Mindoro
                    </span>
                  </li>
                  <li style="display:flex;align-items:center;gap:var(--space-sm);">
                    <i class="fas fa-phone" style="color:var(--gold);flex-shrink:0;"></i>
                    <span style="color:var(--gray);font-size:0.875rem;">0917-123-4567</span>
                  </li>
                  <li style="display:flex;align-items:center;gap:var(--space-sm);">
                    <i class="fas fa-envelope" style="color:var(--gold);flex-shrink:0;"></i>
                    <span style="color:var(--gray);font-size:0.875rem;">info@yangman.com</span>
                  </li>
                  <li style="display:flex;align-items:center;gap:var(--space-sm);">
                    <i class="fas fa-clock" style="color:var(--gold);flex-shrink:0;"></i>
                    <span style="color:var(--gray);font-size:0.875rem;">Mon&ndash;Sat, 8AM&ndash;6PM</span>
                  </li>
                </ul>
              </div>

            </div>

            <!-- Footer bottom -->
            <div style="border-top:1px solid var(--glass-border);padding-top:var(--space-xl);
              display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--space-md);">
              <p style="color:var(--gray);font-size:0.875rem;margin:0;">
                &copy; ${new Date().getFullYear()} Yangman Online Ordering &amp; Shirt Canvasing.
                All rights reserved.
              </p>
              <div style="display:flex;gap:var(--space-xl);">
                <a href="#" style="color:var(--gray);font-size:0.875rem;
                  transition:color var(--transition-fast);"
                  onmouseover="this.style.color='var(--gold)'"
                  onmouseout="this.style.color='var(--gray)'">Privacy Policy</a>
                <a href="#" style="color:var(--gray);font-size:0.875rem;
                  transition:color var(--transition-fast);"
                  onmouseover="this.style.color='var(--gold)'"
                  onmouseout="this.style.color='var(--gray)'">Terms of Service</a>
                <a href="#" style="color:var(--gray);font-size:0.875rem;
                  transition:color var(--transition-fast);"
                  onmouseover="this.style.color='var(--gold)'"
                  onmouseout="this.style.color='var(--gray)'">Support</a>
              </div>
            </div>

          </div>
        </footer>

      </div><!-- /.landing-page -->
    `;
  }


  // ── Private helpers for mock dashboard ───────────────────
  function _mockNavItem(icon, label, active) {
    return `
      <div style="padding:var(--space-sm) var(--space-lg);display:flex;align-items:center;gap:var(--space-sm);
        background:${active ? 'rgba(201,168,76,0.1)' : 'transparent'};
        border-left:2px solid ${active ? 'var(--gold)' : 'transparent'};
        cursor:default;">
        <i class="fas ${icon}" style="color:${active ? 'var(--gold)' : 'var(--gray)'};font-size:0.8125rem;width:14px;"></i>
        <span style="font-size:0.8125rem;color:${active ? 'var(--gold-light)' : 'var(--gray)'};">${label}</span>
      </div>
    `;
  }

  function _mockStatCard(icon, value, label, type) {
    const colors = {
      gold:    { bg: 'rgba(201,168,76,0.1)',   border: 'rgba(201,168,76,0.3)',   color: 'var(--gold)' },
      info:    { bg: 'rgba(52,152,219,0.1)',    border: 'rgba(52,152,219,0.3)',   color: 'var(--info)' },
      warning: { bg: 'rgba(243,156,18,0.1)',    border: 'rgba(243,156,18,0.3)',   color: 'var(--warning)' },
      success: { bg: 'rgba(46,204,113,0.1)',    border: 'rgba(46,204,113,0.3)',   color: 'var(--success)' },
    };
    const c = colors[type] || colors.gold;
    return `
      <div style="background:var(--glass-bg);border:1px solid var(--glass-border);
        border-radius:var(--radius-md);padding:var(--space-md);">
        <div style="width:32px;height:32px;background:${c.bg};border:1px solid ${c.border};
          border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;
          color:${c.color};font-size:0.875rem;margin-bottom:var(--space-sm);">
          <i class="fas ${icon}"></i>
        </div>
        <div style="font-size:1.125rem;font-weight:700;color:var(--white);line-height:1;">${value}</div>
        <div style="font-size:0.6875rem;color:var(--gray);margin-top:2px;">${label}</div>
      </div>
    `;
  }

  // ── init() ────────────────────────────────────────────────
  function init() {
    _initNavScrollEffect();
    _initSmoothScroll();
    _initScrollAnimations();
    _initButtonHandlers();
    _initHoverEffects();
  }

  // Navigation scroll effect — adds 'scrolled' class on scroll
  function _initNavScrollEffect() {
    const nav = document.getElementById('landing-nav');
    if (!nav) return;

    function onScroll() {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  // Smooth scroll for anchor links
  function _initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navHeight = document.getElementById('landing-nav')?.offsetHeight || 72;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // Intersection Observer for scroll-reveal animations
  function _initScrollAnimations() {
    const style = document.createElement('style');
    style.textContent = `
      .scroll-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.6s ease, transform 0.6s ease;
      }
      .scroll-reveal.revealed {
        opacity: 1;
        transform: translateY(0);
      }
      @keyframes fadeInDown {
        from { opacity: 0; transform: translateY(-20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50%       { transform: translateY(-20px); }
      }
      .btn-lg {
        padding: 0.875rem 2rem;
        font-size: 1rem;
        border-radius: var(--radius-full);
      }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Stagger sibling cards
            const siblings = entry.target.parentElement
              ? Array.from(entry.target.parentElement.querySelectorAll('.scroll-reveal:not(.revealed)'))
              : [];
            const delay = siblings.indexOf(entry.target) * 80;
            setTimeout(() => {
              entry.target.classList.add('revealed');
            }, Math.max(0, delay));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
  }

  // Login / Register button handlers
  function _initButtonHandlers() {
    // Nav buttons
    const navLogin    = document.getElementById('nav-login-btn');
    const navRegister = document.getElementById('nav-register-btn');
    // Hero buttons
    const heroStart   = document.getElementById('hero-get-started-btn');
    // CTA buttons
    const ctaRegister = document.getElementById('cta-register-btn');
    const ctaLogin    = document.getElementById('cta-login-btn');

    function goLogin() {
      if (typeof App !== 'undefined' && App.navigate) {
        App.navigate('login');
      }
    }

    function goRegister() {
      if (typeof App !== 'undefined' && App.navigate) {
        App.navigate('register');
      }
    }

    if (navLogin)    navLogin.addEventListener('click', goLogin);
    if (navRegister) navRegister.addEventListener('click', goRegister);
    if (heroStart)   heroStart.addEventListener('click', goRegister);
    if (ctaRegister) ctaRegister.addEventListener('click', goRegister);
    if (ctaLogin)    ctaLogin.addEventListener('click', goLogin);
  }

  // Hover lift effect for testimonial cards
  function _initHoverEffects() {
    document.querySelectorAll('#testimonials [style*="border-radius:var(--radius-xl)"]').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-6px)';
        card.style.borderColor = 'var(--glass-border-gold)';
        card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.borderColor = '';
        card.style.boxShadow = '';
      });
    });
  }

  // ── Public API ────────────────────────────────────────────
  return { render, init };

})();

