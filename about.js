/* ===================================================
   ELITE DENTAL — About Page JavaScript (DISTINCT)
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Hamburger ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        });
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Navbar Scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ===================================================
    //  SCROLL REVEAL
    // ===================================================
    const allRevealables = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

    allRevealables.forEach(el => revealObserver.observe(el));

    // Immediately reveal elements already in viewport
    requestAnimationFrame(() => {
        allRevealables.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 40) {
                el.classList.add('visible');
                revealObserver.unobserve(el);
            }
        });
    });

    // ===================================================
    //  NUMBER COUNTING ANIMATION — STATS BAR
    // ===================================================
    const statEls = document.querySelectorAll('.abt-stat');
    let statsAnimated = false;

    function animateCounter(el, target, suffix, isDecimal) {
        const duration = 2000;
        const start = performance.now();
        const numEl = el.querySelector('.abt-stat-num');
        if (!numEl) return;

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);

            let current;
            if (isDecimal) {
                current = (ease * target).toFixed(1);
            } else {
                current = Math.floor(ease * target);
            }
            numEl.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                numEl.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
            }
        }
        requestAnimationFrame(update);
    }

    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    statEls.forEach(card => {
                        const target = parseFloat(card.dataset.target);
                        const suffix = card.dataset.suffix || '';
                        const isDecimal = card.dataset.decimal === 'true';
                        animateCounter(card, target, suffix, isDecimal);
                    });
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }

    // ===================================================
    //  PARALLAX
    // ===================================================
    const bgShapes = document.querySelectorAll('.bg-shape');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        bgShapes.forEach((shape, i) => {
            shape.style.transform = `translateY(${scrollY * (0.02 + i * 0.01)}px)`;
        });
    });

});
