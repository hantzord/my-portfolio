// ===================================
// MAIN JAVASCRIPT - MULTI-PAGE
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // 1. Initial Page Load Animation
    // Check if we need to reveal page (it starts hidden by default overlay in HTML structure?)
    // Actually, overlay default is translate-y-full (hidden). Use empty timeout just to be safe async.
    setTimeout(() => {
        const overlay = document.getElementById('transition-overlay');
        if (overlay) {
             // Reset just in case
             overlay.classList.remove('active');
             overlay.style.transform = '';
        }
    }, 50);

    initNavigation();
    initMobileMenu();
    initTypewriter();
    initScrollNavbar();
});

// ===================================
// SCROLL NAVBAR EFFECT
// ===================================
function initScrollNavbar() {
    const nav = document.querySelector('.navbar-container');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('navbar-scrolled');
        } else {
            nav.classList.remove('navbar-scrolled');
        }
    });
}

// ===================================
// TYPEWRITER EFFECT
// ===================================
function initTypewriter() {
    const textElement = document.getElementById('typewriter-text');
    
    if (!textElement) return;

    // Use textContent to verify emptiness or just overwrite
    textElement.textContent = "";

    const textToType = "Focused on web development and exploration in artificial intelligence.";
    const textLength = textToType.length;
    let charIndex = 0;

    function type() {
        if (charIndex < textLength) {
            textElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(type, Math.random() * 50 + 30); // Random typing speed
        }
    }

    setTimeout(type, 1000); // Start after 1s
}

// ===================================
// NAVIGATION & PAGE TRANSITIONS
// ===================================
function initNavigation() {
    const overlay = document.getElementById('transition-overlay');
    // Select internal links only (not starting with http, mailto, etc)
    const navLinks = document.querySelectorAll('a:not([target="_blank"]):not([href^="mailto:"]):not([href^="tel:"])');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If hash link on same page, ignore (let default behavior work or smooth scroll)
            if (href.startsWith('#')) return;
            
            e.preventDefault();

            // 1. Start Transition (Opacity/Noise)
            overlay.classList.add('active');

            // 2. Wait for animation, then navigate
            setTimeout(() => {
                window.location.href = href;
            }, 500); // Shorter wait for glitch effect
        });
    });
}

// ===================================
// MOBILE MENU TOGGLE
// ===================================
function initMobileMenu() {
    const menuBtn = document.getElementById('menu-toggle');
    const menuOverlay = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const menuLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuBtn || !menuOverlay) return;

    let isOpen = false;

    menuBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        if (isOpen) {
            menuOverlay.classList.add('active');
            menuIcon.textContent = 'CLOSE';
            document.body.style.overflow = 'hidden'; // Lock scroll
        } else {
            menuOverlay.classList.remove('active');
            menuIcon.textContent = 'MENU';
            document.body.style.overflow = ''; // Unlock scroll
        }
    });
    
    // Close menu when link clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Let the transition handler take over, just visually close
            // (We keep overflow hidden because page is changing anyway)
        });
    });
}
