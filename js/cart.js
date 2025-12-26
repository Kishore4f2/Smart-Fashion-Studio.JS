// Cart Logic
// Protocol Fix: Global Scope

// Get Cart from Storage
window.getCart = () => window.storage.get('cart') || [];

// Save Cart
const saveCart = (cart) => {
    window.storage.set('cart', cart);
    window.updateCartCount();
};

// Add to Cart
window.addToCart = (productId, size = 'M') => {
    // Auth Check
    if (!window.storage.get('user')) {
        alert("Please login to add items to your cart.");
        window.location.href = 'login.html';
        return;
    }

    const cart = window.getCart();
    const existingItem = cart.find(item => item.id === productId && item.selectedSize === size);

    // Fetch product details
    const product = window.getProductById(productId);
    if (!product) return;

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image, // Fixed: using singular 'image' property
            brand: product.brand,
            selectedSize: size,
            quantity: 1,
            discount: product.discount
        });
    }

    saveCart(cart);
    alert('Item added to cart!');

    // Dispatch event for UI updates
    window.dispatchEvent(new Event('cart-updated'));
};

// Remove from Cart
window.removeFromCart = (productId, size) => {
    let cart = window.getCart();
    cart = cart.filter(item => !(item.id === productId && item.selectedSize === size));
    saveCart(cart);
    window.dispatchEvent(new Event('cart-updated'));
};

// Update Quantity
window.updateQuantity = (productId, size, change) => {
    const cart = window.getCart();
    const item = cart.find(item => item.id === productId && item.selectedSize === size);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            window.removeFromCart(productId, size);
            return;
        }
        saveCart(cart);
        window.dispatchEvent(new Event('cart-updated'));
    }
};

// Coupon Logic
window.appliedCoupon = null; // Store current coupon

window.applyCoupon = (code) => {
    const cart = window.getCart();

    // Validate Cart Minimum
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (code.toUpperCase() === 'NEW2026') {
        if (subtotal >= 2499) {
            window.appliedCoupon = { code: 'NEW2026', type: 'flat', amount: 500 };
            alert('Coupon Applied! You saved ₹500.');
            window.dispatchEvent(new Event('cart-updated'));
            return true;
        } else {
            alert('Cart value must be above ₹2499 to use this coupon.');
            return false;
        }
    } else {
        alert('Invalid Coupon Code');
        return false;
    }
};

window.removeCoupon = () => {
    window.appliedCoupon = null;
    window.dispatchEvent(new Event('cart-updated'));
};

// Get Cart Totals
window.getCartTotals = () => {
    const cart = window.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let discount = 0;
    if (window.appliedCoupon) {
        // Re-validate min order
        if (subtotal >= 2499) {
            discount = window.appliedCoupon.amount;
        } else {
            window.appliedCoupon = null; // Auto-remove if cart drops below limit
        }
    }

    const total = subtotal - discount;
    const platformFee = 0; // Free for now

    return { subtotal, discount, total, itemCount: cart.length };
};

// Update Cart Count (Already in utils.js but ensuring overlap doesn't break)
// window.updateCartCount is defined in utils.js. We can use it directly.

// Initialize Cart Count on Load
document.addEventListener('DOMContentLoaded', () => {
    if (window.updateCartCount) window.updateCartCount();
});
