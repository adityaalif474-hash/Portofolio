// Portfolio interactions: CSS transitions and native browser APIs only.
document.addEventListener('DOMContentLoaded', function () {
    const root = document.documentElement;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    root.classList.add('js-enabled');

    // Theme preference: explicit user choice wins over the system preference.
    const themeToggle = document.getElementById('themeToggle');
    let savedTheme = null;

    try {
        savedTheme = window.localStorage.getItem('portfolio-theme');
    } catch (error) {
        console.warn('Tema tidak dapat disimpan di localStorage.', error);
    }
    if (savedTheme !== 'light' && savedTheme !== 'dark') savedTheme = null;

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        root.dataset.theme = isDark ? 'dark' : 'light';
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute(
            'aria-label',
            isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'
        );
        themeToggle.querySelector('i').className =
            `fas ${isDark ? 'fa-sun' : 'fa-moon'}`;
        document.querySelector('meta[name="theme-color"]').content =
            isDark ? '#151c2b' : '#5263c5';
    }

    const initialTheme = savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initialTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);

        try {
            window.localStorage.setItem('portfolio-theme', nextTheme);
            savedTheme = nextTheme;
        } catch (error) {
            console.warn('Preferensi tema tidak dapat disimpan.', error);
        }
    });

    const systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    systemThemeQuery.addEventListener('change', event => {
        if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
    });

    // Typewriter is replaced with a static line whenever reduced motion is requested.
    const typewriter = document.getElementById('typewriterText');
    const typewriterPhrases = [
        'Full Stack Developer',
        'Web Enthusiast',
        'Problem Solver'
    ];
    let typewriterTimer;
    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function stopTypewriter() {
        window.clearTimeout(typewriterTimer);
    }

    function runTypewriter() {
        if (reducedMotionQuery.matches) {
            stopTypewriter();
            typewriter.textContent = typewriterPhrases.join(' | ');
            return;
        }

        const phrase = typewriterPhrases[phraseIndex];
        characterIndex += deleting ? -1 : 1;
        typewriter.textContent = phrase.slice(0, characterIndex);

        let delay = deleting ? 38 : 72;
        if (!deleting && characterIndex === phrase.length) {
            deleting = true;
            delay = 1300;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % typewriterPhrases.length;
            delay = 280;
        }

        typewriterTimer = window.setTimeout(runTypewriter, delay);
    }

    if (reducedMotionQuery.matches) {
        typewriter.textContent = typewriterPhrases.join(' | ');
    } else {
        typewriterTimer = window.setTimeout(runTypewriter, 500);
    }

    reducedMotionQuery.addEventListener('change', () => {
        if (reducedMotionQuery.matches) {
            stopTypewriter();
            typewriter.textContent = typewriterPhrases.join(' | ');
        } else {
            phraseIndex = 0;
            characterIndex = 0;
            deleting = false;
            typewriter.textContent = '';
            typewriterTimer = window.setTimeout(runTypewriter, 250);
        }
    });

    // Mobile navigation retains keyboard and Escape support.
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMobileMenu(returnFocus) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Buka menu navigasi');
        document.body.style.overflow = '';
        if (returnFocus) hamburger.focus();
    }

    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.getAttribute('aria-expanded') !== 'true';
        hamburger.classList.toggle('active', isOpen);
        navMenu.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute(
            'aria-label',
            isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
        );
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => closeMobileMenu(false));
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMobileMenu(false);
    });

    // Accessible tabs: arrow keys, Home and End move focus and the active panel.
    const skillTabs = Array.from(document.querySelectorAll('[role="tab"]'));

    function selectSkillTab(tab, moveFocus) {
        skillTabs.forEach(item => {
            const selected = item === tab;
            item.setAttribute('aria-selected', String(selected));
            item.tabIndex = selected ? 0 : -1;
            document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
        });
        if (moveFocus) tab.focus();
    }

    skillTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectSkillTab(tab, false));
        tab.addEventListener('keydown', event => {
            let nextIndex = index;
            if (event.key === 'ArrowRight') nextIndex = (index + 1) % skillTabs.length;
            else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + skillTabs.length) % skillTabs.length;
            else if (event.key === 'Home') nextIndex = 0;
            else if (event.key === 'End') nextIndex = skillTabs.length - 1;
            else return;

            event.preventDefault();
            selectSkillTab(skillTabs[nextIndex], true);
        });
    });

    // Projects are kept as editable data so details and modal content stay consistent.
    const projects = {
        ecommerce: {
            title: 'E-Commerce Platform',
            category: 'E-Commerce',
            summary: 'Platform belanja online dengan fitur pembayaran dan dashboard admin.',
            problem: 'Katalog, keranjang, pembayaran, dan status pesanan perlu disajikan dalam satu alur belanja yang mudah dipahami.',
            role: 'Pengembangan alur aplikasi web untuk pengalaman belanja pelanggan dan pengelolaan admin.',
            challenge: 'Menjaga alur belanja tetap jelas di perangkat berbeda dan menghubungkan pengalaman pelanggan dengan kebutuhan pengelolaan admin.',
            solution: 'Menyusun antarmuka katalog, alur pesanan, dan dashboard admin sesuai lingkup platform.',
            outcome: 'Menggabungkan pengalaman belanja pelanggan dan pengelolaan pesanan dalam satu platform.',
            technologies: ['React', 'Node.js', 'MongoDB'],
            screenshots: [],
            links: []
        },
        dashboard: {
            title: 'Analytics Dashboard',
            category: 'Dashboard & Data',
            summary: 'Dashboard real-time untuk monitoring data bisnis dengan chart interaktif.',
            problem: 'Data bisnis yang tersebar sulit dipantau cepat dan dibandingkan dalam satu tampilan.',
            role: 'Pengembangan antarmuka dashboard dan integrasi visualisasi data.',
            challenge: 'Menyajikan ringkasan dan grafik yang mudah dibaca tanpa mengorbankan responsivitas.',
            solution: 'Membuat dashboard berbasis Vue.js dengan visualisasi Chart.js dan layanan Express sesuai stack proyek.',
            outcome: 'Menyediakan ringkasan visual terpusat untuk membantu pemantauan data bisnis.',
            technologies: ['Vue.js', 'Express', 'Chart.js'],
            screenshots: [],
            links: []
        },
        safeedu: {
            title: 'SafeEdu',
            category: 'Sistem Informasi Sekolah',
            summary: 'Sistem informasi pelaporan kerusakan fasilitas dan pelanggaran kode etik di lingkungan sekolah.',
            problem: 'Laporan kerusakan fasilitas dan pelanggaran kode etik berasal dari kebutuhan yang berbeda, sehingga sekolah memerlukan alur pencatatan yang terstruktur dan mudah ditindaklanjuti.',
            role: 'Pengembangan sistem informasi pelaporan berbasis web menggunakan PHP, Laravel, dan MySQL.',
            challenge: 'Menyusun kategori dan data laporan yang konsisten untuk dua jenis kasus, sekaligus menjaga formulir mudah digunakan oleh warga sekolah.',
            solution: 'Menyusun alur pelaporan berbasis Laravel/PHP dan MySQL dengan kategori utama kerusakan fasilitas serta pelanggaran kode etik.',
            outcome: 'Memusatkan pengajuan laporan kerusakan fasilitas dan pelanggaran kode etik dalam sistem informasi sekolah.',
            technologies: ['PHP', 'Laravel', 'MySQL'],
            screenshots: [],
            links: [
                { label: 'Buka SafeEdu', href: 'https://safe-edu.kodingan.web.id/' },
                { label: 'Repositori SafeEdu', href: 'https://github.com/AdiPutra3421/SafeEdu' }
            ]
        }
    };

    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const projectEmptyState = document.getElementById('projectEmptyState');
    const filterTimeouts = new WeakMap();

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            button.classList.add('is-active');
            button.setAttribute('aria-pressed', 'true');
            filterButtons.filter(item => item !== button).forEach(item => {
                item.classList.remove('is-active');
                item.setAttribute('aria-pressed', 'false');
            });

            let visibleCount = 0;
            projectCards.forEach(card => {
                window.clearTimeout(filterTimeouts.get(card));
                const technologies = card.dataset.technologies.split(' ');
                const matches = filter === 'all' ||
                    (filter === 'react-vue'
                        ? technologies.some(technology => technology === 'react' || technology === 'vue')
                        : technologies.includes(filter));

                if (matches) {
                    card.hidden = false;
                    card.classList.remove('is-hiding');
                    card.classList.add('is-entering');
                    card.getBoundingClientRect();
                    window.requestAnimationFrame(() => card.classList.remove('is-entering'));
                    visibleCount += 1;
                } else {
                    card.classList.add('is-hiding');
                    const timeout = window.setTimeout(() => {
                        card.hidden = true;
                        card.classList.remove('is-hiding');
                    }, reducedMotionQuery.matches ? 0 : 210);
                    filterTimeouts.set(card, timeout);
                }
            });

            projectEmptyState.hidden = visibleCount > 0;
        });
    });

    const projectModal = document.getElementById('projectModal');
    const modalDialog = projectModal.querySelector('.modal-dialog');
    const modalCloseButton = projectModal.querySelector('.modal-close');
    const modalGallery = document.getElementById('modalGallery');
    let lastProjectTrigger = null;

    function addGalleryPlaceholder(message) {
        const placeholder = document.createElement('div');
        placeholder.className = 'gallery-placeholder';
        placeholder.setAttribute('role', 'status');
        placeholder.textContent = message;
        modalGallery.append(placeholder);
    }

    function renderProjectGallery(project) {
        modalGallery.replaceChildren();

        if (project.screenshots.length === 0) {
            addGalleryPlaceholder('Galeri screenshot proyek akan ditambahkan.');
            return;
        }

        project.screenshots.forEach((screenshot, index) => {
            const figure = document.createElement('figure');
            const image = document.createElement('img');
            image.src = screenshot;
            image.alt = `Screenshot ${project.title}, tampilan ${index + 1}`;
            image.width = 1280;
            image.height = 720;
            image.loading = 'lazy';
            image.decoding = 'async';
            image.addEventListener('error', () => {
                figure.replaceChildren();
                figure.classList.add('gallery-placeholder');
                figure.textContent = `Screenshot tidak ditemukan: ${screenshot}`;
            }, { once: true });
            figure.append(image);
            modalGallery.append(figure);
        });
    }

    function openProject(card) {
        const project = projects[card.dataset.project];
        if (!project) return;

        lastProjectTrigger = card;
        document.getElementById('modalCategory').textContent = project.category;
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalSummary').textContent = project.summary;
        document.getElementById('modalProblem').textContent = project.problem;
        document.getElementById('modalRole').textContent = project.role;
        document.getElementById('modalChallenge').textContent = project.challenge;
        document.getElementById('modalSolution').textContent = project.solution;
        document.getElementById('modalOutcome').textContent = project.outcome;

        const techContainer = document.getElementById('modalTech');
        techContainer.replaceChildren();
        project.technologies.forEach(technology => {
            const tag = document.createElement('span');
            tag.textContent = technology;
            techContainer.append(tag);
        });

        const linksContainer = document.getElementById('modalLinks');
        linksContainer.replaceChildren();
        project.links.forEach(link => {
            const anchor = document.createElement('a');
            anchor.href = link.href;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.textContent = link.label;
            linksContainer.append(anchor);
        });

        renderProjectGallery(project);
        projectModal.hidden = false;
        document.body.classList.add('modal-open');
        window.requestAnimationFrame(() => projectModal.classList.add('is-open'));
        modalCloseButton.focus();
    }

    function closeProjectModal() {
        if (projectModal.hidden) return;
        projectModal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
        projectModal.hidden = true;
        if (lastProjectTrigger) lastProjectTrigger.focus();
    }

    projectCards.forEach(card => card.addEventListener('click', () => openProject(card)));
    modalCloseButton.addEventListener('click', closeProjectModal);
    projectModal.querySelector('[data-modal-close]').addEventListener('click', closeProjectModal);

    projectModal.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        const focusable = Array.from(projectModal.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )).filter(element => !element.closest('[hidden]'));
        if (focusable.length === 0) {
            event.preventDefault();
            modalDialog.focus();
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            if (!projectModal.hidden) closeProjectModal();
            else if (navMenu.classList.contains('active')) closeMobileMenu(true);
        }
    });

    // Counters and subtle section reveals run only when visible.
    const revealElements = document.querySelectorAll(
        '.section-title, .about-text, .skill-tabs, .skills-panel, .project-card, .timeline-item, .placeholder-card, .contact-item, .contact-form'
    );

    if (!reducedMotionQuery.matches && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        revealElements.forEach(element => {
            element.classList.add('reveal-on-scroll');
            revealObserver.observe(element);
        });
    }

    const counters = document.querySelectorAll('.counter');
    const counterFrames = new Map();
    const counterObserver = !reducedMotionQuery.matches && 'IntersectionObserver' in window
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const counter = entry.target;
                const target = Number(counter.dataset.target);
                const suffix = counter.dataset.suffix || '';
                const startTime = performance.now();
                const duration = 1000;

                function countFrame(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = `${Math.round(target * eased)}${suffix}`;
                    if (progress < 1) {
                        counterFrames.set(counter, window.requestAnimationFrame(countFrame));
                    } else {
                        counterFrames.delete(counter);
                    }
                }

                counterFrames.set(counter, window.requestAnimationFrame(countFrame));
                observer.unobserve(counter);
            });
        }, { threshold: 0.6 })
        : null;

    if (counterObserver) {
        counters.forEach(counter => {
            counter.textContent = `0${counter.dataset.suffix || ''}`;
            counterObserver.observe(counter);
        });
    }

    reducedMotionQuery.addEventListener('change', event => {
        if (!event.matches) return;
        counters.forEach(counter => {
            const frame = counterFrames.get(counter);
            if (frame) window.cancelAnimationFrame(frame);
            counterFrames.delete(counter);
            counter.textContent = `${counter.dataset.target}${counter.dataset.suffix || ''}`;
        });
        document.querySelectorAll('.tilt-card, .magnetic-button').forEach(element => {
            element.style.removeProperty('--tilt-x');
            element.style.removeProperty('--tilt-y');
            element.style.removeProperty('--magnetic-x');
            element.style.removeProperty('--magnetic-y');
        });
    });

    // Scroll work is combined into one requestAnimationFrame callback.
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTopButton = document.getElementById('scrollTop');
    const header = document.querySelector('.header');
    const timeline = document.getElementById('experienceTimeline');
    const timelineProgress = document.getElementById('timelineProgress');
    let scrollFramePending = false;

    function updateScrollEffects() {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
            ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
            : 0;
        scrollProgress.style.width = `${progress}%`;
        scrollProgress.setAttribute('aria-valuenow', String(Math.round(progress)));
        scrollTopButton.classList.toggle('show', window.scrollY > 500);
        header.style.boxShadow = window.scrollY > 50
            ? '0 5px 20px rgba(0,0,0,0.12)'
            : '';

        document.querySelectorAll('section[id]').forEach(section => {
            const top = section.offsetTop - 110;
            const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (link && window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                link.classList.add('active');
            }
        });

        if (reducedMotionQuery.matches) {
            timelineProgress.style.transform = 'scaleY(1)';
        } else {
            const timelineTop = timeline.getBoundingClientRect().top + window.scrollY;
            const timelineHeight = timeline.offsetHeight;
            const timelinePosition = window.scrollY + window.innerHeight * 0.72 - timelineTop;
            const timelineRatio = Math.min(1, Math.max(0, timelinePosition / timelineHeight));
            timelineProgress.style.transform = `scaleY(${timelineRatio})`;
        }

        scrollFramePending = false;
    }

    window.addEventListener('scroll', () => {
        if (scrollFramePending) return;
        scrollFramePending = true;
        window.requestAnimationFrame(updateScrollEffects);
    }, { passive: true });
    window.addEventListener('resize', updateScrollEffects, { passive: true });
    reducedMotionQuery.addEventListener('change', updateScrollEffects);
    updateScrollEffects();

    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;

            event.preventDefault();
            closeMobileMenu(false);
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 76,
                behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
            });
        });
    });

    // Timeline line is static for reduced-motion users; otherwise scroll-linked.
    if (reducedMotionQuery.matches) timelineProgress.style.transform = 'scaleY(1)';

    // Tilt and magnetic movement are limited to fine pointers and disabled for reduced motion.
    if (finePointerQuery.matches) {
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('pointermove', event => {
                if (reducedMotionQuery.matches) return;
                const rect = card.getBoundingClientRect();
                const horizontal = (event.clientX - rect.left) / rect.width - 0.5;
                const vertical = (event.clientY - rect.top) / rect.height - 0.5;
                card.style.setProperty('--tilt-x', `${vertical * -4}deg`);
                card.style.setProperty('--tilt-y', `${horizontal * 4}deg`);
            });
            card.addEventListener('pointerleave', () => {
                card.style.removeProperty('--tilt-x');
                card.style.removeProperty('--tilt-y');
            });
        });

        document.querySelectorAll('.magnetic-button').forEach(button => {
            button.addEventListener('pointermove', event => {
                if (reducedMotionQuery.matches) return;
                const rect = button.getBoundingClientRect();
                const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
                const y = (event.clientY - rect.top - rect.height / 2) * 0.08;
                button.style.setProperty('--magnetic-x', `${x}px`);
                button.style.setProperty('--magnetic-y', `${y}px`);
            });
            button.addEventListener('pointerleave', () => {
                button.style.removeProperty('--magnetic-x');
                button.style.removeProperty('--magnetic-y');
            });
        });
    }

    // Contact information is assembled in the browser rather than embedded in HTML.
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast(message, type) {
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.className = `toast toast--${type} is-visible`;
        toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4500);
    }

    const emailParts = ['adityaaliffahresi26', 'gmail.com'];
    const emailAddress = emailParts.join('@');
    const emailIsConfigured = emailParts[0] !== 'GANTI_EMAIL_ASLI';
    document.getElementById('contactEmail').textContent = emailIsConfigured
        ? emailAddress
        : '[GANTI_EMAIL_ASLI@gmail.com]';
    document.getElementById('contactPhone').textContent =
        ['0812', '3198', '5629'].join(' ');

    document.getElementById('copyEmail').addEventListener('click', async () => {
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

        document.getElementById(`${field.id}Error`).textContent = errorMessage;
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
        const isValid = contactFields.map(field => {
            field.dataset.touched = 'true';
            return validateField(field, true);
        }).every(Boolean);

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

    console.log('Portfolio interactions ready.');
});
