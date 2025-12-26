// Utility Functions
// Protocol Fix: attached to window for global access

// LocalStorage Helper
window.storage = {
    get: (key) => JSON.parse(localStorage.getItem(key)) || null,
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    remove: (key) => localStorage.removeItem(key),
    clear: () => localStorage.clear()
};

// Format Currency
window.formatPrice = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
};

// DOM Helper
window.select = (selector) => document.querySelector(selector);
window.selectAll = (selector) => document.querySelectorAll(selector);

// Theme Helper
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    return savedTheme;
};

// Initialize App (Global)
window.initApp = () => {
    // Initialize Theme
    const currentTheme = initTheme();

    // Check if user is logged in
    const user = window.storage.get('user');

    // Update UI
    updateNav(user, currentTheme);
};

function updateNav(user, currentTheme) {
    const header = window.select('#main-header');
    if (!header) return;

    // Simple Navbar HTML
    header.innerHTML = `
        <div class="container-custom nav-container">
            <!-- Mobile Toggle -->
            <button id="mobile-toggle" class="icon-btn d-md-none" style="margin-right: 12px;">
                <span class="material-symbols-rounded">menu</span>
            </button>

            <div class="logo" style="display: flex; align-items: center; gap: 12px; margin-right: 40px;">
                <img src="assets/icons/new-logo.png" alt="Logo">
                <a href="index.html" class="text-gradient" style="font-weight: 800; font-size: 20px; line-height: 1; white-space: nowrap; display: inline-block;">SMART FASHION STUDIO</a>
            </div>
            
            <nav class="nav-links" id="main-nav">
                <a href="index.html" class="nav-link">Home</a>
                <a href="products.html" class="nav-link">Men</a>
                <a href="products.html" class="nav-link">Women</a>
                <a href="products.html" class="nav-link">Kids</a>
                <!-- Mobile Only Actions -->
                <div class="d-md-none mt-4 pt-4 border-top">
                    ${user ? `
                        <div class="nav-link" style="color: var(--text-main); font-weight: 600; margin-bottom: 12px;">Hello, ${user.name.split(' ')[0]}</div>
                        <button id="mobile-logout-btn" class="nav-link" style="background: none; border: none; text-align: left; padding: 0; width: 100%; color: var(--secondary);">LOGOUT</button>
                    ` : `
                        <a href="login.html" class="nav-link" style="display:block; margin-bottom:12px;">Login / Sign Up</a>
                    `}
                </div>
            </nav>
            
            <div class="nav-actions" style="margin-left: 60px;">
                <!-- Theme Toggle -->
                <button id="theme-toggle" class="icon-btn" title="Toggle Dark Mode" style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
                    <span class="material-symbols-rounded" style="font-size: 24px;">${currentTheme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
                </button>

                <!-- Search -->
                <div class="search-bar d-none d-md-flex">
                    <span class="material-symbols-rounded" style="font-size: 20px; color: var(--text-muted); margin-right: 8px;">search</span>
                    <input type="text" id="global-search" placeholder="Search products..." autocomplete="off">
                </div>
                
                <div class="action-icons">
                    <!-- Mobile Search Trigger -->
                    <button class="icon-btn d-md-none" onclick="document.querySelector('.mobile-search').classList.toggle('d-none')">
                        <span class="material-symbols-rounded">search</span>
                    </button>

                    <a href="wishlist.html" class="icon-btn" title="Wishlist">
                        <span class="material-symbols-rounded">favorite</span>
                    </a>
                    <a href="cart.html" class="icon-btn" title="Bag">
                        <span class="material-symbols-rounded">shopping_bag</span>
                        <span id="cart-count">0</span>
                    </a>
                    ${user ? `
                        <div class="user-profile d-none d-md-flex">
                            <span class="material-symbols-rounded">person</span>
                            <span class="d-none d-lg-inline" style="font-family: var(--font-nav); font-weight: 500;">${user.name.split(' ')[0]}</span>
                            <button id="logout-btn" style="background: none; border: none; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); margin-left:8px; border-bottom: 1px solid transparent; transition: all 0.2s;">LOGOUT</button>
                        </div>
                    ` : `
                        <a href="login.html" class="btn-login d-none d-md-block" style="background: var(--text-main); color: var(--white); padding: 8px 20px; border-radius: 4px; font-weight: 500; font-size: 13px; letter-spacing: 0.5px;">LOGIN</a>
                    `}
                </div>
            </div>
        </div>
        
        <!-- Mobile Search Bar -->
        <div class="mobile-search d-none p-3 border-bottom bg-white d-md-none">
             <input type="text" id="mobile-search-input" class="form-control" placeholder="Search products...">
        </div>
    `;

    // 1. Attach Search Logic (Desktop & Mobile)
    const handleSearch = (inputId) => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = e.target.value.trim();
                    if (query) window.location.href = `products.html?search=${encodeURIComponent(query)}`;
                }
            });
        }
    };
    handleSearch('global-search');
    handleSearch('mobile-search-input');

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mainNav = document.getElementById('main-nav');
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const icon = mobileToggle.querySelector('span');
            icon.innerText = mainNav.classList.contains('active') ? 'close' : 'menu';
        });
    }

    // 3. Attach Logout Event
    if (user) {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (window.handleLogout) {
                    window.handleLogout();
                } else {
                    window.storage.remove('user');
                    window.location.reload();
                }
            });
        }

        // Mobile Logout
        const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
        if (mobileLogoutBtn) {
            mobileLogoutBtn.addEventListener('click', () => {
                if (window.handleLogout) {
                    window.handleLogout();
                } else {
                    window.storage.remove('user');
                    window.location.reload();
                }
            });
        }
    }

    // 4. Attach Theme Toggle Event
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const doc = document.documentElement;
            const newTheme = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            doc.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);

            // Update Icon
            const icon = themeBtn.querySelector('span');
            icon.innerText = newTheme === 'dark' ? 'light_mode' : 'dark_mode';
        });
    }

    updateCartCount();
    updateFooter(user); // Inject Footer
}

