// Product Data with Strict Image Mapping
// Protocol Fix: attached to window for global access

// Categories & Types Mapping
const PRODUCTS_METADATA = [
    // --- MEN'S CATEGORY (IDs 1-187) ---
    { range: [1, 29], category: 'Men', type: 'Hoodie', names: ['Premium Essential Hoodie', 'Urban Fleece Hoodie', 'Streetwear Oversized Hoodie', 'Classic Cotton Hoodie'] },
    { range: [31, 49], category: 'Men', type: 'T-Shirt', names: ['Graphic Print Tee', 'Essential Crew Neck', 'Vintage Wash T-Shirt', 'Striped Cotton Tee'] },
    { range: [51, 99], category: 'Men', type: 'Shirt', names: ['Oxford Casual Shirt', 'Checkered Flannel', 'Slim Fit Formal Shirt', 'Denim Shirt', 'Linen Blend Shirt'] },
    { range: [101, 109], category: 'Men', type: 'Sweatshirt', names: ['Crew Neck Sweatshirt', 'Relaxed Fit Sweatshirt', 'Athletic Pullover'] },
    { range: [111, 119], category: 'Men', type: 'Jeans', names: ['Slim Tapered Jeans', 'Vintage Straight Leg', 'Distressed Denim'] },
    { range: [121, 129], category: 'Men', type: 'Trousers', names: ['Smart Chinos', 'Formal Pleated Trousers', 'Cotton Cargo Pants'] },
    { range: [131, 149], category: 'Men', type: 'Jacket', names: ['Classic Bomber Jacket', 'Denim Trucker', 'Lightweight Windbreaker'] },
    // ID 191 was visually identified as a Men's Jacket
    { range: [191, 191], category: 'Men', type: 'Jacket', names: ['Van Heusen Designer Party Jacket'] },
    { range: [151, 159], category: 'Men', type: 'Kurtas', names: ['Festive Cotton Kurta', 'Embroidered Ethnic Wear', 'Casual Daily Kurta'] },
    { range: [161, 187], category: 'Men', type: 'Shirt', names: ['Printed Resort Shirt', 'Solid Casual Shirt', 'Textured Formal Shirt'] },

    // --- WOMEN'S (Formerly mixed in Men's) ---
    // Excluded 191 (Men's Jacket)
    { range: [189, 189], category: 'Women', type: 'Saree', names: ['Banarasi Silk Saree', 'Kanjivaram Festive Saree'] },
    { range: [193, 199], category: 'Women', type: 'Saree', names: ['Designer Party Wear Saree', 'Traditional Silk'] },

    // --- SHOES (Men's / Unisex) ---
    // Added 229 (Visually identified as Shoes)
    { range: [201, 223], category: 'Men', type: 'Shoes', names: ['Classic White Sneakers', 'Running Trainers', 'Leather Loafers', 'Casual Canvas Shoes'] },
    { range: [229, 229], category: 'Men', type: 'Shoes', names: ['Smart Casual Loafers'] },

    // --- KIDS CATEGORY (IDs 225-251) ---
    // Excluded 229 (Shoes)
    { range: [225, 227], category: 'Kids', type: 'Ethnic', names: ['Boys Festive Kurta', 'Kids Sherwani Set'] },
    { range: [231, 241], category: 'Kids', type: 'Ethnic', names: ['Traditional Dhoti Set', 'Embroidered Jacket Set'] },
    // Skipping 243 (Adult Woman)
    { range: [245, 251], category: 'Kids', type: 'Ethnic', names: ['Girls Lehenga Choli', 'Festive Anarkali', 'Kids Ethnic Gown'] },

    // --- WOMEN'S CATEGORY (IDs 253-279) ---
    { range: [253, 279], category: 'Women', type: 'Ethnic', names: ['Traditional Silk Saree', 'Embroidered Lehenga', 'Festive Anarkali Suit', 'Printed Georgette Saree', 'Designer Party Wear'] }
];

const BRANDS = ['Nike', 'Adidas', 'Puma', 'Zara', 'H&M', 'Levis', 'Jack & Jones', 'Roadster', 'Biba', 'FabIndia', 'Allen Solly', 'Van Heusen'];

window.getAllProducts = function () {
    let products = [];

    PRODUCTS_METADATA.forEach(group => {
        // Iterate through the range with step 2 (Odd numbers only)
        for (let id = group.range[0]; id <= group.range[1]; id += 2) {

            // Generate deterministic random data based on ID
            const brandIndex = id % BRANDS.length;
            const nameIndex = id % group.names.length;
            const basePrice = (id * 10) + 500; // Random-ish price logic
            const discount = (id % 40) + 10; // 10% to 50% discount

            products.push({
                id: id,
                name: `${BRANDS[brandIndex]} ${group.names[nameIndex]}`,
                brand: BRANDS[brandIndex],
                price: basePrice,
                originalPrice: Math.floor(basePrice * (1 + discount / 100)),
                discount: `${discount}% OFF`,
                rating: (4 + (id % 10) / 10).toFixed(1), // 4.0 to 4.9
                reviews: (id * 5) + 20,
                image: `assets/images/product_${id}.jpg`,
                category: group.category,
                description: `Experience the best of style with this premium ${group.type.toLowerCase()} from ${BRANDS[brandIndex]}. Perfect for casual or semi-formal occasions, crafted with high-quality materials.`
            });
        }
    });

    return products;
}

window.getProductsByCategory = function (category) {
    return window.getAllProducts().filter(product => product.category === category);
}

window.getProductById = function (id) {
    return window.getAllProducts().find(p => p.id === parseInt(id));
}
