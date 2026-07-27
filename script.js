/* ═══════════════════════════════════════════════════════
   SURYA JITH — PREMIUM PORTFOLIO
   Interactions & Animations
   ═══════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ─── DOM Cache ───
    const DOM = {
        loader: document.getElementById('loader'),
        cursor: document.getElementById('cursor'),
        cursorFollower: document.getElementById('cursor-follower'),
        navbar: document.getElementById('navbar'),
        navToggle: document.getElementById('navToggle'),
        mobileMenu: document.getElementById('mobileMenu'),
        navLinks: document.querySelectorAll('.nav-link'),
        mobileLinks: document.querySelectorAll('.mobile-link'),
        backToTop: document.getElementById('backToTop'),
        statNumbers: document.querySelectorAll('.stat-number'),
        skillCards: document.querySelectorAll('.skill-card'),
        skillProgressFills: document.querySelectorAll('.skill-progress-fill'),
        revealElements: document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale'),
        magneticBtns: document.querySelectorAll('.magnetic-btn'),
        subtitleRoles: document.querySelectorAll('.subtitle-role'),
    };

    // ─── State ───
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    let isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches || window.innerWidth <= 480;


    // ═══════════════════════════════════════════
    // Loading Screen
    // ═══════════════════════════════════════════
    function initLoader() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                DOM.loader.classList.add('hidden');
                document.body.style.overflow = '';
                initRevealAnimations();
                animateCounters();
            }, 2200);
        });

        // Prevent scroll during load
        document.body.style.overflow = 'hidden';
    }

    // ═══════════════════════════════════════════
    // Custom Cursor
    // ═══════════════════════════════════════════
    function initCursor() {
        if (isMobile) return;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Hover states
        const hoverElements = document.querySelectorAll(
            'a, button, .work-card, .service-card, .skill-card, .contact-card, input, textarea'
        );

        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                DOM.cursor.classList.add('hover');
                DOM.cursorFollower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                DOM.cursor.classList.remove('hover');
                DOM.cursorFollower.classList.remove('hover');
            });
        });

        animateCursor();
    }

    function animateCursor() {
        if (isMobile) return;

        const speed = 0.15;
        const followerSpeed = 0.08;

        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        followerX += (mouseX - followerX) * followerSpeed;
        followerY += (mouseY - followerY) * followerSpeed;

        DOM.cursor.style.left = cursorX + 'px';
        DOM.cursor.style.top = cursorY + 'px';
        DOM.cursorFollower.style.left = followerX + 'px';
        DOM.cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateCursor);
    }

    // ═══════════════════════════════════════════
    // Magnetic Buttons
    // ═══════════════════════════════════════════
    function initMagneticButtons() {
        if (isMobile) return;

        DOM.magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                const strength = 0.3;

                btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    // ═══════════════════════════════════════════
    // Navigation
    // ═══════════════════════════════════════════
    function initNavigation() {
        // Scroll effect
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;

            if (currentScroll > 60) {
                DOM.navbar.classList.add('scrolled');
            } else {
                DOM.navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        }, { passive: true });

        // Active link tracking
        const sections = document.querySelectorAll('section[id]');

        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -70% 0px',
            threshold: 0,
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    DOM.navLinks.forEach(link => {
                        link.classList.toggle('active', link.dataset.section === id);
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => sectionObserver.observe(section));

        // Mobile menu
        DOM.navToggle.addEventListener('click', toggleMobileMenu);

        DOM.mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggleMobileMenu();
            });
        });

        // Smooth scroll for all nav links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const position = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: position, behavior: 'smooth' });
                }
            });
        });
    }

    function toggleMobileMenu() {
        DOM.navToggle.classList.toggle('active');
        DOM.mobileMenu.classList.toggle('active');
        document.body.style.overflow = DOM.mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    // ═══════════════════════════════════════════
    // Reveal Animations (Intersection Observer)
    // ═══════════════════════════════════════════
    function initRevealAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1,
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animations within viewport
                    const delay = Array.from(DOM.revealElements).indexOf(entry.target) * 0.05;
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, Math.min(delay * 1000, 400));
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        DOM.revealElements.forEach(el => revealObserver.observe(el));
    }

    // ═══════════════════════════════════════════
    // Counter Animation
    // ═══════════════════════════════════════════
    function animateCounters() {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.count, 10);
                    let current = 0;
                    const duration = 2000;
                    const step = target / (duration / 16);

                    const updateCounter = () => {
                        current += step;
                        if (current >= target) {
                            el.textContent = target;
                        } else {
                            el.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        }
                    };

                    updateCounter();
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        DOM.statNumbers.forEach(el => counterObserver.observe(el));
    }

    // ═══════════════════════════════════════════
    // Skill Progress Bars
    // ═══════════════════════════════════════════
    function initSkillProgress() {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const fill = card.querySelector('.skill-progress-fill');
                    if (fill) {
                        const width = fill.dataset.width;
                        fill.style.setProperty('--progress', width + '%');
                        // Small delay for visual effect
                        setTimeout(() => {
                            card.classList.add('animated');
                            fill.style.width = width + '%';
                        }, 200);
                    }
                    skillObserver.unobserve(card);
                }
            });
        }, { threshold: 0.3 });

        DOM.skillCards.forEach(card => skillObserver.observe(card));
    }

    // ═══════════════════════════════════════════
    // Subtitle Role Cycling
    // ═══════════════════════════════════════════
    function initRoleCycling() {
        let currentIndex = 0;
        const roles = DOM.subtitleRoles;
        if (roles.length === 0) return;

        setInterval(() => {
            roles[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % roles.length;
            roles[currentIndex].classList.add('active');
        }, 2500);
    }

    // ═══════════════════════════════════════════
    // Back to Top
    // ═══════════════════════════════════════════
    function initBackToTop() {
        DOM.backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ═══════════════════════════════════════════
    // Parallax Effect on Hero
    // ═══════════════════════════════════════════
    function initParallax() {
        if (isMobile) return;

        const heroImage = document.querySelector('.hero-image-wrapper');
        const heroGeo = document.querySelector('.hero-geometric');

        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                const parallaxAmount = scrolled * 0.15;
                if (heroImage) {
                    heroImage.style.transform = `translateY(${parallaxAmount}px)`;
                }
                if (heroGeo) {
                    heroGeo.style.transform = `translateY(${parallaxAmount * 0.5}px)`;
                }
            }
        }, { passive: true });
    }

    // ═══════════════════════════════════════════
    // Tilt Effect on Work Cards
    // ═══════════════════════════════════════════
    function initTiltEffect() {
        if (isMobile) return;

        const cards = document.querySelectorAll('.work-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const tiltX = (y - 0.5) * 6;
                const tiltY = (x - 0.5) * -6;

                card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    // ═══════════════════════════════════════════
    // Initialize Everything
    // ═══════════════════════════════════════════
    function init() {
        initLoader();
        initCursor();
        initMagneticButtons();
        initNavigation();
        initSkillProgress();
        initRoleCycling();
        initBackToTop();
        initParallax();
        initTiltEffect();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Handle resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches || window.innerWidth <= 480;
        }, 250);
    });

})();
