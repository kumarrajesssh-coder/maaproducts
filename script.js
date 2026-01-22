// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // In a real application, you would send this data to a server
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards and service cards
document.querySelectorAll('.product-card, .service-card, .feature').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Shopping Cart Functionality
let cart = [];

// Product emoji mapping
const productEmojis = {
    'Cold-Pressed Coconut Oil': '🥥',
    'Cold-Pressed Sesame Oil': '🌾',
    'Cold-Pressed Groundnut Oil': '🥜',
    'Cold-Pressed Sunflower Oil': '🌻',
    'Cold-Pressed Mustard Oil': '🟡',
    'Cold-Pressed Rice Bran Oil': '🌾',
    'Cold-Pressed Olive Oil': '🫒',
    'Cold-Pressed Flaxseed Oil': '🌾',
    'Cold-Pressed Almond Oil': '🥜',
    'Cold-Pressed Castor Oil': '🟢',
    'Cold-Pressed Walnut Oil': '🌰',
    'Cold-Pressed Avocado Oil': '🥑'
};

// Product Database with all details and pricing
const productsDatabase = {
    1: {
        id: 1,
        name: 'Cold-Pressed Groundnut Oil',
        category: 'groundnut',
        emoji: '🥜',
        excerpt: 'Nutty flavor groundnut oil, perfect for cooking and health benefits',
        description: 'Cold-pressed groundnut oil extracted from premium quality peanuts. This oil retains all natural nutrients and has a distinct nutty flavor. Perfect for everyday cooking, frying, and also for health-conscious cooking.',
        sizes: [
            { volume: '500ml', price: 26.99 },
            { volume: '1L', price: 49.99 },
            { volume: '5L', price: 229.99 }
        ],
        healthBenefits: [
            '✅ Rich in antioxidants',
            '✅ Supports heart health',
            '✅ Contains Vitamin E',
            '✅ Good for skin and hair',
            '✅ Boosts energy levels'
        ],
        usage: [
            '• Cooking and frying',
            '• Salad dressings',
            '• Roasting vegetables',
            '• Ayurvedic massage',
            '• Skincare applications'
        ],
        rating: 4.7,
        reviews: 189
    },
    2: {
        id: 2,
        name: 'Cold-Pressed Coconut Oil',
        category: 'coconut',
        emoji: '🥥',
        excerpt: 'Pure, unrefined coconut oil extracted using traditional cold-press method',
        description: 'Pure, unrefined coconut oil extracted using traditional cold-press method. This oil retains all natural nutrients, antioxidants, and the authentic coconut flavor. Perfect for cooking, baking, and skincare.',
        sizes: [
            { volume: '500ml', price: 32.99 },
            { volume: '1L', price: 59.99 },
            { volume: '5L', price: 279.99 }
        ],
        healthBenefits: [
            '✅ Supports heart health',
            '✅ Boosts metabolism',
            '✅ Enhances skin and hair health',
            '✅ Rich in medium-chain triglycerides (MCTs)',
            '✅ Natural antimicrobial properties'
        ],
        usage: [
            '• Cooking and frying at medium heat',
            '• Baking and desserts',
            '• Salad dressings',
            '• Hair and skin care',
            '• Ayurvedic massage'
        ],
        rating: 4.8,
        reviews: 234
    },
    3: {
        id: 3,
        name: 'Cold-Pressed Sesame Oil',
        category: 'sesame',
        emoji: '🌾',
        excerpt: 'Rich, aromatic sesame oil with natural antioxidants and nutrients',
        description: 'Rich and aromatic sesame oil extracted from premium quality sesame seeds. This oil has a distinctive nutty flavor and is rich in antioxidants. Perfect for cooking, seasoning, and traditional remedies.',
        sizes: [
            { volume: '500ml', price: 28.99 },
            { volume: '1L', price: 54.99 },
            { volume: '5L', price: 259.99 }
        ],
        healthBenefits: [
            '✅ Rich in antioxidants',
            '✅ Supports oral health',
            '✅ Improves bone strength',
            '✅ Natural anti-inflammatory',
            '✅ Enhances brain function'
        ],
        usage: [
            '• Cooking and seasoning',
            '• Asian cuisine preparation',
            '• Oil pulling for oral health',
            '• Hair and scalp massage',
            '• Ayurvedic treatments'
        ],
        rating: 4.6,
        reviews: 156
    },
    4: {
        id: 4,
        name: 'Cold-Pressed Mustard Oil',
        category: 'mustard',
        emoji: '🟡',
        excerpt: 'Traditional mustard oil with strong flavor and medicinal properties',
        description: 'Traditional cold-pressed mustard oil known for its strong flavor and medicinal properties. Rich in omega-3 fatty acids and selenium. Perfect for cooking, seasoning, and traditional wellness applications.',
        sizes: [
            { volume: '500ml', price: 27.99 },
            { volume: '1L', price: 52.99 },
            { volume: '5L', price: 249.99 }
        ],
        healthBenefits: [
            '✅ Rich in omega-3 fatty acids',
            '✅ Supports cardiovascular health',
            '✅ Natural anti-inflammatory',
            '✅ Improves blood circulation',
            '✅ Contains selenium for immune support'
        ],
        usage: [
            '• Indian cuisine cooking',
            '• Pickling and preservation',
            '• Winter massage therapy',
            '• Hair and skin conditioning',
            '• Traditional remedies'
        ],
        rating: 4.5,
        reviews: 142
    },
    5: {
        id: 5,
        name: 'Cold-Pressed Sunflower Oil',
        category: 'sunflower',
        emoji: '🌻',
        excerpt: 'Light and healthy sunflower oil, rich in Vitamin E',
        description: 'Light and healthy sunflower oil cold-pressed from premium quality sunflower seeds. Rich in Vitamin E and linoleic acid. Perfect for daily cooking, high-heat cooking, and salad dressings.',
        sizes: [
            { volume: '500ml', price: 24.99 },
            { volume: '1L', price: 47.99 },
            { volume: '5L', price: 229.99 }
        ],
        healthBenefits: [
            '✅ Rich in Vitamin E',
            '✅ Supports heart health',
            '✅ Natural antioxidants',
            '✅ Light and easily digestible',
            '✅ Improves cholesterol levels'
        ],
        usage: [
            '• Daily cooking and frying',
            '• High-heat cooking',
            '• Salad dressings',
            '• Baking applications',
            '• Skincare routines'
        ],
        rating: 4.4,
        reviews: 178
    },
    6: {
        id: 6,
        name: 'Cold-Pressed Olive Oil',
        category: 'special',
        emoji: '🫒',
        excerpt: 'Extra virgin olive oil, cold-pressed for maximum health benefits',
        description: 'Premium extra virgin olive oil cold-pressed from finest olives. Rich in polyphenols and natural antioxidants. Perfect for Mediterranean cuisine, salad dressings, and health-conscious cooking.',
        sizes: [
            { volume: '500ml', price: 35.99 },
            { volume: '1L', price: 67.99 },
            { volume: '5L', price: 319.99 }
        ],
        healthBenefits: [
            '✅ Supports heart health',
            '✅ Rich in polyphenols',
            '✅ Anti-inflammatory properties',
            '✅ Reduces oxidative stress',
            '✅ Improves brain function'
        ],
        usage: [
            '• Salad dressings',
            '• Mediterranean cooking',
            '• Dipping for bread',
            '• Finishing dishes',
            '• Skincare applications'
        ],
        rating: 4.9,
        reviews: 267
    },
    7: {
        id: 7,
        name: 'Cold-Pressed Rice Bran Oil',
        category: 'special',
        emoji: '🌾',
        excerpt: 'Heart-healthy rice bran oil with natural antioxidants',
        description: 'Heart-healthy rice bran oil extracted from premium rice bran. Rich in antioxidants and natural vitamins. Perfect for daily cooking, high-heat applications, and health-conscious diets.',
        sizes: [
            { volume: '500ml', price: 25.99 },
            { volume: '1L', price: 49.99 },
            { volume: '5L', price: 239.99 }
        ],
        healthBenefits: [
            '✅ Supports heart health',
            '✅ Balanced fatty acids',
            '✅ Rich in natural antioxidants',
            '✅ Improves cholesterol levels',
            '✅ Light and neutral flavor'
        ],
        usage: [
            '• Daily cooking and frying',
            '• High-heat cooking',
            '• Asian cuisine',
            '• Salad dressings',
            '• Light sautéing'
        ],
        rating: 4.5,
        reviews: 124
    },
    8: {
        id: 8,
        name: 'Cold-Pressed Flaxseed Oil',
        category: 'special',
        emoji: '🌾',
        excerpt: 'Rich in Omega-3 fatty acids, perfect for heart and brain health',
        description: 'Rich in omega-3 fatty acids, flaxseed oil is a nutritional powerhouse. Cold-pressed from premium flaxseeds. Perfect for drizzling, smoothies, and health supplementation.',
        sizes: [
            { volume: '500ml', price: 29.99 },
            { volume: '1L', price: 56.99 },
            { volume: '5L', price: 269.99 }
        ],
        healthBenefits: [
            '✅ Rich in Omega-3 fatty acids',
            '✅ Supports heart and brain health',
            '✅ Promotes joint flexibility',
            '✅ Improves skin health',
            '✅ Natural anti-inflammatory'
        ],
        usage: [
            '• Smoothies and beverages',
            '• Drizzling on salads',
            '• Health supplementation',
            '• Yogurt and oatmeal topping',
            '• Skincare preparations'
        ],
        rating: 4.7,
        reviews: 189
    },
    9: {
        id: 9,
        name: 'Cold-Pressed Almond Oil',
        category: 'special',
        emoji: '🥜',
        excerpt: 'Premium almond oil for cooking and skincare, rich in nutrients',
        description: 'Premium almond oil extracted from finest almonds. Rich in Vitamin E and natural nutrients. Perfect for cooking, baking, and luxurious skincare applications.',
        sizes: [
            { volume: '500ml', price: 38.99 },
            { volume: '1L', price: 74.99 },
            { volume: '5L', price: 349.99 }
        ],
        healthBenefits: [
            '✅ Rich in Vitamin E',
            '✅ Supports heart health',
            '✅ Enhances skin health',
            '✅ Improves cholesterol levels',
            '✅ Natural antioxidants'
        ],
        usage: [
            '• Light cooking and sautéing',
            '• Baking and desserts',
            '• Premium skincare',
            '• Hair conditioning',
            '• Massage oil base'
        ],
        rating: 4.8,
        reviews: 203
    },
    10: {
        id: 10,
        name: 'Cold-Pressed Castor Oil',
        category: 'special',
        emoji: '🟢',
        excerpt: 'Pure castor oil for hair care, skincare, and therapeutic uses',
        description: 'Pure cold-pressed castor oil known for its therapeutic properties. Perfect for hair conditioning, skin care, and wellness applications. Traditional remedy with modern benefits.',
        sizes: [
            { volume: '500ml', price: 22.99 },
            { volume: '1L', price: 43.99 },
            { volume: '5L', price: 209.99 }
        ],
        healthBenefits: [
            '✅ Promotes hair growth',
            '✅ Deeply moisturizes skin',
            '✅ Natural anti-inflammatory',
            '✅ Supports scalp health',
            '✅ Therapeutic properties'
        ],
        usage: [
            '• Hair conditioning and growth',
            '• Scalp massage',
            '• Skin moisturizing',
            '• Eye care',
            '• Therapeutic massage'
        ],
        rating: 4.6,
        reviews: 167
    },
    11: {
        id: 11,
        name: 'Cold-Pressed Walnut Oil',
        category: 'special',
        emoji: '🌰',
        excerpt: 'Delicate walnut oil with nutty flavor, high in Omega-3',
        description: 'Premium walnut oil cold-pressed from finest walnuts. High in omega-3 fatty acids and natural antioxidants. Perfect for salads, light cooking, and nutritional supplementation.',
        sizes: [
            { volume: '500ml', price: 42.99 },
            { volume: '1L', price: 81.99 },
            { volume: '5L', price: 389.99 }
        ],
        healthBenefits: [
            '✅ Rich in Omega-3 fatty acids',
            '✅ Supports brain health',
            '✅ Improves heart health',
            '✅ Natural antioxidants',
            '✅ Anti-inflammatory properties'
        ],
        usage: [
            '• Salad dressings',
            '• Light sautéing',
            '• Health supplementation',
            '• Yogurt and dessert topping',
            '• Smoothie ingredient'
        ],
        rating: 4.7,
        reviews: 145
    },
    12: {
        id: 12,
        name: 'Cold-Pressed Avocado Oil',
        category: 'special',
        emoji: '🥑',
        excerpt: 'Nutritious avocado oil with high smoke point, ideal for cooking',
        description: 'Nutritious avocado oil cold-pressed from premium avocados. High smoke point makes it ideal for high-heat cooking. Rich in monounsaturated fats and natural vitamins.',
        sizes: [
            { volume: '500ml', price: 39.99 },
            { volume: '1L', price: 76.99 },
            { volume: '5L', price: 369.99 }
        ],
        healthBenefits: [
            '✅ High in monounsaturated fats',
            '✅ Supports heart health',
            '✅ Rich in vitamins E and K',
            '✅ Natural antioxidants',
            '✅ Reduces inflammation'
        ],
        usage: [
            '• High-heat cooking',
            '• Sautéing and frying',
            '• Salad dressings',
            '• Skincare applications',
            '• Baking applications'
        ],
        rating: 4.8,
        reviews: 198
    }
};

