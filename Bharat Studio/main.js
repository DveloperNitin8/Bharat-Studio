/**
 * BHARAT STUDIO - Main JS
 * 
 * Handles animations, scroll effects, and mobile menu.
 */

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const revealElements = document.querySelectorAll('.reveal');

    // 1. Reveal Animations on Scroll
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.9;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    // 2. Sticky Header Effect
    const stickyHeader = () => {
        if (window.scrollY > 50) {
            header.style.height = '70px';
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            header.style.height = '80px';
            header.style.background = 'rgba(10, 10, 10, 0.8)';
        }
    };

    // 3. Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initial check and Event Listeners
    window.addEventListener('scroll', () => {
        revealOnScroll();
        stickyHeader();
    });

    // Run once on load
    revealOnScroll();
    stickyHeader();

    // 4. Portfolio Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 0);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400);
                }
            });
        });
    });

    // 5. Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightbox = document.querySelector('.close-lightbox');

    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h3').innerText;
            const subtitle = item.querySelector('p').innerText;

            lightbox.style.display = 'block';
            lightboxImg.src = img.src;
            lightboxCaption.innerHTML = `<strong>${title}</strong><br>${subtitle}`;
            document.body.style.overflow = 'hidden'; // Prevent scroll
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // 6. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Close menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // 7. Lead Capture Popup Logic
    const leadPopup = document.getElementById('lead-popup');
    const closePopup = document.querySelector('.close-popup');
    const popupForm = document.getElementById('popup-form');

    if (leadPopup) {
        // Show after 5 seconds if not seen before
        setTimeout(() => {
            if (!localStorage.getItem('popupShown')) {
                leadPopup.style.display = 'block';
            }
        }, 5000);

        if (closePopup) {
            closePopup.addEventListener('click', () => {
                leadPopup.style.display = 'none';
                localStorage.setItem('popupShown', 'true');
            });
        }

        if (popupForm) {
            popupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Congratulations! Your 10% OFF coupon has been sent to your email.');
                leadPopup.style.display = 'none';
                localStorage.setItem('popupShown', 'true');
            });
        }

        // Close on backdrop click
        window.addEventListener('click', (e) => {
            if (e.target === leadPopup) {
                leadPopup.style.display = 'none';
                localStorage.setItem('popupShown', 'true');
            }
        });
    }

    // Custom Premium Dropdown Logic
    function initCustomSelect() {
        const customSelect = document.getElementById('custom-event-select');
        if (!customSelect) return;

        const trigger = customSelect.querySelector('.select-trigger');
        const options = customSelect.querySelectorAll('.custom-option');
        const hiddenInput = document.getElementById('event-type-hidden');

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            customSelect.classList.toggle('active');
        });

        options.forEach(option => {
            option.addEventListener('click', () => {
                const value = option.getAttribute('data-value');
                const text = option.textContent;

                // Update UI
                trigger.textContent = text;
                hiddenInput.value = value;
                trigger.style.color = 'var(--color-white)';

                // Mark selected
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');

                // Close dropdown
                customSelect.classList.remove('active');
            });
        });

        // Close when clicking outside
        document.addEventListener('click', () => {
            customSelect.classList.remove('active');
        });
    }

    initCustomSelect();
});



