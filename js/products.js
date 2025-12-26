// Render Single Product Card (Myntra Style)
// Protocol Fix: attached to globals

window.createProductCard = (product) => {
    // Helper for formatting price if not present
    const format = (p) => '₹' + p.toLocaleString('en-IN');

    return `
        <div class="col-6 col-md-3 col-lg-3">
            <div class="product-card fade-in" onclick="window.location.href='product-details.html?id=${product.id}'">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    
                    <!-- Rating Badge (Bottom Left) -->
                    <div class="rating-badge">
                        ${product.rating} <span class="material-symbols-rounded">star</span> | ${product.reviews}
                    </div>

                    <!-- Wishlist (Top Right) -->
                    <button class="wishlist-btn-card" onclick="event.stopPropagation(); window.toggleWishlist(this, ${product.id})">
                        <span class="material-symbols-rounded" style="color: ${window.isInWishlist(product.id) ? '#FF3F6C' : '#292D32'}; font-size: 20px; font-variation-settings: 'FILL' ${window.isInWishlist(product.id) ? 1 : 0};">favorite</span>
                    </button>

                    <!-- Add to Cart (Slide Up) -->
                    <div class="add-to-cart-overlay">
                        <button class="btn btn-primary w-100" onclick="event.stopPropagation(); addToCart(${product.id})">
                            ADD TO BAG
                        </button>
                    </div>
                </div>
                
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-price-box">
                        <span class="price-current">${format(product.price)}</span>
                        ${product.originalPrice > product.price ? `<span class="price-original">${format(product.originalPrice)}</span>` : ''}
                        ${product.discount ? `<span class="discount-label">(${product.discount})</span>` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
};

// Render List of Products to Container
window.renderProducts = (products, containerId) => {
    const container = window.select(`#${containerId}`);
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<div class="col-12 text-center p-5"><h3>No products found!</h3></div>';
        return;
    }

    container.innerHTML = products.map(product => window.createProductCard(product)).join('');
};

// Filter Logic
window.filterProducts = (products, filters) => {
    return products.filter(product => {
        let match = true;
        if (filters.category && product.category !== filters.category) match = false;
        if (filters.brand && product.brand !== filters.brand) match = false;
        // Add more filters as needed
        return match;
    });
};

// Sort Logic
window.sortProducts = (products, sortType) => {
    const sorted = [...products];
    if (sortType === 'price-low') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortType === 'price-high') {
        sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
};

// Global handlers

// Check if item is in wishlist
window.isInWishlist = (id) => {
    const wishlist = window.storage.get('wishlist') || [];
    return wishlist.includes(id);
};

// Toggle Wishlist with UI update
window.toggleWishlist = (btn, id) => {
    let wishlist = window.storage.get('wishlist') || [];
    const index = wishlist.indexOf(id);
    const icon = btn.querySelector('span');

    if (index === -1) {
        // Add
        wishlist.push(id);
        icon.style.color = '#FF3F6C'; // Pink/Red
        icon.style.fontVariationSettings = "'FILL' 1";
        // alert('Added to Wishlist');
    } else {
        // Remove
        wishlist.splice(index, 1);
        icon.style.color = '#292D32'; // Dark Grey
        icon.style.fontVariationSettings = "'FILL' 0";
        // alert('Removed from Wishlist');
    }

    window.storage.set('wishlist', wishlist);

    // Animate
    btn.style.transform = "scale(1.2)";
    setTimeout(() => btn.style.transform = "scale(1)", 200);
};

window.addToCart = (id) => {
    // Auth Check
    if (!window.storage.get('user')) {
        alert("Please login to add items to your cart.");
        window.location.href = 'login.html';
        return;
    }

    // In real app calls cart.js logic
    const cart = window.storage.get('cart') || [];
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        // Fetch product details to add to cart
        const product = window.getProductById(id);
        if (product) {
            cart.push({ ...product, quantity: 1 });
        }
    }
    window.storage.set('cart', cart);
    if (window.updateCartCount) window.updateCartCount();
    alert('Added to Bag');
};
