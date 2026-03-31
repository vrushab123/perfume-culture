// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Wait for DOM and images to load
document.addEventListener("DOMContentLoaded", () => {
    
    initNavbar();
    initHeroScroll();
    initScrollAnimations();
    initParallax();
    initInteractiveBottle();

    // Force a ScrollTrigger refresh after images might have loaded
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
});

// Navbar scroll transition
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const heroWrapper = document.querySelector('.hero-wrapper');
    
    if (heroWrapper) {
        // Find exactly when the hero horizontal scroll finishes.
        // The hero container pins for 'heroWrapper.offsetWidth'.
        ScrollTrigger.create({
            trigger: ".hero-container",
            start: () => "top+=-50px top", // We wait until the pin completes (+ offsetWidth)
            end: () => "+=" + heroWrapper.offsetWidth,
            onLeave: () => navbar.classList.add('scrolled'),
            onEnterBack: () => navbar.classList.remove('scrolled')
        });
    } else {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// Hero Horizontal Scroll using GSAP
function initHeroScroll() {
    const heroPanels = gsap.utils.toArray(".hero-panel");
    const heroWrapper = document.querySelector(".hero-wrapper");
    
    if (heroPanels.length > 0 && window.innerWidth > 768) {
        // Horizontal scroll animation
        gsap.to(heroPanels, {
            xPercent: -100 * (heroPanels.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: ".hero-container",
                pin: true,           // Pin the container
                scrub: 1,            // Smooth scrubbing
                snap: {
                    snapTo: 1 / (heroPanels.length - 1), // Snap to closest panel
                    duration: {min: 0.2, max: 0.5},
                    delay: 0.1
                },
                // The total scrolling distance = width of wrapper
                end: () => "+=" + heroWrapper.offsetWidth
            }
        });

        // Parallax effect for the background images in hero panels
        heroPanels.forEach((panel, i) => {
            const bg = panel.querySelector('.hero-bg');
            if(bg) {
                gsap.to(bg, {
                    xPercent: 20, // Moves slightly opposite to scroll
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".hero-container",
                        start: "top top",
                        end: () => "+=" + heroWrapper.offsetWidth,
                        scrub: true
                    }
                });
            }
        });

    }
}

// Global Scroll Animations (Fade ups and reveals)
function initScrollAnimations() {
    // Fade Up Elements
    const fadeUpElements = gsap.utils.toArray('.fade-up');
    
    fadeUpElements.forEach(el => {
        gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%", // Trigger when top of element hits 85% of viewport
                toggleActions: "play none none reverse" // Reverses when scrolling back up
            }
        });
    });

    // Scale Up Elements
    const scaleUpElements = gsap.utils.toArray('.scale-up');
    
    scaleUpElements.forEach(el => {
        gsap.to(el, {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power4.out",
            scrollTrigger: {
                trigger: el,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Divider Line Expansion
    const dividers = gsap.utils.toArray('.divider');
    dividers.forEach(div => {
        gsap.fromTo(div, 
            { width: 0 },
            { 
                width: 60, 
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: div,
                    start: "top 90%"
                }
            }
        );
    });
}

// Parallax effects for generic sections
function initParallax() {
    // Signature Experience Image Parallax
    const parallaxBg = document.querySelector('.experience-image .parallax-bg');
    if (parallaxBg) {
        gsap.to(parallaxBg, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: ".experience",
                start: "top bottom", 
                end: "bottom top",
                scrub: true
            }
        });
    }
}

// Interactive Bottle Mouse Move Effect
function initInteractiveBottle() {
    const interactiveSection = document.querySelector('.interactive');
    const bottle = document.querySelector('.interactive-bottle img');
    
    if (!interactiveSection || !bottle || window.innerWidth <= 768) return;

    interactiveSection.addEventListener('mousemove', (e) => {
        const rect = interactiveSection.getBoundingClientRect();
        
        // Calculate mouse position relative to the center of the section (-1 to 1)
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        
        // Move and rotate bottle slightly
        gsap.to(bottle, {
            x: x * 30, // Max move 30px
            y: y * 30,
            rotationY: x * 15,
            rotationX: -y * 10,
            duration: 1,
            ease: "power2.out"
        });
    });

    interactiveSection.addEventListener('mouseleave', () => {
        // Reset to original position
        gsap.to(bottle, {
            x: 0,
            y: 0,
            rotationY: 0,
            rotationX: 0,
            duration: 1.5,
            ease: "elastic.out(1, 0.3)"
        });
    });
}
