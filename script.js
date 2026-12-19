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

    // Interactive 3D Hanging Lanyard ID Card
    const lanyardStage = document.getElementById('lanyard-stage');
    const cardRig = document.getElementById('id-card-rig');
    const card3d = document.getElementById('id-card-3d');
    const cardSheen = document.getElementById('id-card-sheen');
    const flipBtn = document.getElementById('flip-id-card');
    const ribbonLeft = document.getElementById('lanyard-ribbon-left');
    const ribbonRight = document.getElementById('lanyard-ribbon-right');
    const lanyardStitch = document.getElementById('lanyard-stitch');
    const lanyardClasp = document.getElementById('lanyard-clasp');

    if (lanyardStage && cardRig && card3d) {
        let isFlipped = false;
        const frontFace = card3d.querySelector('.id-card-front');
        const backFace = card3d.querySelector('.id-card-back');

        const toggleFlip = () => {
            isFlipped = !isFlipped;
            card3d.classList.toggle('is-flipped', isFlipped);
            if (flipBtn) {
                flipBtn.setAttribute('aria-pressed', isFlipped ? 'true' : 'false');
                flipBtn.textContent = isFlipped ? 'Lihat Depan' : 'Balik Kartu';
            }
            if (frontFace) frontFace.setAttribute('aria-hidden', isFlipped ? 'true' : 'false');
            if (backFace) backFace.setAttribute('aria-hidden', isFlipped ? 'false' : 'true');
        };

        if (flipBtn) {
            flipBtn.addEventListener('click', toggleFlip);
        }

        cardRig.addEventListener('dblclick', toggleFlip);

        const anchorX = 210;
        const anchorY = 8;
        const restClipY = 94;

        let posX = 0;
        let posY = 0;
        let velX = 0;
        let velY = 0;
        let tiltX = 0;
        let tiltY = 0;
        let isDragging = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let originX = 0;
        let originY = 0;
        let rafId = null;

        const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

        const renderLanyardAndCard = () => {
            const stageRect = lanyardStage.getBoundingClientRect();
            const scaleX = stageRect.width > 0 ? 420 / stageRect.width : 1;
            const scaleY = stageRect.height > 0 ? 560 / stageRect.height : 1;

            const clipX = anchorX + posX * scaleX;
            const clipY = restClipY + posY * scaleY;

            // Natural bow on the lanyard strap when pulled sideways
            const ctrlX = anchorX + (clipX - anchorX) * 0.44;
            const ctrlY = (anchorY + clipY) * 0.52 + Math.abs(clipX - anchorX) * 0.08;

            if (ribbonLeft) {
                ribbonLeft.setAttribute('d', `M ${anchorX - 12} ${anchorY} Q ${ctrlX - 6} ${ctrlY} ${clipX - 5} ${clipY}`);
            }
            if (ribbonRight) {
                ribbonRight.setAttribute('d', `M ${anchorX + 12} ${anchorY} Q ${ctrlX + 6} ${ctrlY} ${clipX + 5} ${clipY}`);
            }
            if (lanyardStitch) {
                lanyardStitch.setAttribute('d', `M ${anchorX} ${anchorY} Q ${ctrlX} ${ctrlY} ${clipX} ${clipY}`);
            }

            const strapAngle = Math.atan2(clipX - anchorX, Math.max(24, clipY - anchorY)) * (180 / Math.PI);
            const swingZ = clamp(-strapAngle * 0.65 - velX * 0.35, -24, 24);

            if (lanyardClasp) {
                lanyardClasp.setAttribute('transform', `translate(${clipX.toFixed(1)}, ${clipY.toFixed(1)}) rotate(${(-strapAngle * 0.55).toFixed(1)})`);
            }

            const rx = clamp(tiltX + posY * 0.12, -18, 18);
            const ry = clamp(tiltY + posX * 0.16, -24, 24);

            cardRig.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) rotateZ(${swingZ.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

            if (cardSheen) {
                const sheenX = clamp(50 + ry * 1.4, 15, 85);
                const sheenY = clamp(24 - rx * 1.4, 10, 80);
                cardSheen.style.background = `radial-gradient(circle at ${sheenX.toFixed(0)}% ${sheenY.toFixed(0)}%, rgba(214, 230, 255, 0.2) 0%, rgba(214, 230, 255, 0) 62%)`;
            }
        };

        const stepPhysics = () => {
            if (!isDragging) {
                const stiffness = prefersReducedMotion ? 0.18 : 0.085;
                const damping = prefersReducedMotion ? 0.65 : 0.84;

                velX = (velX - posX * stiffness) * damping;
                velY = (velY - posY * stiffness) * damping;
                posX += velX;
                posY += velY;
                tiltX *= 0.86;
                tiltY *= 0.86;
            }

            renderLanyardAndCard();

            const isSettled =
                !isDragging &&
                Math.abs(posX) < 0.12 &&
                Math.abs(posY) < 0.12 &&
                Math.abs(velX) < 0.12 &&
                Math.abs(velY) < 0.12 &&
                Math.abs(tiltX) < 0.1 &&
                Math.abs(tiltY) < 0.1;

            if (isSettled) {
                posX = 0;
                posY = 0;
                velX = 0;
                velY = 0;
                tiltX = 0;
                tiltY = 0;
                renderLanyardAndCard();
                rafId = null;
                return;
            }

            rafId = window.requestAnimationFrame(stepPhysics);
        };

        const ensureLoop = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(stepPhysics);
            }
        };

        cardRig.addEventListener('pointerdown', (event) => {
            if (event.button !== 0 && event.pointerType === 'mouse') return;
            event.preventDefault();
            isDragging = true;
            cardRig.classList.add('is-dragging');
            try {
                cardRig.setPointerCapture(event.pointerId);
            } catch (_) {
                // Ignore if pointer capture is unavailable
            }
            dragStartX = event.clientX;
            dragStartY = event.clientY;
            originX = posX;
            originY = posY;
            velX = 0;
            velY = 0;
            ensureLoop();
        });

        cardRig.addEventListener('pointermove', (event) => {
            if (isDragging) {
                const nextX = clamp(originX + (event.clientX - dragStartX), -95, 95);
                const nextY = clamp(originY + (event.clientY - dragStartY), -28, 95);
                velX = (nextX - posX) * 0.45;
                velY = (nextY - posY) * 0.45;
                posX = nextX;
                posY = nextY;
                renderLanyardAndCard();
                return;
            }

            if (prefersReducedMotion) return;

            // Subtle 3D tilt on hover
            const rect = cardRig.getBoundingClientRect();
            const relX = (event.clientX - rect.left) / rect.width - 0.5;
            const relY = (event.clientY - rect.top) / rect.height - 0.5;
            tiltY = relX * 16;
            tiltX = -relY * 14;
            ensureLoop();
        });

        const releaseDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            cardRig.classList.remove('is-dragging');
            ensureLoop();
        };

        cardRig.addEventListener('pointerup', releaseDrag);
        cardRig.addEventListener('pointercancel', releaseDrag);

        cardRig.addEventListener('pointerleave', () => {
            if (!isDragging) {
                tiltX = 0;
                tiltY = 0;
                ensureLoop();
            }
        });

        renderLanyardAndCard();
    }
})();
