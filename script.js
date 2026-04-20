// FILE: script.js

/**
 * P.K. Book Store - Main Script
 * Handles: Loader, Sticky Nav, Mobile Menu, Animations, Product Filtering, Form Validation
 */

// 1. Product Data Array with Details
const products = [
    { 
        id: 1, 
        name: "Maharashtra SSC Board Books Set", 
        category: "maha-board", 
        grade: "Std 1–10", 
        desc: "Complete set per standard", 
        bulk: "Min 50 sets/order", 
        icon: "📚",
        image: "ssc5.jfif",
        author: "Balbharati",
        publisher: "Maharashtra State Bureau",
        isbn: "SSC-MH-2026-01",
        link: "ssc.html",
        basePrice: 1200,
        pricing: [
            { qty: 50, discount: 25 },
            { qty: 200, discount: 35 },
            { qty: 500, discount: 45 }
        ]
    },
    { 
        id: 2, 
        name: "HSC Science & Commerce Set", 
        category: "maha-board", 
        grade: "Std 11–12", 
        desc: "All subjects bundled", 
        bulk: "Min 30 sets/order", 
        icon: "📖",
        image: "hsc.webp",
        author: "Balbharati",
        publisher: "Maharashtra State Bureau",
        isbn: "HSC-MH-2026-02",
        link: "ssc.html",
        basePrice: 1800,
        pricing: [
            { qty: 30, discount: 20 },
            { qty: 100, discount: 30 },
            { qty: 300, discount: 40 }
        ]
    },
    { 
        id: 3, 
        name: "CBSE Primary Books Kit", 
        category: "cbse", 
        grade: "Class 1–5", 
        desc: "NCERT approved", 
        bulk: "Min 50 sets/order", 
        icon: "📗",
        image: "ncrt.webp",
        author: "NCERT Panel",
        publisher: "NCERT / CBSE",
        isbn: "CBSE-P-2026-03",
        link: "cbse.html",
        basePrice: 2500,
        pricing: [
            { qty: 50, discount: 15 },
            { qty: 150, discount: 25 },
            { qty: 400, discount: 35 }
        ]
    },
    { 
        id: 4, 
        name: "CBSE Secondary Books Kit", 
        category: "cbse", 
        grade: "Class 6–10", 
        desc: "Full subject bundle", 
        bulk: "Min 30 sets/order", 
        icon: "📘",
        image: "sec_cbsc.webp",
        author: "NCERT Panel",
        publisher: "NCERT / CBSE",
        isbn: "CBSE-S-2026-04",
        link: "cbse.html",
        basePrice: 3500,
        pricing: [
            { qty: 30, discount: 15 },
            { qty: 100, discount: 25 },
            { qty: 250, discount: 35 }
        ]
    },
    { 
        id: 5, 
        name: "Premium Ball Pen (Blue/Black)", 
        category: "stationery", 
        grade: "All", 
        desc: "Smooth writing, bulk pack", 
        bulk: "Min 500 pcs/order", 
        icon: "🖊️",
        image: "pen.webp",
        author: "P.K. Signature",
        publisher: "P.K. Manufacturing",
        isbn: "STAT-PEN-005",
        link: "stationery.html",
        basePrice: 10,
        pricing: [
            { qty: 500, discount: 40 },
            { qty: 2000, discount: 50 },
            { qty: 5000, discount: 60 }
        ]
    },
    { 
        id: 6, 
        name: "HB Pencil Box (12 pcs)", 
        category: "stationery", 
        grade: "All", 
        desc: "Hexagonal grip pencils", 
        bulk: "Min 200 boxes/order", 
        icon: "✏️",
        image: "hp.jpg",
        author: "Apsara / Nataraj",
        publisher: "Hindustan Pencils",
        isbn: "STAT-PENC-006",
        link: "stationery.html",
        basePrice: 60,
        pricing: [
            { qty: 200, discount: 20 },
            { qty: 500, discount: 30 },
            { qty: 1000, discount: 40 }
        ]
    },
    { 
        id: 7, 
        name: "A4 Notebook (200 pages)", 
        category: "stationery", 
        grade: "College", 
        desc: "Ruled, hard cover", 
        bulk: "Min 100 pcs/order", 
        icon: "📓",
        image: "https://picsum.photos/seed/notebook-a4/800/600",
        author: "Classmate / Navneet",
        publisher: "ITC / Navneet",
        isbn: "STAT-NOTE-007",
        link: "stationery.html",
        basePrice: 80,
        pricing: [
            { qty: 100, discount: 25 },
            { qty: 500, discount: 35 },
            { qty: 1000, discount: 45 }
        ]
    },
    { 
        id: 8, 
        name: "Geometry Compass Box Set", 
        category: "stationery", 
        grade: "Std 6+", 
        desc: "Full instrument set", 
        bulk: "Min 100 sets/order", 
        icon: "📐",
        image: "geo.webp",
        author: "Camelin / Faber-Castell",
        publisher: "Kokuyo Camlin",
        isbn: "STAT-GEOM-008",
        link: "stationery.html",
        basePrice: 150,
        pricing: [
            { qty: 100, discount: 30 },
            { qty: 300, discount: 40 },
            { qty: 500, discount: 50 }
        ]
    },
    { 
        id: 9, 
        name: "Drawing & Sketch Book", 
        category: "art", 
        grade: "All", 
        desc: "A3/A4 available", 
        bulk: "Min 200 pcs/order", 
        icon: "🎨",
        image: "https://picsum.photos/seed/sketchbook/800/600",
        author: "Camelin",
        publisher: "Kokuyo Camlin",
        isbn: "ART-SKET-009",
        link: "art.html",
        basePrice: 120,
        pricing: [
            { qty: 200, discount: 35 },
            { qty: 500, discount: 45 },
            { qty: 1000, discount: 55 }
        ]
    },
    { 
        id: 10, 
        name: "Lab Manual Set (Science)", 
        category: "cbse", 
        grade: "Class 9–12", 
        desc: "Physics, Chem, Bio", 
        bulk: "Min 50 sets/order", 
        icon: "🔬",
        image: "https://picsum.photos/seed/lab-manual/800/600",
        author: "NCERT / Laxmi",
        publisher: "Laxmi Publications",
        isbn: "CBSE-LAB-010",
        link: "cbse.html",
        basePrice: 450,
        pricing: [
            { qty: 50, discount: 20 },
            { qty: 150, discount: 30 },
            { qty: 300, discount: 40 }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    
    // 2. Loader Timeout
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 2000);
    }

    // 3. Sticky Navbar & Scroll Progress
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        }
    });

    // 4. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            const isActive = mobileMenu.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', isActive);
            // Animate links
            if (isActive) {
                mobileLinks.forEach((link, index) => {
                    link.parentElement.style.transitionDelay = `${0.1 * (index + 1)}s`;
                });
            }
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('active');
        });
    });

    // 5. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger counters if this is the about section
                if (entry.target.classList.contains('about-text')) {
                    startCounters();
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // 6. Animated Counters
    let countersStarted = false;
    function startCounters() {
        if (countersStarted) return;
        countersStarted = true;

        const counters = document.querySelectorAll('.count');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // 7. Product Grid Rendering & Filtering
    const productGrid = document.getElementById('product-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productModal = document.getElementById('productModal');
    const modalClose = document.querySelector('.modal-close');
    const searchInput = document.getElementById('searchInput');

    // Wishlist Logic
    window.wishlist = JSON.parse(localStorage.getItem('pk_wishlist')) || [];
    window.subWishlistItems = JSON.parse(localStorage.getItem('pk_sub_wishlist_items')) || {};
    const wishlistToggle = document.getElementById('wishlistToggle');
    const wishlistModal = document.getElementById('wishlistModal');
    const wishlistCount = document.getElementById('wishlistCount');
    const wishlistItems = document.getElementById('wishlistItems');
    const emptyWishlist = document.getElementById('emptyWishlist');
    const wishlistModalClose = document.querySelector('.wishlist-modal-close');

    window.updateWishlistUI = function() {
        if (wishlistCount) wishlistCount.innerText = window.wishlist.length;
        if (wishlistItems) {
            wishlistItems.innerHTML = '';
            if (window.wishlist.length === 0) {
                if (emptyWishlist) emptyWishlist.style.display = 'block';
            } else {
                if (emptyWishlist) emptyWishlist.style.display = 'none';
                
                window.wishlist.forEach(productId => {
                    // Try to find in main products
                    let product = products.find(p => p.id === productId);
                    
                    // If not found in main products, it might be a category-specific product
                    if (!product && window.allCategoryProducts) {
                        product = window.allCategoryProducts.find(p => p.id === productId);
                    }

                    // If still not found, it might be a sub-item
                    if (!product && window.subWishlistItems[productId]) {
                        product = window.subWishlistItems[productId];
                        product.id = productId;
                    }

                    if (product) {
                        const item = document.createElement('div');
                        item.className = 'wishlist-item';
                        item.innerHTML = `
                            <img src="${product.image || 'https://picsum.photos/seed/book/100/100'}" alt="${product.name}">
                            <div class="wishlist-item-info">
                                <h4>${product.name}</h4>
                                <p>${product.category ? product.category.replace('-', ' ') : 'Product'}</p>
                            </div>
                            <button class="remove-wishlist" data-id="${product.id}">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        `;
                        item.querySelector('.remove-wishlist').addEventListener('click', () => {
                            window.toggleWishlist(product.id);
                        });
                        wishlistItems.appendChild(item);
                    }
                });
            }
        }
        localStorage.setItem('pk_wishlist', JSON.stringify(window.wishlist));
        localStorage.setItem('pk_sub_wishlist_items', JSON.stringify(window.subWishlistItems));
        
        // Update heart icons on cards
        document.querySelectorAll('.wishlist-btn, .wishlist-btn-small').forEach(btn => {
            const id = btn.getAttribute('data-id');
            if (window.wishlist.includes(id) || window.wishlist.includes(parseInt(id))) {
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '<i class="far fa-heart"></i>';
            }
        });
    }

    window.toggleWishlist = function(productId, subItemData = null) {
        const index = window.wishlist.indexOf(productId);
        if (index > -1) {
            window.wishlist.splice(index, 1);
            if (subItemData) delete window.subWishlistItems[productId];
        } else {
            window.wishlist.push(productId);
            if (subItemData) window.subWishlistItems[productId] = subItemData;
        }
        window.updateWishlistUI();
    }

    if (wishlistToggle) {
        wishlistToggle.addEventListener('click', () => {
            wishlistModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (wishlistModalClose) {
        wishlistModalClose.addEventListener('click', () => {
            wishlistModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    function renderProducts(filter = 'all', searchQuery = '') {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        
        let filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
        
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.category.toLowerCase().includes(query) || 
                p.desc.toLowerCase().includes(query)
            );
        }

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-id', product.id);
            const isWishlisted = window.wishlist.includes(product.id);
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}">
                            <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                        <img src="${product.image}" alt="${product.name}" class="card-image" referrerPolicy="no-referrer">
                        <span class="category">${product.category.replace('-', ' ')}</span>
                        <h4>${product.name}</h4>
                        <p>${product.grade}</p>
                        <div class="click-hint">Click for Details</div>
                    </div>
                    <div class="card-back">
                        <h4>Bulk Details</h4>
                        <p>${product.desc}</p>
                        <div class="bulk-info">${product.bulk}</div>
                        <a href="${product.link}" class="btn btn-accent btn-sm" style="margin-top: 20px; width: 100%;">View All Books</a>
                        <p style="margin-top: 10px; font-size: 0.7rem; opacity: 0.8;">*Click card for quick specs</p>
                    </div>
                </div>
            `;
            
            // Handle click on card (but not on the "View All" button or wishlist button)
            card.addEventListener('click', (e) => {
                if (e.target.closest('.wishlist-btn')) {
                    window.toggleWishlist(product.id);
                    return;
                }
                if (!e.target.closest('.btn')) {
                    openProductModal(product);
                }
            });
            productGrid.appendChild(card);
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const filterContainer = document.querySelector('.filter-container');
            if (filterContainer) {
                const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
                renderProducts(activeFilter, e.target.value);
            } else {
                // If on a category page, trigger a custom event or call a global search handler
                const event = new CustomEvent('pk-search', { detail: e.target.value });
                window.dispatchEvent(event);
            }
        });
    }

    // Make openProductModal globally accessible
    window.openProductModal = function(product) {
        if (!productModal) return;
        
        document.getElementById('modalIcon').innerText = product.icon;
        document.getElementById('modalCategory').innerText = product.category.replace('-', ' ');
        document.getElementById('modalTitle').innerText = product.name;
        document.getElementById('modalAuthor').innerText = product.author;
        document.getElementById('modalPublisher').innerText = product.publisher;
        document.getElementById('modalIsbn').innerText = product.isbn;
        document.getElementById('modalGrade').innerText = product.grade;
        
        const pricingList = document.getElementById('modalPricing');
        pricingList.innerHTML = '';
        product.pricing.forEach(p => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${p.qty}+ Units:</span> <strong>${p.discount}% Off</strong>`;
            pricingList.appendChild(li);
        });

        window.initModalCalculator(product);

        productModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    };

    window.initModalCalculator = function(product) {
        const qtyInput = document.getElementById('modalQty');
        const totalDisplay = document.getElementById('modalTotal');
        
        if (!qtyInput || !totalDisplay) return;

        function updateCalculator() {
            const qty = parseInt(qtyInput.value) || 0;
            let discount = 0;
            
            // Find applicable discount
            const sortedPricing = [...product.pricing].sort((a, b) => b.qty - a.qty);
            const applicablePricing = sortedPricing.find(p => qty >= p.qty);
            if (applicablePricing) {
                discount = applicablePricing.discount;
            }
            
            const basePrice = product.basePrice || 100; // Fallback
            const total = qty * basePrice * (1 - discount / 100);
            totalDisplay.innerText = `₹${Math.round(total).toLocaleString()}`;
        }

        qtyInput.value = product.pricing[0].qty; // Set default to min bulk qty
        qtyInput.oninput = updateCalculator;
        updateCalculator();
    };

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            productModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                productModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.getAttribute('data-filter'));
        });
    });

    // Initial render
    renderProducts();
    updateWishlistUI();

    // 8. Form Validation & Toast
    const inquiryForm = document.getElementById('inquiryForm');
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    function handleFormSubmit(form, successMsg) {
        if (!form) return;
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation check
            const phoneInput = form.querySelector('input[type="tel"]');
            if (phoneInput && phoneInput.value.length < 10) {
                alert('Please enter a valid phone number');
                return;
            }

            // Simulate API call
            const submitBtn = form.querySelector('button');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success
                if (toast) {
                    toast.innerText = successMsg;
                    showToast();
                }
                form.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    handleFormSubmit(inquiryForm, 'Inquiry sent successfully!');
    handleFormSubmit(contactForm, 'Message sent successfully!');

    function showToast() {
        if (toast) {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    // 9. Smooth Scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});