// Global Footer Injector
function updateFooter(user) {
    const footer = window.select('#main-footer');
    if (!footer) return;

    // Apply Premium Class
    footer.className = 'premium-footer';

    footer.innerHTML = `
        <div class="container-custom">
            <div class="row g-4" style="padding-bottom: 40px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div class="col-md-6">
                    <h3 style="font-family: var(--font-heading); font-size: 24px; margin-bottom: 20px; color: white;">Smart Fashion Studio</h3>
                    <p style="opacity: 0.7; font-size: 14px; margin-bottom: 20px; max-width: 400px;">Redefining premium fashion for the modern era. Curated collections, sustainable choices, and seamless experiences.</p>
                    <div style="display: flex; gap: 16px;">
                        <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="white" style="opacity:0.8"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
                        <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="white" style="opacity:0.8"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                        <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="white" style="opacity:0.8"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg></a>
                    </div>
                </div>
                
                <div class="col-md-3 col-6">
                    <h4 style="font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; color: white;">Shop</h4>
                    <ul style="font-size: 14px; opacity: 0.7; line-height: 2.2;">
                        <li><a href="products.html?category=Men">Men</a></li>
                        <li><a href="products.html?category=Women">Women</a></li>
                        <li><a href="products.html?category=Kids">Kids</a></li>
                        <li><a href="products.html">New Arrivals</a></li>
                    </ul>
                </div>

                <div class="col-md-3 col-6">
                    <h4 style="font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; color: white;">Support</h4>
                    <ul style="font-size: 14px; opacity: 0.7; line-height: 2.2;">
                        <li><a href="#">Track Order</a></li>
                        <li><a href="#">Returns & Exchange</a></li>
                        <li><a href="#">Customer Service</a></li>
                        <li><a href="#">Terms & Conditions</a></li>
                    </ul>
                </div>
            </div>
            
            <div style="padding-top: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
                <p style="font-size: 13px; opacity: 0.5;">&copy; 2026 Smart Fashion Studio. All rights reserved.</p>
                <div style="display: flex; gap: 16px; opacity: 0.8; align-items: center;">
                   <span class="material-symbols-rounded" style="color: white;">credit_card</span>
                   <span class="material-symbols-rounded" style="color: white;">payments</span>
                   <span class="material-symbols-rounded" style="color: white;">account_balance</span>
                </div>
            </div>
        </div>
    `;
}

function updateCartCount() {
    const cart = window.storage.get('cart') || [];
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}
