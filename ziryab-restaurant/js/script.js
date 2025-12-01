// ============================================
// ZIRYAB RESTAURANT - INTERACTIVE FEATURES
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // NAVIGATION
    // ============================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Sticky Navigation with Scroll Effect
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class for styling
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(45deg) translateY(10px)' 
            : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(-45deg) translateY(-10px)' 
            : 'none';
    });
    
    // Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                
                // Reset hamburger icon
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Elements to animate on scroll
    const animateElements = document.querySelectorAll(`
        .menu-item,
        .review-card,
        .gallery-item,
        .feature-item,
        .info-block,
        .stat-item,
        .scanned-menu-item
    `);
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        fadeInObserver.observe(el);
    });
    
    // ============================================
    // RESERVATION FORM
    // ============================================
    const reservationForm = document.getElementById('reservationForm');
    
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(reservationForm);
            const data = Object.fromEntries(formData);
            
            // Show success message (in production, this would send to a server)
            showNotification('success', 'Réservation confirmée! Nous vous contacterons bientôt.');
            
            // Reset form
            reservationForm.reset();
        });
    }
    
    // ============================================
    // NOTIFICATION SYSTEM
    // ============================================
    function showNotification(type, message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 2rem;
            background: ${type === 'success' ? '#1a5f1a' : '#6b1e3d'};
            color: #fff;
            padding: 1.5rem 2rem;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideIn 0.4s ease-out;
            border: 1px solid ${type === 'success' ? '#2d7a2d' : '#8b2551'};
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.4s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 400);
        }, 5000);
    }
    
    // Add notification animations to document
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 1rem;
            font-weight: 600;
        }
        
        .notification-content i {
            font-size: 1.5rem;
        }
    `;
    document.head.appendChild(style);
    
    // ============================================
    // HERO CTA BUTTONS - Smooth Scroll
    // ============================================
    const ctaButtons = document.querySelectorAll('.hero-cta .btn');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            
            // Only prevent default for anchor links (not tel: links)
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ============================================
    // MENU ITEM INTERACTIONS
    // ============================================
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const viewBtn = item.querySelector('.btn-view');
        
        if (viewBtn) {
            viewBtn.addEventListener('click', () => {
                const dishName = item.querySelector('h3').textContent;
                showNotification('success', `Découvrez notre ${dishName}! Réservez une table pour le déguster.`);
            });
        }
    });
    
    // ============================================
    // PARALLAX EFFECT FOR HERO
    // ============================================
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
            }
        });
    }
    
    // ============================================
    // ACTIVE SECTION HIGHLIGHTING IN NAV
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Add active state styles
    const activeStyle = document.createElement('style');
    activeStyle.textContent = `
        .nav-link.active {
            color: var(--color-gold);
        }
        
        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(activeStyle);
    
    // ============================================
    // GALLERY LIGHTBOX (Simple Implementation)
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const imgSrc = img.getAttribute('src');
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${imgSrc}" alt="Gallery Image">
                </div>
            `;
            
            lightbox.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(10, 17, 40, 0.95);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 2rem;
                cursor: pointer;
                animation: fadeIn 0.3s ease-out;
            `;
            
            const content = lightbox.querySelector('.lightbox-content');
            content.style.cssText = `
                max-width: 90%;
                max-height: 90vh;
                position: relative;
            `;
            
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.style.cssText = `
                position: absolute;
                top: -3rem;
                right: 0;
                font-size: 3rem;
                color: var(--color-gold);
                cursor: pointer;
                transition: var(--transition);
            `;
            
            const lightboxImg = lightbox.querySelector('img');
            lightboxImg.style.cssText = `
                max-width: 100%;
                max-height: 90vh;
                border-radius: 16px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            `;
            
            document.body.appendChild(lightbox);
            
            // Close lightbox
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox || e.target === closeBtn) {
                    lightbox.style.animation = 'fadeOut 0.3s ease-out';
                    setTimeout(() => lightbox.remove(), 300);
                }
            });
            
            closeBtn.addEventListener('mouseenter', () => {
                closeBtn.style.transform = 'rotate(90deg)';
            });
            
            closeBtn.addEventListener('mouseleave', () => {
                closeBtn.style.transform = 'rotate(0)';
            });
        });
    });
    
    // Add lightbox animations
    const lightboxStyle = document.createElement('style');
    lightboxStyle.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(lightboxStyle);
    
    // ============================================
    // LAZY LOADING FOR IMAGES
    // ============================================
    // ============================================
    // LAZY LOADING FOR IMAGES
    // ============================================
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // If image is already loaded, show it immediately
                if (img.complete) {
                    img.style.opacity = '1';
                    img.style.transition = 'opacity 0.6s ease-out';
                } else {
                    // Otherwise wait for load
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.6s ease-out';
                    
                    img.onload = () => {
                        img.style.opacity = '1';
                    };
                    
                    // Fallback if onload doesn't trigger
                    setTimeout(() => {
                        img.style.opacity = '1';
                    }, 1000);
                }
                
                imageObserver.unobserve(img);
            }
        });
    }, { rootMargin: '100px' });
    
    images.forEach(img => {
        // Initialize opacity based on load state
        if (!img.complete) {
            img.style.opacity = '0';
        } else {
             img.style.opacity = '1';
        }
        imageObserver.observe(img);
    });
    
    // ============================================
    // DYNAMIC YEAR IN FOOTER
    // ============================================
    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) {
        const currentYear = new Date().getFullYear();
        footerBottom.innerHTML = footerBottom.innerHTML.replace('2025', currentYear);
    }
    
    // ============================================
    // FORM VALIDATION ENHANCEMENT
    // ============================================
    const formInputs = document.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        // Add floating label effect
        input.addEventListener('focus', () => {
            input.style.borderColor = 'var(--color-gold)';
            input.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.2)';
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                input.style.boxShadow = 'none';
            }
        });
        
        // Real-time validation
        input.addEventListener('input', () => {
            if (input.validity.valid) {
                input.style.borderColor = 'var(--color-gold)';
            } else if (input.value) {
                input.style.borderColor = 'var(--color-terracotta)';
            }
        });
    });
    
    // ============================================
    // PERFORMANCE: Reduce animations on mobile
    // ============================================
    if (window.innerWidth <= 768) {
        // Disable parallax on mobile for better performance
        if (hero) {
            hero.style.backgroundAttachment = 'scroll';
        }
    }
    
    // ============================================
    // CURSOR TRAIL EFFECT (Premium touch)
    // ============================================
    let cursorTrail = [];
    const maxTrailLength = 10;
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: var(--color-gold);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                opacity: 0.6;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                transform: translate(-50%, -50%);
                animation: trailFade 0.8s ease-out forwards;
            `;
            
            document.body.appendChild(trail);
            cursorTrail.push(trail);
            
            if (cursorTrail.length > maxTrailLength) {
                const oldTrail = cursorTrail.shift();
                oldTrail.remove();
            }
            
            setTimeout(() => trail.remove(), 800);
        });
        
        const cursorStyle = document.createElement('style');
        cursorStyle.textContent = `
            @keyframes trailFade {
                to {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0);
                }
            }
        `;
        document.head.appendChild(cursorStyle);
    }
    
    // ============================================
    // INITIALIZATION COMPLETE
    // ============================================
    console.log('🌟 Restaurant Ziryab - Website Loaded Successfully');
    console.log('✨ Premium Moroccan Experience Activated');
    
});
