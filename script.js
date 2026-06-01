document.addEventListener('DOMContentLoaded', () => {
    // --- Custom Glow Pointer ---
    const glowPointer = document.getElementById('glow-pointer');
    
    document.addEventListener('mousemove', (e) => {
        // Move the glow pointer to follow the mouse
        glowPointer.style.left = e.clientX + 'px';
        glowPointer.style.top = e.clientY + 'px';
    });

    // Make the glow pointer larger when hovering over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .glass-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            glowPointer.style.width = '600px';
            glowPointer.style.height = '600px';
            glowPointer.style.background = 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, rgba(248, 250, 252, 0) 60%)';
        });
        el.addEventListener('mouseleave', () => {
            glowPointer.style.width = '400px';
            glowPointer.style.height = '400px';
            glowPointer.style.background = 'radial-gradient(circle, rgba(37, 99, 235, 0.05) 0%, rgba(248, 250, 252, 0) 60%)';
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.add('active');
            // Change hamburger to X
            mobileBtn.children[0].style.transform = 'translateY(8px) rotate(45deg)';
            mobileBtn.children[1].style.opacity = '0';
            mobileBtn.children[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        } else {
            mobileMenu.classList.remove('active');
            // Reset hamburger
            mobileBtn.children[0].style.transform = 'none';
            mobileBtn.children[1].style.opacity = '1';
            mobileBtn.children[2].style.transform = 'none';
            document.body.style.overflow = 'auto'; // Allow scrolling
        }
    }

    mobileBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        root: null,
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    // --- Cursor Bubbles Trail ---
    const numBubbles = 50;
    const bubbles = [];
    
    for (let i = 0; i < numBubbles; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('cursor-bubble');
        document.body.appendChild(bubble);
        bubbles.push({
            el: bubble,
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        });
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    const heroSection = document.getElementById('home');

    heroSection.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    heroSection.addEventListener('mouseenter', () => {
        bubbles.forEach(b => b.el.style.opacity = '1');
    });

    heroSection.addEventListener('mouseleave', () => {
        bubbles.forEach(b => b.el.style.opacity = '0');
    });

    function animateBubbles() {
        let targetX = mouseX;
        let targetY = mouseY;

        bubbles.forEach((b, index) => {
            b.x += (targetX - b.x) * 0.3;
            b.y += (targetY - b.y) * 0.3;
            
            const scale = (numBubbles - index) / numBubbles;
            b.el.style.transform = `translate(${b.x}px, ${b.y}px) scale(${scale})`;
            
            targetX = b.x;
            targetY = b.y;
        });

        requestAnimationFrame(animateBubbles);
    }
    
    animateBubbles();
});
