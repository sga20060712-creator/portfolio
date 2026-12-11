(function (global) {
    'use strict';

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function initModalController() {
        const backdrop = document.getElementById('project-modal');
        const closeBtn = document.getElementById('modal-close-btn');
        const categoryEl = document.getElementById('modal-category');
        const statusEl = document.getElementById('modal-status');
        const titleEl = document.getElementById('modal-title');
        const overviewEl = document.getElementById('modal-overview');
        const problemEl = document.getElementById('modal-problem');
        const solutionEl = document.getElementById('modal-solution');
        const featuresHeadingEl = document.getElementById('modal-features-heading');
        const featuresEl = document.getElementById('modal-features');
        const stackEl = document.getElementById('modal-stack');
        const linksEl = document.getElementById('modal-links');

        if (!backdrop) return { open: function () {}, close: function () {} };

        let lastFocusedElement = null;

        function close() {
            backdrop.classList.remove('is-open');
            backdrop.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
        }

        function open(project) {
            if (!project) return;
            lastFocusedElement = document.activeElement;

            categoryEl.textContent = project.primaryCategory;
            if (statusEl) {
                statusEl.textContent = project.status;
                statusEl.className = `status-badge status-badge--${project.statusType}`;
            }
            titleEl.textContent = project.title;
            if (overviewEl) overviewEl.textContent = project.overview;
            problemEl.textContent = project.problem;
            solutionEl.textContent = project.solution;
            if (featuresHeadingEl) {
                featuresHeadingEl.textContent = project.featuresLabel || 'Key Features';
            }

            featuresEl.innerHTML = project.features
                .map((item) => `<li>${escapeHtml(item)}</li>`)
                .join('');

            stackEl.innerHTML = project.stack
                .map((tech) => `<span class="stack-badge">${escapeHtml(tech)}</span>`)
                .join('');

            if (linksEl) {
                const links = project.links || [];
                linksEl.innerHTML = links
                    .map((link) => `
                        <div class="modal-link-row">
                            <a
                                href="${escapeHtml(link.url)}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-sm btn-secondary"
                            >
                                <span>${escapeHtml(link.label)}</span>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                                </svg>
                            </a>
                            ${link.note ? `<span class="modal-link-note">${escapeHtml(link.note)}</span>` : ''}
                        </div>
                    `)
                    .join('');
            }

            backdrop.classList.add('is-open');
            backdrop.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            if (closeBtn) {
                closeBtn.focus();
            }
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', close);
        }

        backdrop.addEventListener('click', function (event) {
            if (event.target === backdrop) {
                close();
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && backdrop.classList.contains('is-open')) {
                close();
            }
        });

        return { open, close };
    }

    global.PortfolioModal = {
        init: initModalController
    };
})(window);
