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

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validasi sederhana
        if (!name || !email || !subject || !message) {
            alert('Mohon lengkapi semua field!');
            return;
        }

        // Validasi email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Format email tidak valid!');
            return;
        }

        // Simulasi pengiriman (di production, kirim ke API)
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Mengirim...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert(`Terima kasih ${name}! Pesan Anda sudah terkirim.`);
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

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