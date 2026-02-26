/**
 * ÉLAN BOUTIQUE - Main JavaScript
 * Luxury Fashion Website Functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initModals();
    initProductActions();
    initQuantitySelector();
    initTabs();
    initGallery();
    initFilters();
    initWishlist();
    initCart();
    initNewsletter();
    initSmoothScroll();
});

/**
 * Header - Scroll effect
 */
function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (!menuToggle || !nav) return;
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if (animatedElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Modal Functionality
 */
function initModals() {
    // Quick View Modal
    const quickViewBtns = document.querySelectorAll('[data-quick-view]');
    const quickViewModal = document.getElementById('quickViewModal');
    
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.quickView;
            openQuickView(productId);
        });
    });
    
    // Close modal buttons
    const closeBtns = document.querySelectorAll('.modal-close, [data-close-modal]');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    
    // Close on backdrop click
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeAllModals();
            }
        });
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function openQuickView(productId) {
    const modal = document.getElementById('quickViewModal');
    if (!modal) return;
    
    // Here you would typically fetch product data
    // For demo, we'll just show the modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

/**
 * Product Actions (Add to cart, wishlist)
 */
function initProductActions() {
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('[data-add-to-cart]');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.addToCart;
            addToCart(productId);
        });
    });
    
    // Add to wishlist buttons
    const wishlistBtns = document.querySelectorAll('[data-add-to-wishlist]');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.addToWishlist;
            toggleWishlist(productId, this);
        });
    });
}

function addToCart(productId) {
    // Get current cart from localStorage
    let cart = JSON.parse(localStorage.getItem('elan_cart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('elan_cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show notification
    showNotification('Item added to cart');
}

function toggleWishlist(productId, btn) {
    let wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
    
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        btn.classList.remove('active');
        showNotification('Removed from wishlist');
    } else {
        wishlist.push(productId);
        btn.classList.add('active');
        showNotification('Added to wishlist');
    }
    
    localStorage.setItem('elan_wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('elan_cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

function updateWishlistCount() {
    const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
    
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    wishlistCountElements.forEach(el => {
        el.textContent = wishlist.length;
        el.style.display = wishlist.length > 0 ? 'flex' : 'none';
    });
}

/**
 * Quantity Selector
 */
function initQuantitySelector() {
    const quantitySelectors = document.querySelectorAll('.quantity-selector');
    
    quantitySelectors.forEach(selector => {
        const decreaseBtn = selector.querySelector('.quantity-decrease');
        const increaseBtn = selector.querySelector('.quantity-increase');
        const valueEl = selector.querySelector('.quantity-value');
        
        if (!decreaseBtn || !increaseBtn || !valueEl) return;
        
        decreaseBtn.addEventListener('click', function() {
            let value = parseInt(valueEl.textContent);
            if (value > 1) {
                valueEl.textContent = value - 1;
            }
        });
        
        increaseBtn.addEventListener('click', function() {
            let value = parseInt(valueEl.textContent);
            if (value < 10) {
                valueEl.textContent = value + 1;
            }
        });
    });
}

/**
 * Tabs
 */
function initTabs() {
    const tabContainers = document.querySelectorAll('[data-tabs]');
    
    tabContainers.forEach(container => {
        const tabBtns = container.querySelectorAll('.tab-btn');
        const tabContents = container.querySelectorAll('.tab-content');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                
                // Remove active from all
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                // Add active to current
                this.classList.add('active');
                const content = container.querySelector(`[data-tab-content="${tabId}"]`);
                if (content) {
                    content.classList.add('active');
                }
            });
        });
    });
}

/**
 * Product Gallery
 */
function initGallery() {
    const galleries = document.querySelectorAll('.product-gallery');
    
    galleries.forEach(gallery => {
        const thumbs = gallery.querySelectorAll('.gallery-thumb');
        const mainImage = gallery.querySelector('.gallery-main img');
        
        if (!mainImage) return;
        
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Remove active from all thumbs
                thumbs.forEach(t => t.classList.remove('active'));
                
                // Add active to clicked thumb
                this.classList.add('active');
                
                // Update main image
                const imgSrc = this.querySelector('img').src;
                mainImage.src = imgSrc;
            });
        });
    });
}

/**
 * Shop Filters
 */
function initFilters() {
    // Mobile filter toggle
    const filterToggle = document.querySelector('.filter-toggle');
    const shopSidebar = document.querySelector('.shop-sidebar');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    
    if (filterToggle && shopSidebar) {
        filterToggle.addEventListener('click', function() {
            shopSidebar.classList.add('active');
            if (sidebarOverlay) {
                sidebarOverlay.classList.add('active');
            }
        });
        
        // Close sidebar
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', function() {
                shopSidebar.classList.remove('active');
                this.classList.remove('active');
            });
        }
    }
    
    // Filter options
    const filterOptions = document.querySelectorAll('.filter-option input');
    filterOptions.forEach(option => {
        option.addEventListener('change', function() {
            // Here you would typically filter products
            console.log('Filter changed:', this.value, this.checked);
        });
    });
}

/**
 * Wishlist Page
 */
function initWishlist() {
    // Load wishlist items on wishlist page
    const wishlistContainer = document.querySelector('.wishlist-items');
    if (!wishlistContainer) return;
    
    const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
    
    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </div>
                <h3>Your wishlist is empty</h3>
                <p>Save your favorite items to your wishlist</p>
                <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
    }
}

/**
 * Cart functionality
 */
function initCart() {
    updateCartCount();
    updateWishlistCount();
    
    // Remove item from cart
    const removeBtns = document.querySelectorAll('[data-remove-from-cart]');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.removeFromCart;
            removeFromCart(productId);
        });
    });
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('elan_cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('elan_cart', JSON.stringify(cart));
    updateCartCount();
    
    // Reload page to update cart display
    window.location.reload();
}

/**
 * Newsletter Form
 */
function initNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                showNotification('Thank you for subscribing!');
                this.reset();
            }
        });
    }
}

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Notification Toast
 */
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification-toast');
    if (existing) {
        existing.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.innerHTML = `
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--color-charcoal);
        color: var(--color-white);
        padding: 1rem 2rem;
        font-size: 0.9rem;
        letter-spacing: 1px;
        z-index: 3000;
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
    });
    
    // Remove after delay
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Countdown Timer (for promotions)
 */
function initCountdown() {
    const countdownEl = document.querySelector('.countdown');
    if (!countdownEl) return;
    
    // Set end date (3 days from now)
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const daysEl = countdownEl.querySelector('[data-countdown="days"]');
        const hoursEl = countdownEl.querySelector('[data-countdown="hours"]');
        const minutesEl = countdownEl.querySelector('[data-countdown="minutes"]');
        const secondsEl = countdownEl.querySelector('[data-countdown="seconds"]');
        
        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Initialize countdown if present
initCountdown();