// Cart Elements
const cartIcon = document.getElementById('cartIcon');
const cartBadge = document.getElementById('cartBadge');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Open Cart
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close Cart
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Add to Cart
document.querySelectorAll('.btn-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.getAttribute('data-product');
        const productPrice = parseFloat(productCard.getAttribute('data-price'));
        const productEmoji = productEmojis[productName] || '🌿';

        addToCart(productName, productPrice, productEmoji);
        
        // Visual feedback
        e.target.textContent = 'Added!';
        e.target.style.background = '#28a745';
        setTimeout(() => {
            e.target.textContent = 'Add to Cart';
            e.target.style.background = '';
        }, 1000);
    });
});

function addToCart(name, price, emoji) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            emoji: emoji,
            quantity: 1
        });
    }
    
    updateCart();
}

// Remove from Cart
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

// Update Quantity
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            updateCart();
        }
    }
}

// Update Cart Display
function updateCart() {
    // Update badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    if (totalItems > 0) {
        cartBadge.classList.remove('hidden');
    } else {
        cartBadge.classList.add('hidden');
    }

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.name}')" title="Remove">🗑️</button>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Make functions globally available for onclick handlers
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// Checkout - redirect to checkout page
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Redirect to checkout page
    window.location.href = 'checkout.html';
});

// Load cart from localStorage on page load
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Save cart to localStorage whenever it's updated
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update addToCart and other cart functions to save to localStorage
const originalAddToCart = addToCart;
addToCart = function(name, price, emoji) {
    originalAddToCart(name, price, emoji);
    saveCartToStorage();
};

const originalRemoveFromCart = removeFromCart;
removeFromCart = function(name) {
    originalRemoveFromCart(name);
    saveCartToStorage();
};

const originalUpdateQuantity = updateQuantity;
updateQuantity = function(name, change) {
    originalUpdateQuantity(name, change);
    saveCartToStorage();
};

// Initialize cart
loadCartFromStorage();
updateCart();

// Newsletter form (handles subscription on all pages)
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value.trim() : '';
        if (email && email.includes('@')) {
            alert('Thanks for subscribing! A 10% code has been sent to ' + email + '.');
            newsletterForm.reset();
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Simple search handler (no backend) — demonstrates interaction
const siteSearch = document.getElementById('siteSearch');
if (siteSearch) {
    siteSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const q = siteSearch.value.trim();
            if (q) {
                // Basic behavior: go to products page and append query param
                window.location.href = 'products.html?search=' + encodeURIComponent(q);
            }
        }
    });
}

