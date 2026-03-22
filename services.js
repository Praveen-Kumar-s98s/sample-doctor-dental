/* ===================================================
   ELITE DENTAL — Services Page JavaScript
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
    const allRevealables = document.querySelectorAll(
        '.reveal, .flip-service-card, .ba-slider-card, .faq-item, .section-header'
    );
    allRevealables.forEach(el => {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });
    allRevealables.forEach(el => revealObserver.observe(el));
    requestAnimationFrame(() => {
        allRevealables.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 40) {
                el.classList.add('visible');
                revealObserver.unobserve(el);
            }
        });
    });

    // ===================================================
    //  FILTER TABS
    // ===================================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    const serviceCards = document.querySelectorAll('.flip-service-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;

            serviceCards.forEach((card, i) => {
                const cat = card.dataset.category;
                if (filter === 'all' || cat === filter) {
                    card.classList.remove('hidden');
                    card.style.animationDelay = (i * 0.08) + 's';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ===================================================
    //  FLIP SERVICE CARDS
    // ===================================================
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't flip if clicking a link
            if (e.target.closest('a')) return;
            card.classList.toggle('flipped');
        });
    });

    // ===================================================
    //  BEFORE/AFTER SLIDER
    // ===================================================
    document.querySelectorAll('.ba-slider-card').forEach(slider => {
        const afterEl = slider.querySelector('.ba-after');
        const handle = slider.querySelector('.ba-handle');
        let isDragging = false;

        function updateSlider(x) {
            const rect = slider.getBoundingClientRect();
            let pos = ((x - rect.left) / rect.width) * 100;
            pos = Math.max(5, Math.min(95, pos));
            afterEl.style.clipPath = `inset(0 0 0 ${pos}%)`;
            handle.style.left = pos + '%';
        }

        slider.addEventListener('mousedown', (e) => { isDragging = true; updateSlider(e.clientX); });
        window.addEventListener('mousemove', (e) => { if (isDragging) updateSlider(e.clientX); });
        window.addEventListener('mouseup', () => { isDragging = false; });

        slider.addEventListener('touchstart', (e) => { isDragging = true; updateSlider(e.touches[0].clientX); }, { passive: true });
        slider.addEventListener('touchmove', (e) => { if (isDragging) updateSlider(e.touches[0].clientX); }, { passive: true });
        slider.addEventListener('touchend', () => { isDragging = false; });
    });

    // ===================================================
    //  TREATMENT PROCESS TIMELINE
    // ===================================================
    const processData = {
        rootcanal: [
            { icon: '🔍', title: 'Consultation', desc: 'X-ray and examination to assess the tooth', time: '30 min' },
            { icon: '💉', title: 'Anesthesia', desc: 'Local numbing for a pain-free experience', time: '10 min' },
            { icon: '🦷', title: 'Cleaning', desc: 'Removing infected pulp and cleaning canals', time: '45 min' },
            { icon: '🔧', title: 'Filling', desc: 'Sealing the cleaned canals', time: '30 min' },
            { icon: '👑', title: 'Crown', desc: 'Protective crown placement (visit 2)', time: '45 min' }
        ],
        implant: [
            { icon: '🔍', title: 'Assessment', desc: 'CT scan and treatment planning', time: '45 min' },
            { icon: '🦴', title: 'Implant Placement', desc: 'Titanium post inserted into jawbone', time: '60 min' },
            { icon: '⏳', title: 'Healing Phase', desc: 'Osseointegration (bone fusion)', time: '3-4 months' },
            { icon: '🔧', title: 'Abutment', desc: 'Connector piece attached', time: '30 min' },
            { icon: '👑', title: 'Crown', desc: 'Custom crown fitted', time: '45 min' }
        ],
        whitening: [
            { icon: '🔍', title: 'Consultation', desc: 'Shade assessment and cleaning', time: '20 min' },
            { icon: '🛡', title: 'Protection', desc: 'Gum guard application', time: '10 min' },
            { icon: '✨', title: 'Whitening', desc: 'Professional gel + LED activation', time: '45 min' },
            { icon: '🔍', title: 'Review', desc: 'Final shade comparison', time: '10 min' }
        ],
        braces: [
            { icon: '🔍', title: 'Consultation', desc: 'X-rays, photos, and treatment plan', time: '45 min' },
            { icon: '📐', title: 'Impressions', desc: 'Molds for custom brackets/aligners', time: '30 min' },
            { icon: '🔧', title: 'Fitting', desc: 'Brackets bonded to teeth', time: '60 min' },
            { icon: '🔄', title: 'Adjustments', desc: 'Monthly tightening visits', time: '20 min each' },
            { icon: '🎉', title: 'Removal', desc: 'Braces off, retainer fitted', time: '45 min' }
        ]
    };

    const processSelect = document.getElementById('processSelect');
    const processTimeline = document.getElementById('processTimeline');

    function renderProcess(treatment) {
        const steps = processData[treatment];
        processTimeline.innerHTML = '';
        steps.forEach((step, i) => {
            const el = document.createElement('div');
            el.className = 'process-step';
            el.style.animationDelay = (i * 0.12) + 's';
            el.innerHTML = `
                <div class="process-step-num">${i + 1}</div>
                <div class="process-step-icon">${step.icon}</div>
                <h4>${step.title}</h4>
                <p>${step.desc}</p>
                <span class="process-step-time">⏱ ${step.time}</span>
            `;
            processTimeline.appendChild(el);
        });
    }

    processSelect.addEventListener('change', () => renderProcess(processSelect.value));
    renderProcess('rootcanal');

    // ===================================================
    //  FAQ ACCORDION
    // ===================================================
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isActive = item.classList.contains('active');
            // Close all
            document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // ===================================================
    //  BOOKING MODAL
    // ===================================================
    const bookingModal = document.getElementById('bookingModal');
    const bookingClose = document.getElementById('bookingModalClose');

    // Open modal from any "Book Now" button on service cards
    document.querySelectorAll('.svc-book-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeBookingModal() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    bookingClose.addEventListener('click', closeBookingModal);
    bookingModal.querySelector('.booking-modal-backdrop').addEventListener('click', closeBookingModal);

    // Step navigation
    document.querySelectorAll('.booking-next').forEach(btn => {
        btn.addEventListener('click', () => {
            const nextStep = parseInt(btn.dataset.next);
            document.querySelectorAll('.booking-form-step').forEach(s => s.classList.remove('active'));
            document.getElementById('bookStep' + nextStep).classList.add('active');
            document.querySelectorAll('.booking-step').forEach(s => {
                const stepNum = parseInt(s.dataset.step);
                s.classList.remove('active', 'completed');
                if (stepNum === nextStep) s.classList.add('active');
                else if (stepNum < nextStep) s.classList.add('completed');
            });
        });
    });

    // Submit
    document.querySelector('.booking-submit')?.addEventListener('click', () => {
        alert('Thank you! Your booking request has been submitted. We will contact you shortly.');
        closeBookingModal();
    });

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeBookingModal();
    });

});
