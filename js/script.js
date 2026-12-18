// ============================================
// PORTFOLIO JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;

    if (!prefersReducedMotion && window.Lenis) {
        lenis = new window.Lenis({ autoRaf: true });
    }

    if (!prefersReducedMotion && window.gsap) {
        const heroTimeline = window.gsap.timeline({
            defaults: { ease: 'power3.out' }
        });

        heroTimeline
            .from('.hero-text > *', {
                opacity: 0,
                y: 24,
                duration: 0.65,
                stagger: 0.08
            })
            .from('.hero-image', {
                opacity: 0,
                scale: 0.92,
                duration: 0.8
            }, '-=0.45');
    }

    if (!prefersReducedMotion && window.Motion && window.Motion.animate && window.Motion.inView) {
        const motionElements = document.querySelectorAll(
            '.section-title, .about-text, .skill-card, .project-card, .contact-item, .contact-form'
        );

        motionElements.forEach((element, index) => {
            element.classList.add('motion-reveal');

            window.Motion.inView(element, () => {
                window.Motion.animate(
                    element,
                    { opacity: 1, y: 0 },
                    {
                        duration: 0.7,
                        delay: (index % 4) * 0.08,
                        ease: 'easeOut'
                    }
                );
            }, { margin: '0px 0px -80px 0px' });
        });
    }

    // ==========================================
    // 1. MOBILE MENU TOGGLE
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        const isOpen = navMenu.classList.contains('active');
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Tutup menu saat link diklik
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Buka menu navigasi');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Buka menu navigasi');
            document.body.style.overflow = '';
            hamburger.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Buka menu navigasi');
            document.body.style.overflow = '';
        }
    });

    // ==========================================
    // 2. ACTIVE LINK SAAT SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    });

    // ==========================================
    // 3. SCROLL TO TOP BUTTON
    // ==========================================
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        if (lenis) {
            lenis.scrollTo(0);
        } else {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        }
    });

    // ==========================================
    // 5. FORM SUBMIT HANDLER
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast(message, type) {
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.className = `toast toast--${type} is-visible`;
        toastTimer = window.setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 4500);
    }

    // Atur email ini dengan membagi alamat menjadi bagian lokal dan domain.
    const emailParts = ['GANTI_EMAIL_ASLI', 'gmail.com'];
    const emailAddress = emailParts.join('@');
    const emailIsConfigured = emailParts[0] !== 'GANTI_EMAIL_ASLI';
    const contactEmail = document.getElementById('contactEmail');
    const copyEmailButton = document.getElementById('copyEmail');

    contactEmail.textContent = emailIsConfigured
        ? emailAddress
        : '[GANTI_EMAIL_ASLI@gmail.com]';

    // Nomor ditampilkan dinamis agar tidak tertulis utuh di HTML.
    document.getElementById('contactPhone').textContent =
        ['+62', '812', '3198', '5629'].join(' ');

    copyEmailButton.addEventListener('click', async () => {
        if (!emailIsConfigured) {
            showToast('Atur alamat email terlebih dahulu di js/script.js.', 'error');
            return;
        }

        try {
            await navigator.clipboard.writeText(emailAddress);
            showToast('Tersalin!', 'success');
        } catch (error) {
            showToast('Email tidak dapat disalin. Periksa izin clipboard browser.', 'error');
        }
    });

    const contactFields = ['name', 'email', 'subject', 'message'].map(
        id => document.getElementById(id)
    );
    const messageField = document.getElementById('message');
    const messageCount = document.getElementById('messageCount');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(field, showEmptyError) {
        const value = field.value.trim();
        let errorMessage = '';

        if (!value && showEmptyError) {
            errorMessage = 'Field ini wajib diisi.';
        } else if (value && field.id === 'email' && !emailRegex.test(value)) {
            errorMessage = 'Masukkan alamat email yang valid.';
        } else if (value && field.minLength > 0 && value.length < field.minLength) {
            errorMessage = `Isi minimal ${field.minLength} karakter.`;
        } else if (field.maxLength > 0 && value.length > field.maxLength) {
            errorMessage = `Isi maksimal ${field.maxLength} karakter.`;
        }

        const errorElement = document.getElementById(`${field.id}Error`);
        errorElement.textContent = errorMessage;
        field.setAttribute('aria-invalid', String(Boolean(errorMessage)));
        return !errorMessage;
    }

    function updateMessageCount() {
        messageCount.textContent = `${messageField.value.length}/1000 karakter`;
    }

    contactFields.forEach(field => {
        field.addEventListener('input', () => {
            validateField(field, field.dataset.touched === 'true');
            if (field === messageField) updateMessageCount();
        });

        field.addEventListener('blur', () => {
            field.dataset.touched = 'true';
            validateField(field, true);
        });
    });

    const portrait = document.querySelector('.hero-image img');
    const portraitFallback = new URL(portrait.dataset.fallback, document.baseURI).href;

    function usePortraitFallback() {
        if (portrait.src !== portraitFallback) portrait.src = portraitFallback;
    }

    portrait.addEventListener('error', usePortraitFallback);
    if (portrait.complete && portrait.naturalWidth === 0) usePortraitFallback();

    contactForm.addEventListener('submit', async event => {
        event.preventDefault();

        const isValid = contactFields
            .map(field => {
                field.dataset.touched = 'true';
                return validateField(field, true);
            })
            .every(Boolean);

        if (!isValid) {
            const firstInvalidField = contactFields.find(
                field => field.getAttribute('aria-invalid') === 'true'
            );
            firstInvalidField.focus();
            showToast('Periksa kembali field yang ditandai.', 'error');
            return;
        }

        contactFields.forEach(field => {
            field.value = field.value.trim();
        });

        if (document.getElementById('contactWebsite').value) {
            showToast('Pengiriman tidak dapat diproses.', 'error');
            return;
        }

        if (contactForm.action.includes('/YOUR_FORMSPREE_ID')) {
            showToast('Form belum dikonfigurasi. Isi Formspree ID di index.html.', 'error');
            return;
        }

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.setAttribute('aria-busy', 'true');
        submitButton.textContent = 'Mengirim...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { Accept: 'application/json' }
            });

            if (!response.ok) {
                showToast(`Pesan gagal dikirim (HTTP ${response.status}). Coba lagi nanti.`, 'error');
                return;
            }

            showToast('Terima kasih! Pesan Anda berhasil dikirim.', 'success');
            contactForm.reset();
            contactFields.forEach(field => {
                field.removeAttribute('aria-invalid');
                field.dataset.touched = 'false';
                document.getElementById(`${field.id}Error`).textContent = '';
            });
            updateMessageCount();
        } catch (error) {
            showToast('Terjadi kendala jaringan. Periksa koneksi lalu coba lagi.', 'error');
        } finally {
            submitButton.disabled = false;
            submitButton.removeAttribute('aria-busy');
            submitButton.textContent = originalButtonText;
        }
    });

    // Aktifkan Cloudflare Turnstile/reCAPTCHA di sisi backend untuk proteksi CAPTCHA.

    // ==========================================
    // 6. NAVBAR SCROLL EFFECT
    // ==========================================
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // ==========================================
    // 7. SMOOTH SCROLL UNTUK ANCHOR LINK
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();

                if (lenis) {
                    lenis.scrollTo(target, { offset: -70 });
                } else {
                    window.scrollTo({
                        top: target.offsetTop - 70,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth'
                    });
                }
            }
        });
    });

    console.log('%c🚀 Portfolio Loaded Successfully!', 
        'color: #667eea; font-size: 16px; font-weight: bold;');
});