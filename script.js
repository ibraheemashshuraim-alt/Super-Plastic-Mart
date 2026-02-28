// Dummy Data for Products
const products = [
    {
        id: 1,
        name: "Premium Plastic Chair",
        urduName: "Premium Plastic ki Kursi",
        category: "furniture",
        price: 1500,
        image: "assets/product_chair.png",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Airtight Storage Container Set",
        urduName: "Airtight Storage Containers",
        category: "storage",
        price: 2200,
        image: "assets/product_storage.png",
        badge: "-20% Off"
    },
    {
        id: 3,
        name: "Microwave Safe Bowls (3 pcs)",
        urduName: "Microwave Payalay",
        category: "kitchen",
        price: 850,
        image: "assets/product_kitchen.png",
        badge: null
    },
    {
        id: 4,
        name: "Outdoor Round Table",
        urduName: "Gol Mez",
        category: "furniture",
        price: 3500,
        image: "assets/product_table.png",
        badge: "New"
    },
    {
        id: 5,
        name: "Kids Lunch Box",
        urduName: "Bachon ka Lunch Box",
        category: "storage",
        price: 450,
        image: "assets/product_lunchbox.png",
        badge: null
    },
    {
        id: 6,
        name: "Plastic Cutlery Set",
        urduName: "Plastic Cutlery Set",
        category: "kitchen",
        price: 350,
        image: "assets/product_cutlery.png",
        badge: null
    }
];

// App State
let cart = [];
let currentFilter = 'all';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');
const cartBtn = document.getElementById('cart-btn');
const cartDropdown = document.getElementById('cart-dropdown');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');

// Initialize
function init() {
    renderProducts();
    setupEventListeners();

    // Check local storage for theme
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';

    const filteredProducts = currentFilter === 'all'
        ? products
        : products.filter(p => p.category === currentFilter);

    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animation = `popIn 0.5s ease-out ${index * 0.1}s forwards`;
        card.style.opacity = '0';

        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = `<span class="product-badge">${product.badge}</span>`;
        }

        card.innerHTML = `
            ${badgeHTML}
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <button class="product-add-to-cart" onclick="addToCart(${product.id})" aria-label="Add to cart">
                <i class="fa-solid fa-plus"></i>
            </button>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name} <br><span class="urdu-text" style="font-size: 0.9em; color: var(--clr-text-muted);">${product.urduName}</span></h3>
                <span class="product-price">Rs ${product.price}</span>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Event Listeners
function setupEventListeners() {
    // Filter logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class
            e.target.classList.add('active');

            currentFilter = e.target.getAttribute('data-filter');
            renderProducts();
        });
    });

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });

    // Cart Toggle
    cartBtn.addEventListener('click', () => {
        cartDropdown.classList.toggle('hidden');
    });

    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartBtn.contains(e.target) && !cartDropdown.contains(e.target)) {
            cartDropdown.classList.add('hidden');
        }
    });
}

// Cart Logic
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if already in cart
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    // Animate badge
    cartBadge.classList.remove('pop-animation');
    void cartBadge.offsetWidth; // trigger reflow
    cartBadge.classList.add('pop-animation');

    updateCartUI();
};

window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

function updateCartUI() {
    // Update badge count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    // Update Dropdown content
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Cart is empty.</p>';
        cartTotalPrice.textContent = 'Rs 0';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let totalValue = 0;

    cart.forEach(item => {
        totalValue += (item.price * item.quantity);
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details" style="flex: 1;">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">Rs ${item.price} x ${item.quantity}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItemEl);
    });

    cartTotalPrice.textContent = `Rs ${totalValue}`;
}

// Run app
document.addEventListener('DOMContentLoaded', init);
