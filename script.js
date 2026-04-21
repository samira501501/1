// Product Data
const products = [
    {
        id: 1,
        name: "Rouge Velours Luminous",
        category: "Lèvres",
        price: 340.00,
        image: "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Un rouge à lèvres iconique à la texture crémeuse et au fini velouté. Sa formule riche en pigments offre une couleur intense et une tenue impeccable tout au long de la journée.",
        colors: [
            { name: "Rouge Passion", class: "color-rouge" },
            { name: "Nude Délicat", class: "color-nude" },
            { name: "Rose Poudré", class: "color-rose" }
        ]
    },
    {
        id: 2,
        name: "Fond de Teint Soie Hydratant",
        category: "Teint",
        price: 495.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/fb79e7facf701176d4113527c284613f.png",
        description: "Une couvrance parfaite et naturelle qui laisse respirer la peau. Infusé d'actifs hydratants, il lisse le grain de peau pour un teint radieux et unifié pendant 24h.",
        colors: [
            { name: "Ivoire", class: "color-ivory" },
            { name: "Beige Naturel", class: "color-beige" },
            { name: "Hâlé", class: "color-tan" }
        ]
    },
    {
        id: 3,
        name: "Palette Ombre Élégance",
        category: "Yeux",
        price: 620.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/c924006882e8e313d445a3a5394e4729.png",
        description: "Une sélection de teintes haute couture pour magnifier votre regard. Des textures soyeuses faciles à estomper, allant du mat profond au nacré lumineux.",
        colors: [
            { name: "Harmonie Pastel", class: "color-pastel" },
            { name: "Tons Neutres", class: "color-neutral" },
            { name: "Reflets Chauds", class: "color-warm" }
        ]
    },
    {
        id: 4,
        name: "Gloss Envoûtant",
        category: "Lèvres",
        price: 285.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/6b7a0f4f93839573bf046e149d4927df.png",
        description: "Brillance miroir et volume instantané. Sa formule non collante nourrit vos lèvres tout en les parant d'un éclat irrésistible et longue durée.",
        colors: [
            { name: "Pêche Douce", class: "color-nude" },
            { name: "Cerise Éclatante", class: "color-rouge" },
            { name: "Rose Bonbon", class: "color-rose" }
        ]
    },
    {
        id: 5,
        name: "Enlumineur Liquide",
        category: "Teint",
        price: 380.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/deedb7bd74bda43f062a09aab2ee1ec8.png",
        description: "Capturez la lumière avec cet enlumineur fluide ultra-fin. Quelques gouttes suffisent pour sculpter votre visage et lui donner un éclat 'glowy' spectaculaire.",
        colors: [
            { name: "Doux Clair", class: "color-ivory" },
            { name: "Soleil Doré", class: "color-tan" },
            { name: "Reflet Perle", class: "color-beige" }
        ]
    },
    {
        id: 6,
        name: "Mascara Noir Infini",
        category: "Yeux",
        price: 320.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/a28e1387642c86f2d2e0cf446b2137aa.png",
        description: "Volume, longueur et courbure extrême. Sa brosse haute précision capture chaque cil pour un regard noir intense et démultiplié, sans paquets.",
        colors: [
            { name: "Noir Profond", class: "color-neutral" },
            { name: "Brun Intense", class: "color-warm" },
            { name: "Bleu Nuit", class: "color-pastel" }
        ]
    },
    {
        id: 7,
        name: "Crayon Lèvres Précision",
        category: "Lèvres",
        price: 220.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/6607c1b7eb717dfbd3c228b61e4c5148.png",
        description: "Le compagnon indispensable pour des lèvres parfaitement dessinées. Sa mine tendre glisse sur la peau pour définir les contours et prolonger la tenue du rouge à lèvres.",
        colors: [
            { name: "Carmin", class: "color-rouge" },
            { name: "Vieux Rose", class: "color-rose" },
            { name: "Chocolat", class: "color-nude" }
        ]
    },
    {
        id: 8,
        name: "Blush Poudre Radiance",
        category: "Teint",
        price: 420.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/4621032a92cb428ad640c105b944b39c.png",
        description: "Un effet bonne mine immédiat. Sa texture légère dépose un voile de couleur fraîche et lumineuse sur les pommettes pour un teint réveillé et plein de vitalité.",
        colors: [
            { name: "Corail", class: "color-tan" },
            { name: "Rosé", class: "color-rose" },
            { name: "Pêche", class: "color-beige" }
        ]
    },
    {
        id: 9,
        name: "Eyeliner Fard Liquide",
        category: "Yeux",
        price: 290.00,
        image: "https://d3t32hsnjxo7q6.cloudfront.net/i/4e88f928ad91c88e2ecb8596431ce799.png",
        description: "Tracez des lignes nettes et audacieuses avec une facilité déconcertante. Séchage rapide, tenue 'waterproof' et pigments extra-noirs pour un regard souligné toute la nuit.",
        colors: [
            { name: "Encre Noire", class: "color-neutral" },
            { name: "Bronze Émeraude", class: "color-pastel" },
            { name: "Prune", class: "color-warm" }
        ]
    }
];

// State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountElement = document.querySelector('.cart-count');
const totalPriceElement = document.getElementById('total-price');

// Product Detail Modal Elements
const productModal = document.getElementById('product-modal');
const productDetailContent = document.getElementById('product-detail-content');
const closeProductModalBtn = document.getElementById('close-product-modal');

// Functions

