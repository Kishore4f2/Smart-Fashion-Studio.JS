// Checkout Logic
// Protocol Fix: Global Scope

window.initCheckout = () => {
    // Auth Check
    if (!window.storage.get('user')) {
        alert("Please login to proceed to checkout.");
        window.location.href = 'login.html';
        return;
    }

    const totals = window.getCartTotals();

    // Redirect if empty
    if (totals.itemCount === 0) {
        alert('Your cart is empty!');
        window.location.href = 'products.html';
        return;
    }

    document.getElementById('total-items').innerText = totals.itemCount;
    document.getElementById('total-pay').innerText = window.formatPrice(totals.total);

    // Pre-fill user data if available
    const user = window.storage.get('user');
    if (user) {
        document.getElementById('addr-name').value = user.name;
        document.getElementById('addr-mobile').value = user.id.toString().slice(-10); // Mock phone
    }
};

// Toggle Payment Forms
window.togglePaymentForms = () => {
    const method = document.querySelector('input[name="payment"]:checked').value;
    const cardForm = document.getElementById('card-form');
    const upiOptions = document.getElementById('upi-options');

    // Reset All
    cardForm.style.display = 'none';
    upiOptions.style.display = 'none';

    // Show Selected
    if (method === 'card') {
        cardForm.style.display = 'block';
    } else if (method === 'upi') {
        upiOptions.style.display = 'block';
    }
};

// Handle Place Order
window.handlePlaceOrder = () => {
    // Validate Form
    const name = document.getElementById('addr-name').value;
    const mobile = document.getElementById('addr-mobile').value;
    const street = document.getElementById('addr-street').value;
    const city = document.getElementById('addr-city').value;
    const pin = document.getElementById('addr-pin').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (!name || !mobile || !street || !city || !pin) {
        alert('Please fill in all address details.');
        return;
    }

    if (paymentMethod === 'card') {
        // Basic validation for demo
        const inputs = document.querySelectorAll('#card-form input');
        let valid = true;
        inputs.forEach(i => { if (!i.value) valid = false; });
        if (!valid) {
            alert('Please enter valid card details');
            return;
        }
    }

    // Create Order
    const cart = window.getCart();
    const totals = window.getCartTotals();

    const newOrder = {
        id: 'ORD-' + Date.now(),
        date: new Date().toISOString(),
        items: cart,
        total: totals.total,
        address: { name, mobile, street, city, pin },
        paymentMethod: paymentMethod,
        status: 'Placed', // Placed, Shipped, Out for Delivery, Delivered
        statusHistory: [
            { status: 'Placed', time: new Date().toISOString(), completed: true }
        ]
    };

    // Save Order
    const orders = window.storage.get('orders') || [];
    orders.unshift(newOrder); // Newest first
    window.storage.set('orders', orders);

    // Clear Cart
    window.storage.remove('cart');
    if (window.updateCartCount) window.updateCartCount();

    // Success
    alert(`Order Placed Successfully via ${paymentMethod.toUpperCase()}! \nThank you for shopping with Smart Fashion Studio.`);
    window.location.href = 'orders.html';
};

document.addEventListener('DOMContentLoaded', () => {
    window.initCheckout();
});
