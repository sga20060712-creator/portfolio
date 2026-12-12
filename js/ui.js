(function (global) {
    'use strict';

    function initThemeToggle() {
        const toggleBtn = document.getElementById('theme-toggle-btn');
        const sunIcon = document.getElementById('theme-icon-sun');
        const moonIcon = document.getElementById('theme-icon-moon');
        const root = document.documentElement;

        function applyTheme(theme) {
            if (theme === 'cobalt') {
                root.setAttribute('data-theme', 'cobalt');
                if (sunIcon) sunIcon.style.display = 'none';
                if (moonIcon) moonIcon.style.display = 'block';
                if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to sunset portal theme');
            } else {
                root.removeAttribute('data-theme');
                if (sunIcon) sunIcon.style.display = 'block';
                if (moonIcon) moonIcon.style.display = 'none';
                if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to cobalt theme');
            }
        }

        let savedTheme = 'sunset';
        try {
            savedTheme = global.localStorage.getItem('portfolio-theme') || 'sunset';
        } catch (err) {
            savedTheme = 'sunset';
        }
        applyTheme(savedTheme);

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                const current = root.getAttribute('data-theme') === 'cobalt' ? 'cobalt' : 'sunset';
                const next = current === 'cobalt' ? 'sunset' : 'cobalt';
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

    function initPortalScene() {
        const root = document.documentElement;
        const camera = document.getElementById('portal-camera');
        const dustHost = document.getElementById('portal-dust');
        const heroVideo = document.getElementById('heroVideo');
        const loopFade = document.getElementById('video-loop-fade');
        const motionQuery = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
        let prefersReduced = Boolean(motionQuery && motionQuery.matches);
        const conn = global.navigator && global.navigator.connection;
        const saveData = Boolean(conn && conn.saveData);
        let videoError = false;

        function safePlayVideo(v) {
            if (!v || typeof v.play !== 'function') return;
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(function () {});
        }

        function syncHeroVideoState() {
            if (!heroVideo) return;
            if (videoError || prefersReduced || saveData) {
                heroVideo.removeAttribute('autoplay');
                if (typeof heroVideo.pause === 'function') heroVideo.pause();
                heroVideo.classList.remove('is-ready');
                if (loopFade) loopFade.classList.remove('is-fading');
                return;
            }
            heroVideo.playbackRate = 1;
            if (document.hidden) {
                if (typeof heroVideo.pause === 'function') heroVideo.pause();
            } else {
                safePlayVideo(heroVideo);
            }
        }

        if (heroVideo) {
            heroVideo.playbackRate = 1;

            if (prefersReduced || saveData) {
                heroVideo.removeAttribute('autoplay');
                if (typeof heroVideo.pause === 'function') heroVideo.pause();
            } else {
                if (heroVideo.readyState >= 3) {
                    heroVideo.classList.add('is-ready');
                }
                heroVideo.addEventListener('canplay', function () {
                    if (!prefersReduced && !saveData && !videoError) {
                        heroVideo.classList.add('is-ready');
                    }
                });
                safePlayVideo(heroVideo);
            }

            const handleVideoError = function () {
                videoError = true;
                heroVideo.classList.remove('is-ready');
                if (loopFade) loopFade.classList.remove('is-fading');
            };
            heroVideo.addEventListener('error', handleVideoError);
            const sourceEl = heroVideo.querySelector('source');
            if (sourceEl) sourceEl.addEventListener('error', handleVideoError);

            heroVideo.addEventListener('timeupdate', function () {
                if (!loopFade || !heroVideo.duration || heroVideo.duration <= 1.4) return;
                const remaining = heroVideo.duration - heroVideo.currentTime;
                if (remaining <= 0.7) {
                    loopFade.classList.add('is-fading');
                } else {
                    loopFade.classList.remove('is-fading');
                }
            });

            document.addEventListener('visibilitychange', syncHeroVideoState);

            if (motionQuery && typeof motionQuery.addEventListener === 'function') {
                motionQuery.addEventListener('change', function (event) {
                    prefersReduced = event.matches;
                    syncHeroVideoState();
                    if (prefersReduced && dustHost) {
                        dustHost.innerHTML = '';
                    }
                });
            }
        }

        if (dustHost && !prefersReduced) {
            const particles = [];
            for (let i = 0; i < 20; i++) {
                const left = (4 + ((i * 41) % 92)).toFixed(1);
                const size = (2 + (i % 3)).toFixed(0);
                const dur = (7 + ((i * 1.7) % 8)).toFixed(2);
                const delay = (-((i * 1.3) % 12)).toFixed(2);
                particles.push(
                    `<span class="dust-speck" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;"></span>`
                );
            }
            dustHost.innerHTML = particles.join('');
        }

        if (camera && !prefersReduced) {
            root.style.setProperty('--px', '0px');
            root.style.setProperty('--py', '0px');
            global.addEventListener('pointermove', function (event) {
                if (prefersReduced) return;
                const nx = (event.clientX / Math.max(global.innerWidth || 1, 1)) - 0.5;
                const ny = (event.clientY / Math.max(global.innerHeight || 1, 1)) - 0.5;
                root.style.setProperty('--px', (nx * -14).toFixed(2) + 'px');
                root.style.setProperty('--py', (ny * -9).toFixed(2) + 'px');
            }, { passive: true });
        }
    }

    function initHeroSteps() {
        const data = global.PortfolioData;
        const stepsBar = document.getElementById('hero-steps-bar');
        const prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (stepsBar && data) {
            const stepMeta = [
                {
                    title: data.PROJECT_CATEGORIES[1] || 'AI & Machine Learning',
                    desc: 'Vision, NLP & diagnostic pipelines',
                    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z"/></svg>'
                },
                {
                    title: data.PROJECT_CATEGORIES[2] || 'Full-Stack Development',
                    desc: 'FastAPI, Flask & React platforms',
                    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
                },
                {
                    title: data.PROJECT_CATEGORIES[3] || 'Robotics & Simulation',
                    desc: 'Three.js kinematics & physics',
                    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l9 4.9V17L12 22l-9-4.9V7z"/></svg>'
                },
                {
                    title: data.PROJECT_CATEGORIES[4] || 'Games & 3D Graphics',
                    desc: 'OpenGL shaders & 120 Hz rigid body',
                    icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>'
                }
            ];

            stepsBar.innerHTML = stepMeta.map((step, i) => `
                <button
                    type="button"
                    class="hero-step-cell ${i === 0 ? 'is-active' : ''}"
                    data-step-idx="${i}"
                    data-filter-category="${step.title}"
                    aria-label="Explore ${step.title} projects"
                >
                    <div class="hero-step-tile">${step.icon}</div>
                    <div class="hero-step-copy">
                        <div class="hero-step-title">${step.title}</div>
                        <div class="hero-step-desc">${step.desc}</div>
                    </div>
                </button>
                ${i < stepMeta.length - 1 ? '<span class="hero-step-sep" aria-hidden="true">›</span>' : ''}
            `).join('') + '<span class="hero-steps-flow" aria-hidden="true"></span>';

            const cells = Array.from(stepsBar.querySelectorAll('.hero-step-cell'));
            let activeIdx = 0;

            function setActiveStep(idx) {
                activeIdx = idx;
                cells.forEach((c, i) => c.classList.toggle('is-active', i === idx));
            }

            cells.forEach((cell, idx) => {
                cell.addEventListener('pointerenter', function () {
                    setActiveStep(idx);
                });
                cell.addEventListener('click', function () {
                    setActiveStep(idx);
                    const category = cell.getAttribute('data-filter-category');
                    const tabsContainer = document.getElementById('project-filter-tabs');
                    if (tabsContainer && category) {
                        const matchingTab = Array.from(tabsContainer.querySelectorAll('.filter-tab'))
                            .find((tab) => tab.getAttribute('data-category') === category);
                        if (matchingTab) {
                            matchingTab.click();
                        }
                    }
                    const projectsSection = document.getElementById('projects');
                    if (projectsSection && typeof projectsSection.scrollIntoView === 'function') {
                        projectsSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
                    }
                });
            });

            if (!prefersReduced && cells.length > 1) {
                global.setInterval(function () {
                    setActiveStep((activeIdx + 1) % cells.length);
                }, 2800);
            }
        }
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
        initPortalScene();
        initHeroSteps();
        initScrollReveal();
    }

    global.PortfolioUI = {
        init: initUI
    };
})(window);