// Render the product catalog
function renderProducts() {
    productGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card reveal';
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price.toFixed(2)} Dhs</p>
                <div class="product-colors">
                    ${product.colors.map(color => `<div class="color-dot ${color.class}" title="${color.name}"></div>`).join('')}
                </div>
                <button class="btn-add-cart" onclick="event.stopPropagation(); quickAddToCart(${product.id})">Ajouter</button>
            </div>
        `;
        // Open detailed view on card click
        card.addEventListener('click', () => openProductDetail(product.id));
        productGrid.appendChild(card);
    });
    
    // Re-observe new elements for reveal animation
    if (window.observer) {
        document.querySelectorAll('.reveal').forEach(el => window.observer.observe(el));
    }
}

// Product Detail Logic
function openProductDetail(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Inject Shopify-style content
    productDetailContent.innerHTML = `
        <div class="product-detail-view">
            <div class="product-detail-left">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-right">
                <span class="detail-category">${product.category}</span>
                <h2 class="detail-title">${product.name}</h2>
                <p class="detail-price">${product.price.toFixed(2)} Dhs</p>
                <p class="detail-description">${product.description}</p>
                
                <div class="detail-options-group">
                    <span class="options-label">Sélectionner une teinte</span>
                    <div class="detail-colors">
                        ${product.colors.map((color, index) => `
                            <div class="detail-color-option ${color.class} ${index === 0 ? 'active' : ''}" 
                                 data-name="${color.name}" 
                                 onclick="selectDetailColor(this)"></div>
                        `).join('')}
                    </div>
                </div>

                <div class="detail-actions">
                    <div class="qty-input-container">
                        <button class="qty-input-btn" onclick="updateDetailQty(-1)">-</button>
                        <span class="qty-number" id="detail-qty">1</span>
                        <button class="qty-input-btn" onclick="updateDetailQty(1)">+</button>
                    </div>
                    <button class="btn-primary" onclick="addToCartFromDetail(${product.id})" style="flex: 1; border: none; cursor: pointer;">
                        Ajouter au panier
                    </button>
                </div>
            </div>
        </div>
    `;

    productModal.classList.add('show');
    productModal.style.opacity = '1';
    productModal.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';
}

function closeProductDetail() {
    productModal.classList.remove('show');
    productModal.style.opacity = '0';
    productModal.style.visibility = 'hidden';
    document.body.style.overflow = '';
}

function selectDetailColor(el) {
    const options = el.parentElement.querySelectorAll('.detail-color-option');
    options.forEach(opt => opt.classList.remove('active'));
    el.classList.add('active');
}

function updateDetailQty(change) {
    const qtyEl = document.getElementById('detail-qty');
    let currentQty = parseInt(qtyEl.innerText);
    currentQty = Math.max(1, currentQty + change);
    qtyEl.innerText = currentQty;
}

// Cart Functions
function addToCart(product, colorName, quantity = 1) {
    const existingItem = cart.find(item => item.id === product.id && item.color === colorName);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            color: colorName,
            quantity: quantity
        });
    }
    
    updateCartUI();
    openCart();
}

function quickAddToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) addToCart(product, product.colors[0].name, 1);
}

function addToCartFromDetail(id) {
    const product = products.find(p => p.id === id);
    const selectedColorEl = document.querySelector('.detail-color-option.active');
    const colorName = selectedColorEl ? selectedColorEl.getAttribute('data-name') : product.colors[0].name;
    const qty = parseInt(document.getElementById('detail-qty').innerText);
    
    addToCart(product, colorName, qty);
    closeProductDetail();
}

function removeFromCart(productId, colorName) {
    cart = cart.filter(item => !(item.id === productId && item.color === colorName));
    updateCartUI();
}

function updateQuantity(productId, colorName, newQuantity) {
    if (newQuantity < 1) return;
    const item = cart.find(item => item.id === productId && item.color === colorName);
    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
    }
}

function updateCartUI() {
    const totalCount = cart.reduce((count, item) => count + item.quantity, 0);
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    cartCountElement.textContent = totalCount;
    totalPriceElement.textContent = `${totalPrice.toFixed(2)} Dhs`;
    
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#999; margin-top:2rem;">Votre panier est vide.</p>';
        return;
    }
    
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-color">Teinte: ${item.color}</div>
                <div class="cart-item-price">${item.price.toFixed(2)} Dhs</div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, '${item.color}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, '${item.color}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="item-remove" onclick="removeFromCart(${item.id}, '${item.color}')">Supprimer</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(itemEl);
    });
}

// Sidebar/Modal Controls
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('show');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
}

// Checkout Logic
const checkoutModal = document.getElementById('checkout-modal');
const successModal = document.getElementById('success-modal');

document.querySelector('.btn-checkout').addEventListener('click', () => {
    if (cart.length === 0) return alert('Panier vide');
    document.getElementById('checkout-total-val').textContent = totalPriceElement.textContent;
    checkoutModal.classList.add('show');
    closeCart();
});

document.getElementById('close-checkout-form').addEventListener('click', () => checkoutModal.classList.remove('show'));

document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const prenom = document.getElementById('prenom').value;
    checkoutModal.classList.remove('show');
    document.getElementById('success-name').textContent = prenom;
    successModal.classList.add('show');
    cart = [];
    updateCartUI();
    e.target.reset();
});

document.getElementById('close-success').addEventListener('click', () => successModal.classList.remove('show'));

// Global Observers & Init
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Observer
    const observerOptions = { threshold: 0.1 };
    window.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, observerOptions);

    renderProducts();
    updateCartUI();

    // Icon listeners
    cartIcon.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    // Product Modal listeners
    closeProductModalBtn.addEventListener('click', closeProductDetail);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeProductDetail();
    });
});

