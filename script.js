(() => {
    'use strict';

    const header = document.querySelector('.site-header');
    const navLinks = Array.from(document.querySelectorAll('.nav-pill-link'));
    const trackedSections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    // Sticky header border + active pill tracking
    const updateNavigationState = () => {
        if (header) {
            header.classList.toggle('is-scrolled', window.scrollY > 24);
        }

        const scrollMarker = window.scrollY + 140;
        let activeId = '';

        for (const section of trackedSections) {
            const top = section.getBoundingClientRect().top + window.scrollY;
            if (scrollMarker >= top) {
                activeId = section.id;
            }
        }

        navLinks.forEach((link) => {
            const isMatch = activeId && link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('is-active', Boolean(isMatch));
            if (isMatch) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    window.addEventListener('scroll', updateNavigationState, { passive: true });
    updateNavigationState();

    // Mobile navigation drawer with Escape key and focus return
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const drawerBackdrop = document.querySelector('[data-close-drawer]');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const openDrawer = () => {
        if (!mobileDrawer || !menuToggle) return;
        mobileDrawer.hidden = false;
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        if (drawerClose) {
            drawerClose.focus();
        }
    };

    const closeDrawer = (restoreFocus = true) => {
        if (!mobileDrawer || !menuToggle || mobileDrawer.hidden) return;
        mobileDrawer.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        if (restoreFocus) {
            menuToggle.focus();
        }
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', openDrawer);
    }

    if (drawerClose) {
        drawerClose.addEventListener('click', () => closeDrawer(true));
    }

    if (drawerBackdrop) {
        drawerBackdrop.addEventListener('click', () => closeDrawer(true));
    }

    mobileNavLinks.forEach((link) => {
        link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
            closeDrawer(true);
        }
        if (event.key === 'Escape' && caseModal && !caseModal.hidden) {
            closeCaseModal();
        }
    });

    // Case Study Detail Modal (BATIKU)
    const openBatikuBtn = document.getElementById('open-batiku-modal');
    const caseModal = document.getElementById('batiku-modal');
    const closeBatikuBtn = document.getElementById('close-batiku-modal');
    const modalCloseTriggers = document.querySelectorAll('[data-close-modal]');

    const openCaseModal = () => {
        if (!caseModal) return;
        caseModal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (closeBatikuBtn) {
            closeBatikuBtn.focus();
        }
    };

    const closeCaseModal = () => {
        if (!caseModal || caseModal.hidden) return;
        caseModal.hidden = true;
        document.body.style.overflow = '';
        if (openBatikuBtn) {
            openBatikuBtn.focus();
        }
    };

    if (openBatikuBtn) {
        openBatikuBtn.addEventListener('click', openCaseModal);
    }

    if (closeBatikuBtn) {
        closeBatikuBtn.addEventListener('click', closeCaseModal);
    }

    modalCloseTriggers.forEach((trigger) => {
        trigger.addEventListener('click', closeCaseModal);
    });

    // Interactive Software Skills inspector
    const skillTiles = Array.from(document.querySelectorAll('.skill-tile'));
    const readoutName = document.getElementById('skill-readout-name');
    const readoutRole = document.getElementById('skill-readout-role');
    const readoutDesc = document.getElementById('skill-readout-desc');

    const selectSkill = (tile) => {
        skillTiles.forEach((item) => {
            const active = item === tile;
            item.classList.toggle('is-selected', active);
            item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (readoutName) readoutName.textContent = tile.dataset.skillName || '';
        if (readoutRole) readoutRole.textContent = tile.dataset.skillRole || '';
        if (readoutDesc) readoutDesc.textContent = tile.dataset.skillDesc || '';
    };

    skillTiles.forEach((tile) => {
        tile.addEventListener('click', () => selectSkill(tile));
    });

    // Contact form validation and mailto handoff
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const messageInput = document.getElementById('sender-message');
    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');
    const formStatus = document.getElementById('form-status');

    const setFieldError = (input, errorEl, message) => {
        if (!input || !errorEl) return;
        errorEl.textContent = message;
        if (message) {
            input.setAttribute('aria-invalid', 'true');
        } else {
            input.removeAttribute('aria-invalid');
        }
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (contactForm) {
        [nameInput, emailInput, messageInput].forEach((field) => {
            if (!field) return;
            field.addEventListener('input', () => {
                if (field === nameInput) setFieldError(nameInput, errorName, '');
                if (field === emailInput) setFieldError(emailInput, errorEmail, '');
                if (field === messageInput) setFieldError(messageInput, errorMessage, '');
            });
        });

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nameVal = nameInput ? nameInput.value.trim() : '';
            const emailVal = emailInput ? emailInput.value.trim() : '';
            const messageVal = messageInput ? messageInput.value.trim() : '';

            let firstInvalid = null;

            if (nameVal.length < 2) {
                setFieldError(nameInput, errorName, 'Mohon masukkan nama minimal 2 karakter.');
                firstInvalid = firstInvalid || nameInput;
            } else {
                setFieldError(nameInput, errorName, '');
            }

            if (!emailPattern.test(emailVal)) {
                setFieldError(emailInput, errorEmail, 'Mohon masukkan alamat email yang valid.');
                firstInvalid = firstInvalid || emailInput;
            } else {
                setFieldError(emailInput, errorEmail, '');
            }

            if (messageVal.length < 5) {
                setFieldError(messageInput, errorMessage, 'Mohon tuliskan pesan minimal 5 karakter.');
                firstInvalid = firstInvalid || messageInput;
            } else {
                setFieldError(messageInput, errorMessage, '');
            }

            if (firstInvalid) {
                if (formStatus) {
                    formStatus.hidden = false;
                    formStatus.classList.add('is-error');
                    formStatus.textContent = 'Periksa kembali kolom yang masih belum lengkap sebelum mengirim.';
                }
                firstInvalid.focus();
                return;
            }

            const subject = encodeURIComponent(`Pesan Portofolio dari ${nameVal}`);
            const body = encodeURIComponent(`Nama: ${nameVal}\nEmail: ${emailVal}\n\nPesan:\n${messageVal}`);
            const mailtoHref = `mailto:athaillahhzz@gmail.com?subject=${subject}&body=${body}`;

            if (formStatus) {
                formStatus.hidden = false;
                formStatus.classList.remove('is-error');
                formStatus.textContent = `Pesan siap dikirim dari ${nameVal}. Aplikasi email Anda sedang dibuka untuk mengirim ke athaillahhzz@gmail.com.`;
            }

            window.location.href = mailtoHref;
            contactForm.reset();
        });
    }

    // Restrained scroll reveal (MOTION 2)
    const revealElements = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealElements.forEach((el) => observer.observe(el));
    }
})();
