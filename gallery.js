/* ===================================================
   ELITE DENTAL — Gallery Page JavaScript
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
        '.reveal, .gallery-item, .video-card, .award-card, .section-header'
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
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });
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
    //  GALLERY FILTER
    // ===================================================
    const filterTabs = document.querySelectorAll('#galleryFilterTabs .filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;

            galleryItems.forEach((item, i) => {
                const cat = item.dataset.category;
                if (filter === 'all' || cat === filter) {
                    item.classList.remove('hidden');
                    item.style.animationDelay = (i * 0.06) + 's';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ===================================================
    //  HEART LIKE (visual only)
    // ===================================================
    document.querySelectorAll('.gallery-heart').forEach(heart => {
        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            heart.classList.toggle('liked');
            heart.textContent = heart.classList.contains('liked') ? '♥' : '♡';
        });
    });

    // ===================================================
    //  LIGHTBOX
    // ===================================================
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxImgWrap = document.getElementById('lightboxImgWrap');

    let currentIndex = 0;
    let visibleItems = [];

    function getVisibleItems() {
        return Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    }

    function openLightbox(index) {
        visibleItems = getVisibleItems();
        currentIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
        if (visibleItems.length === 0) return;
        const item = visibleItems[currentIndex];
        const imgDiv = item.querySelector('.gallery-img');
        const title = item.dataset.title;
        const style = imgDiv.getAttribute('style');
        const height = imgDiv.style.height || '300px';

        lightboxImgWrap.innerHTML = `<div style="${style} width: 100%; height: ${height}; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center;">
            <div class="gallery-placeholder" style="font-size: 24px;">${imgDiv.querySelector('.gallery-placeholder').textContent}</div>
        </div>`;
        lightboxTitle.textContent = title;
        lightboxCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % visibleItems.length;
        updateLightbox();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        updateLightbox();
    }

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const items = getVisibleItems();
            const idx = items.indexOf(item);
            if (idx !== -1) openLightbox(idx);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextImage);
    lightboxPrev.addEventListener('click', prevImage);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // Swipe support
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) nextImage();
            else prevImage();
        }
    });

    // ===================================================
    //  VIDEO TESTIMONIAL MODALS
    // ===================================================
    const videoModal = document.getElementById('videoModal');
    const videoModalClose = document.getElementById('videoModalClose');

    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', () => {
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeVideoModal() {
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    videoModalClose.addEventListener('click', closeVideoModal);
    videoModal.querySelector('.video-modal-backdrop').addEventListener('click', closeVideoModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeVideoModal();
    });

    // ===================================================
    //  360° TOUR HOTSPOT INTERACTIONS
    // ===================================================
    document.querySelectorAll('.hotspot').forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const room = hotspot.dataset.room;
            alert(`Exploring: ${room}\nIn a full implementation, this would load a 360° panoramic view of the ${room}.`);
        });
    });

    // ===================================================
    //  PARALLAX ON SCROLL
    // ===================================================
    const bgShapes = document.querySelectorAll('.bg-shape');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        bgShapes.forEach((shape, i) => {
            shape.style.transform = `translateY(${scrollY * (0.02 + i * 0.01)}px)`;
        });
    });

});
