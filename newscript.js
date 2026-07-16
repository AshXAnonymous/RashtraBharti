// Basic interaction scripts
document.addEventListener('DOMContentLoaded', () => {
    console.log('University website loaded');

    // Marquee hover pause (already handled in HTML, but can be robustified here)
    const marquee = document.querySelector('marquee');
    if (marquee) {
        marquee.addEventListener('mouseenter', () => marquee.stop());
        marquee.addEventListener('mouseleave', () => marquee.start());
    }

    // Font Size Control Logic
    const topBar = document.querySelector('.top-bar-new');
    const btnIncrease = document.getElementById('font-increase');
    const btnReset = document.getElementById('font-reset');
    const btnDecrease = document.getElementById('font-decrease');

    if (btnIncrease && btnReset && btnDecrease) {
        let currentSize = 16; // Default root font-size
        const minSize = 14;
        const maxSize = 20;

        // Initialize root font size if not set, or reading from existing
        document.documentElement.style.fontSize = `${currentSize}px`;


        btnIncrease.addEventListener('click', () => {
            if (currentSize < maxSize) {
                currentSize += 1;
                document.documentElement.style.fontSize = `${currentSize}px`;
            }
        });

        btnReset.addEventListener('click', () => {
            currentSize = 16;
            document.documentElement.style.fontSize = `${currentSize}px`;
        });

        btnDecrease.addEventListener('click', () => {
            if (currentSize > minSize) {
                currentSize -= 1;
                document.documentElement.style.fontSize = `${currentSize}px`;
            }
        });

        // Add cursor pointer style to buttons
        [btnIncrease, btnReset, btnDecrease].forEach(btn => {
            btn.style.cursor = 'pointer';
        });
    }

    // Slider Logic
    let currentSlide = 0;
    const slideIntervalTime = 5000; // 5 seconds

    // Expose moveSlide to global scope for HTML onclick
    window.moveSlide = function(direction) {
        const slider = document.querySelector('.hero-slider');
        const slides = document.querySelectorAll('.hero-slider .slide');
        const totalSlides = slides.length;

        currentSlide += direction;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        } else if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        const offset = -currentSlide * 100;
        slider.style.transform = `translateX(${offset}%)`;
    };

    // Auto Slide
    setInterval(() => {
        window.moveSlide(1);
    }, slideIntervalTime);

    // Function to initialize the Toppers Carousel
    const initCarousel = () => {
        const trackers = document.querySelector('.toppers-carousel-wrapper');
        const marqueeBox = document.querySelector('.toppers-carousel-container');

        if (!trackers || !marqueeBox) return;

        // Ensure track is the offset parent for accuracy
        trackers.style.position = 'relative';

        const topperCards = Array.from(trackers.children);
        const originalCount = topperCards.length;

        if (originalCount === 0) return;

        // Clone items to ensure seamless loop
        for (let i = 0; i < 2; i++) {
            topperCards.forEach(card => {
                const clone = card.cloneNode(true);
                trackers.appendChild(clone);
            });
        }

        let scrollAmount = 0;
        let isPaused = false;
        const scrollSpeed = 1;

        function animateToppers() {
            if (!isPaused) {
                scrollAmount -= scrollSpeed;

                const firstCard = trackers.children[0];
                const firstClone = trackers.children[originalCount];

                if (firstCard && firstClone) {
                    const loopWidth = firstClone.offsetLeft - firstCard.offsetLeft;
                    if (Math.abs(scrollAmount) >= loopWidth) {
                        scrollAmount += loopWidth;
                    }
                }
                trackers.style.transform = `translate3d(${scrollAmount}px, 0, 0)`;
            }
            requestAnimationFrame(animateToppers);
        }

        animateToppers();

        marqueeBox.addEventListener('mouseenter', () => isPaused = true);
        marqueeBox.addEventListener('mouseleave', () => isPaused = false);
    };

    // Generic Vertical Infinite Scroll function
    const initVerticalScroll = (container) => {
        const content = container.querySelector('.scroll-content');
        if (!content) return;

        content.style.position = 'relative';

        const items = Array.from(content.children);
        const originalCount = items.length;
        if (originalCount === 0) return;

        for (let i = 0; i < 2; i++) {
            items.forEach(item => {
                const clone = item.cloneNode(true);
                content.appendChild(clone);
            });
        }

        let scrollAmount = 0;
        let isPaused = false;
        const scrollSpeed = 0.5;

        function animate() {
            if (!isPaused) {
                scrollAmount -= scrollSpeed;

                const firstItem = content.children[0];
                const firstClone = content.children[originalCount];

                if (firstItem && firstClone) {
                    const loopHeight = firstClone.offsetTop - firstItem.offsetTop;

                    if (Math.abs(scrollAmount) >= loopHeight) {
                        scrollAmount += loopHeight;
                    }
                }
                content.style.transform = `translate3d(0, ${scrollAmount}px, 0)`;
            }
            requestAnimationFrame(animate);
        }

        animate();

        container.addEventListener('mouseenter', () => isPaused = true);
        container.addEventListener('mouseleave', () => isPaused = false);
    };

    // Unified initialization for all infinite scrolls
    const initAllInfiniteScrolls = () => {
        // Initialize Toppers
        initCarousel();

        // Initialize all Vertical Scrolls
        const verticalContainers = document.querySelectorAll('.vertical-scroll-container');
        verticalContainers.forEach(container => {
            initVerticalScroll(container);
        });

        // Initialize Campus Highlights Slider
        initHighlightsSlider();
    };

    // Campus Highlights Slider Logic
    const initHighlightsSlider = () => {
        const track = document.querySelector('.highlights-track');
        const prevBtn = document.querySelector('.highlights-section .prev-btn');
        const nextBtn = document.querySelector('.highlights-section .next-btn');

        if (!track || !prevBtn || !nextBtn) return;

        // Scroll amount: width of one card + its gap
        const getScrollAmount = () => {
            const card = track.querySelector('.highlight-card');
            if (!card) return 300; // default fallback
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.gap) || 24;
            return card.offsetWidth + gap;
        };

        prevBtn.addEventListener('click', () => {
            track.scrollBy({
                left: -getScrollAmount(),
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            track.scrollBy({
                left: getScrollAmount(),
                behavior: 'smooth'
            });
        });
    };

    // Wait for everything (images, fonts, layout) to be ready
    if (document.readyState === 'complete') {
        initAllInfiniteScrolls();
    } else {
        window.addEventListener('load', initAllInfiniteScrolls);
    }
    // Stats Counter Animation
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 100;

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const inc = target / speed;

                        function updateCount() {
                            const current = +counter.innerText;
                            if (current < target) {
                                counter.innerText = Math.ceil(current + inc);
                                setTimeout(updateCount, 20);
                            } else {
                                counter.innerText = target;
                            }
                        }
                        updateCount();
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counterObserver.observe(statsSection);
    }

    // Toppers Directory Filtering Logic
    const classFiltersContainer = document.getElementById('toppers-class-filters');
    const yearFilterSelect = document.getElementById('toppers-year-filter');
    const searchInput = document.getElementById('toppers-search');
    const toppersGrid = document.getElementById('toppers-grid');
    const emptyState = document.getElementById('toppers-empty-state');
    const topperItems = document.querySelectorAll('.topper-grid-item');

    if (classFiltersContainer || yearFilterSelect || searchInput) {
        let activeClassFilter = 'all';
        let activeYearFilter = 'all';
        let searchQuery = '';

        function applyTopperFilters() {
            let visibleCount = 0;
            topperItems.forEach(item => {
                const itemClass = item.getAttribute('data-class');
                const itemYear = item.getAttribute('data-year');
                const itemName = item.getAttribute('data-name') || '';

                const classMatch = (activeClassFilter === 'all') || (itemClass === activeClassFilter);
                const yearMatch = (activeYearFilter === 'all') || (itemYear === activeYearFilter);
                const searchMatch = !searchQuery || itemName.includes(searchQuery);

                if (classMatch && yearMatch && searchMatch) {
                    item.style.display = '';
                    visibleCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            if (visibleCount === 0) {
                if (emptyState) emptyState.classList.remove('d-none');
            } else {
                if (emptyState) emptyState.classList.add('d-none');
            }
        }

        // Class filters click handler
        if (classFiltersContainer) {
            classFiltersContainer.addEventListener('click', (e) => {
                const button = e.target.closest('.filter-btn');
                if (!button) return;

                classFiltersContainer.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active', 'btn-navy');
                    btn.classList.add('btn-outline-navy');
                });

                button.classList.add('active', 'btn-navy');
                button.classList.remove('btn-outline-navy');

                activeClassFilter = button.getAttribute('data-filter');
                applyTopperFilters();
            });
        }

        // Year filter select handler
        if (yearFilterSelect) {
            yearFilterSelect.addEventListener('change', () => {
                activeYearFilter = yearFilterSelect.value;
                applyTopperFilters();
            });
        }

        // Search input handler
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                searchQuery = searchInput.value.toLowerCase().trim();
                applyTopperFilters();
            });
        }
    }

    // Alumni Registration Form Validation and Success Animation
    const alumniForm = document.getElementById('alumni-reg-form');
    const successState = document.getElementById('form-success-state');
    const resetSuccessBtn = document.getElementById('btn-success-reset');

    if (alumniForm && successState) {
        alumniForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Reset validation states
            alumniForm.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

            let isValid = true;
            const nameEl = document.getElementById('reg-name');
            const batchEl = document.getElementById('reg-batch');
            const emailEl = document.getElementById('reg-email');
            const phoneEl = document.getElementById('reg-phone');

            if (nameEl && !nameEl.value.trim()) {
                nameEl.classList.add('is-invalid');
                isValid = false;
            }

            if (batchEl) {
                const val = parseInt(batchEl.value, 10);
                if (isNaN(val) || val < 2001 || val > 2026) {
                    batchEl.classList.add('is-invalid');
                    isValid = false;
                }
            }

            if (emailEl) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailEl.value.trim())) {
                    emailEl.classList.add('is-invalid');
                    isValid = false;
                }
            }

            if (phoneEl) {
                const phoneRegex = /^[0-9]{10}$/;
                if (!phoneRegex.test(phoneEl.value.trim())) {
                    phoneEl.classList.add('is-invalid');
                    isValid = false;
                }
            }

            if (isValid) {
                // Show loading state
                const submitBtn = alumniForm.querySelector('button[type="submit"]');
                const originalBtnHtml = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin me-2"></i>Submitting...';

                // Simulate API call
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;

                    // Transition to success screen
                    alumniForm.classList.add('d-none');
                    successState.classList.remove('d-none');

                    // Scroll to form card top
                    const formCard = alumniForm.closest('.alumni-form-card');
                    if (formCard) {
                        formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }, 1500);
            }
        });

        if (resetSuccessBtn) {
            resetSuccessBtn.addEventListener('click', () => {
                alumniForm.reset();
                alumniForm.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
                alumniForm.classList.remove('d-none');
                successState.classList.add('d-none');
            });
        }
    }
});