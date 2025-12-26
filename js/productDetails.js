// Product Details Logic
// Protocol Fix: Global Scope

window.renderProductDetails = (product) => {
    if (!product) {
        document.body.innerHTML = '<h1 class="text-center mt-5">Product Not Found</h1>';
        return;
    }

    // Set Meta
    document.title = `${product.name} | Smart Fashion Studio`;

    // Render Images
    const thumbContainer = document.querySelector('#thumbnails');
    const mainImg = document.querySelector('#main-img');

    // Main Image
    // Fix: usage of product.image (singular) as per data.js refactor
    mainImg.src = product.image;

    // Thumbnails (Simulated generic thumbnails + main image since we only have 1 real image per product)
    thumbContainer.innerHTML = [product.image, product.image, product.image].map((img, index) => `
        <img src="${img}" class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeImage(this, '${img}')">
    `).join('');

    // Info
    document.querySelector('#pdp-brand').innerText = product.brand;
    document.querySelector('#pdp-name').innerText = product.name;

    // Price
    document.querySelector('.pdp-price').innerText = window.formatPrice(product.price);
    if (product.originalPrice > product.price) {
        document.querySelector('.price-original').innerText = window.formatPrice(product.originalPrice);
        document.querySelector('.discount-label').innerText = `(${product.discount})`;
    }

    // Size Helper
    window.selectedSize = 'M'; // Default
    const sizeContainer = document.querySelector('#size-container');
    const sizes = ['S', 'M', 'L', 'XL', 'XXL']; // Generic sizes
    sizeContainer.innerHTML = sizes.map(size => `
        <button class="size-btn ${size === 'M' ? 'selected' : ''}" onclick="selectSize(this, '${size}')">${size}</button>
    `).join('');

    // Delivery Sim
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 4);
    document.querySelector('#delivery-date').innerText = `Get it by ${deliveryDate.toDateString()}`;

    // Helper Functions attached to window for HTML events
    window.changeImage = (el, src) => {
        mainImg.src = src;
        document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
        el.classList.add('active');
    };

    window.selectSize = (el, size) => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
        el.classList.add('selected');
        window.selectedSize = size;
    };

    window.handleAddToCart = () => {
        window.addToCart(product.id, window.selectedSize);
    };

    window.handleBuyNow = () => {
        window.addToCart(product.id, window.selectedSize);
        window.location.href = 'checkout.html';
    }
};

// Image Zoom Logic
window.setupZoom = () => {
    const container = document.querySelector('.main-image');
    const img = document.querySelector('#main-img');

    if (!container || !img) return;

    container.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = container.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;

        img.style.transformOrigin = `${x * 100}% ${y * 100}%`;
        img.style.transform = 'scale(2)'; // 2x Zoom
    });

    container.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const product = window.getProductById(id);

    window.renderProductDetails(product);
    window.setupZoom();
});
