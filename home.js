/* ===================================================
   ELITE DENTAL — About Us Page JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Hamburger Menu Toggle ---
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

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ===================================================
    //  TYPEWRITER EFFECT
    // ===================================================
    const typewriterEl = document.getElementById('typewriterText');
    const typewriterText = "Redefining dental care with a personal touch";
    let charIndex = 0;
    function typeWriter() {
        if (charIndex < typewriterText.length) {
            typewriterEl.textContent += typewriterText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        } else {
            typewriterEl.style.borderRight = 'none';
        }
    }
    setTimeout(typeWriter, 600);

    // ===================================================
    //  SCROLL REVEAL — Intersection Observer
    // ===================================================
    const allRevealables = document.querySelectorAll(
        '.reveal, .stat-card, .team-card, .value-card, .cert-card, .timeline-card, .section-header'
    );
    allRevealables.forEach(el => {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
    });

    // Add stagger delays
    document.querySelectorAll('.stat-card').forEach((c, i) => c.classList.add(`delay-${i + 1}`));
    document.querySelectorAll('.team-card').forEach((c, i) => c.classList.add(`delay-${i + 1}`));
    document.querySelectorAll('.cert-card').forEach((c, i) => c.classList.add(`delay-${(i % 3) + 1}`));
    document.querySelectorAll('.timeline-card').forEach((c, i) => c.classList.add(`delay-${(i % 3) + 1}`));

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
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 40) {
                el.classList.add('visible');
                revealObserver.unobserve(el);
            }
        });
    });

    // ===================================================
    //  TIMELINE — Scroll Progress + In-View
    // ===================================================
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineFill = document.getElementById('timelineFill');

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { rootMargin: '0px 0px -100px 0px', threshold: 0.3 });

    timelineItems.forEach(item => timelineObserver.observe(item));

    // Fill timeline line based on scroll
    if (timelineFill) {
        window.addEventListener('scroll', () => {
            const timeline = document.querySelector('.timeline');
            if (!timeline) return;
            const rect = timeline.getBoundingClientRect();
            const height = timeline.offsetHeight;
            const viewH = window.innerHeight;
            if (rect.top < viewH && rect.bottom > 0) {
                const progress = Math.min(1, Math.max(0, (viewH - rect.top) / (height + viewH)));
                timelineFill.style.height = (progress * 100) + '%';
            }
        });
    }

    // ===================================================
    //  NUMBER COUNTING ANIMATION
    // ===================================================
    const statCards = document.querySelectorAll('.stat-card');
    let statsAnimated = false;

    function animateCounter(el, target, suffix, isDecimal) {
        const duration = 2000;
        const start = performance.now();
        const numEl = el.querySelector('.stat-number');

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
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
                numEl.classList.add('bounce');
                setTimeout(() => numEl.classList.remove('bounce'), 500);
            }
        }
        requestAnimationFrame(update);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statCards.forEach(card => {
                    const target = parseFloat(card.dataset.target);
                    const suffix = card.dataset.suffix || '';
                    const isDecimal = card.dataset.decimal === 'true';
                    animateCounter(card, target, suffix, isDecimal);
                });
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('stats');
    if (statsSection) statsObserver.observe(statsSection);

    // ===================================================
    //  3D TILT EFFECT ON TEAM CARDS
    // ===================================================
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        document.querySelectorAll('.team-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    // ===================================================
    //  EXPANDABLE VALUE CARDS
    // ===================================================
    document.querySelectorAll('.value-card').forEach(card => {
        card.addEventListener('click', () => {
            const isExpanded = card.classList.contains('expanded');
            // Close all others first
            document.querySelectorAll('.value-card.expanded').forEach(c => c.classList.remove('expanded'));
            if (!isExpanded) {
                card.classList.add('expanded');
            }
        });
    });

    // ===================================================
    //  CERTIFICATE MODAL
    // ===================================================
    const certModal = document.getElementById('certModal');
    const certModalClose = document.getElementById('certModalClose');

    document.querySelectorAll('.cert-card').forEach(card => {
        card.addEventListener('click', () => {
            const icon = card.querySelector('.cert-icon').innerHTML;
            const title = card.querySelector('h3').textContent;
            const desc = card.querySelector('p').textContent;
            document.getElementById('certModalIcon').innerHTML = icon;
            document.getElementById('certModalTitle').textContent = title;
            document.getElementById('certModalDesc').textContent = desc;
            certModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeCertModal() {
        certModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    certModalClose.addEventListener('click', closeCertModal);
    certModal.querySelector('.cert-modal-backdrop').addEventListener('click', closeCertModal);

    // ===================================================
    //  VIDEO TOUR MODAL
    // ===================================================
    const videoModal = document.getElementById('videoModal');
    const videoModalClose = document.getElementById('videoModalClose');
    const tourThumbnail = document.getElementById('tourThumbnail');

    if (tourThumbnail) {
        tourThumbnail.addEventListener('click', () => {
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeVideoModal() {
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    videoModalClose.addEventListener('click', closeVideoModal);
    videoModal.querySelector('.video-modal-backdrop').addEventListener('click', closeVideoModal);

    // Close modals on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCertModal();
            closeVideoModal();
        }
    });

    // ===================================================
    //  PARALLAX SCROLL EFFECT (Background shapes)
    // ===================================================
    const bgShapes = document.querySelectorAll('.bg-shape');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        bgShapes.forEach((shape, i) => {
            const speed = 0.02 + (i * 0.01);
            shape.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    // ===================================================
    //  SIGNATURE UNDERLINE ANIMATION
    // ===================================================
    const doctorQuote = document.querySelector('.doctor-quote');
    if (doctorQuote) {
        const sigObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    sigObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        sigObserver.observe(doctorQuote);
    }

});
