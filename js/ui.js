(function (global) {
    'use strict';

    function initThemeToggle() {
        const toggleBtn = document.getElementById('theme-toggle-btn');
        const sunIcon = document.getElementById('theme-icon-sun');
        const moonIcon = document.getElementById('theme-icon-moon');
        const root = document.documentElement;

        function applyTheme(theme) {
            if (theme === 'light') {
                root.setAttribute('data-theme', 'light');
                if (sunIcon) sunIcon.style.display = 'none';
                if (moonIcon) moonIcon.style.display = 'block';
                if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
            } else {
                root.removeAttribute('data-theme');
                if (sunIcon) sunIcon.style.display = 'block';
                if (moonIcon) moonIcon.style.display = 'none';
                if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to light theme');
            }
        }

        let savedTheme = 'dark';
        try {
            savedTheme = global.localStorage.getItem('portfolio-theme') || 'dark';
        } catch (err) {
            savedTheme = 'dark';
        }
        applyTheme(savedTheme);

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
                const next = current === 'light' ? 'dark' : 'light';
                applyTheme(next);
                try {
                    global.localStorage.setItem('portfolio-theme', next);
                } catch (err) {
                    // Ignore storage restrictions
                }
            });
        }
    }

    function initMobileNav() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const panel = document.getElementById('mobile-nav-panel');
        if (!menuBtn || !panel) return;

        function setOpen(open) {
            panel.classList.toggle('is-open', open);
            menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        menuBtn.addEventListener('click', function () {
            const isOpen = panel.classList.contains('is-open');
            setOpen(!isOpen);
        });

        panel.addEventListener('click', function (event) {
            if (event.target.closest('a')) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && panel.classList.contains('is-open')) {
                setOpen(false);
                menuBtn.focus();
            }
        });
    }

    function initActiveNavObserver() {
        const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
        if (!navLinks.length || typeof global.IntersectionObserver === 'undefined') return;

        const sectionMap = new Map();
        navLinks.forEach((link) => {
            const id = link.getAttribute('href').slice(1);
            const section = document.getElementById(id);
            if (section) sectionMap.set(section, link);
        });

        const observer = new global.IntersectionObserver(
            function (entries) {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    navLinks.forEach((l) => l.classList.remove('is-active'));
                    const activeLink = sectionMap.get(entry.target);
                    if (activeLink) activeLink.classList.add('is-active');
                });
            },
            {
                rootMargin: '-35% 0px -55% 0px',
                threshold: 0
            }
        );

        sectionMap.forEach((_, section) => observer.observe(section));
    }

    function initCopyButtons() {
        const copyButtons = document.querySelectorAll('[data-copy-text]');
        copyButtons.forEach((btn) => {
            const defaultLabel = btn.textContent.trim();
            let resetTimer = null;

            btn.addEventListener('click', async function () {
                const value = btn.getAttribute('data-copy-text');
                if (!value) return;

                let copied = false;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    try {
                        await navigator.clipboard.writeText(value);
                        copied = true;
                    } catch (err) {
                        copied = false;
                    }
                }

                if (!copied) {
                    const helper = document.createElement('textarea');
                    helper.value = value;
                    helper.setAttribute('readonly', '');
                    helper.style.position = 'fixed';
                    helper.style.opacity = '0';
                    document.body.appendChild(helper);
                    helper.select();
                    try {
                        copied = document.execCommand('copy');
                    } catch (err) {
                        copied = false;
                    }
                    document.body.removeChild(helper);
                }

                btn.textContent = copied ? 'Copied' : 'Failed';
                if (resetTimer) global.clearTimeout(resetTimer);
                resetTimer = global.setTimeout(function () {
                    btn.textContent = defaultLabel;
                }, 1800);
            });
        });
    }

    function initContactForm() {
        const form = document.getElementById('contactForm');
        const result = document.getElementById('result');
        const submitBtn = document.getElementById('submitBtn');
        if (!form || !result || !submitBtn) return;

        form.addEventListener('submit', async function (event) {
            event.preventDefault();
            const originalLabel = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            result.innerHTML = '';
            result.className = 'form-status';

            const formData = new FormData(form);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                const payload = await response.json();

                if (response.ok) {
                    result.className = 'form-status form-status--success';
                    result.textContent = 'Message sent successfully. Thank you for reaching out.';
                    form.reset();
                } else {
                    result.className = 'form-status form-status--error';
                    result.textContent = payload.message || 'Unable to send message right now.';
                }
            } catch (err) {
                result.className = 'form-status form-status--error';
                result.textContent = 'Network error while sending. Please try again or reach out via LinkedIn.';
            } finally {
                submitBtn.textContent = originalLabel;
                submitBtn.disabled = false;
            }
        });
    }

    function initCursorSpotlight() {
        const root = document.documentElement;
        if (!root) return;
        root.style.setProperty('--mx', '50vw');
        root.style.setProperty('--my', '30vh');

        global.addEventListener('pointermove', function (event) {
            root.style.setProperty('--mx', event.clientX + 'px');
            root.style.setProperty('--my', event.clientY + 'px');
        }, { passive: true });
    }

    function initScrollReveal() {
        const targets = Array.from(document.querySelectorAll(
            '.section-header, .about-copy, .pillars-grid, .contact-grid, .skills-matrix, .reveal'
        ));
        if (!targets.length) return;

        const prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || typeof global.IntersectionObserver === 'undefined') {
            targets.forEach((el) => el.classList.add('in'));
            return;
        }

        targets.forEach((el) => el.classList.add('reveal'));

        const observer = new global.IntersectionObserver(
            function (entries, obs) {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('in');
                    obs.unobserve(entry.target);
                });
            },
            { threshold: 0.15 }
        );

        targets.forEach((el) => observer.observe(el));
    }

    function initUI() {
        initThemeToggle();
        initMobileNav();
        initActiveNavObserver();
        initCopyButtons();
        initContactForm();
        initCursorSpotlight();
        initScrollReveal();
    }

    global.PortfolioUI = {
        init: initUI
    };
})(window);
