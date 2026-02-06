// ===================================
// MAIN JAVASCRIPT - MULTI-PAGE
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // 1. Initial Page Load Animation
    setTimeout(() => {
        document.body.classList.add('loaded');
        
        // If there's an overlay covering from previous page, remove it
        const overlay = document.getElementById('transition-overlay');
        if (overlay && overlay.classList.contains('active')) {
             overlay.classList.add('exit');
             setTimeout(() => {
                 overlay.classList.remove('active', 'exit');
                 // Reset position
                 overlay.style.transform = 'translateY(100%)';
                 overlay.style.transition = 'none';
                 // Force reflow
                 void overlay.offsetWidth; 
                 overlay.style.transition = '';
             }, 800);
        }
    }, 100);

    initNavigation();
    initMobileMenu();
});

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

            // 1. Start Transition (Up)
            overlay.style.transform = ''; // Ensure clean state
            overlay.classList.add('active');

            // 2. Wait for animation, then navigate
            setTimeout(() => {
                window.location.href = href;
            }, 800); // Wait for black screen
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
