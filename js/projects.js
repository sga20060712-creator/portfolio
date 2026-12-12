(function (global) {
    'use strict';

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function renderProjectCard(project, githubUrl, idx, immediateReveal) {
        const stackHtml = project.stack
            .slice(0, 6)
            .map((tech) => `<span class="stack-badge">${escapeHtml(tech)}</span>`)
            .join('');
        const extraCount = project.stack.length > 6
            ? `<span class="stack-badge">+${project.stack.length - 6}</span>`
            : '';
        const featuresHtml = project.showFeaturesOnCard && Array.isArray(project.features) && project.features.length
            ? `<ul class="project-card-features">${project.features
                  .slice(0, 3)
                  .map((feat) => `<li>${escapeHtml(feat)}</li>`)
                  .join('')}</ul>`
            : '';

        const glowX = 28 + ((idx * 19) % 44);
        const glowY = 30 + ((idx * 23) % 40);

        return `
            <article
                class="surface-card surface-card-interactive project-card reveal${immediateReveal ? ' in' : ''}"
                data-project-id="${escapeHtml(project.id)}"
            >
                <div class="project-artwork" style="--x: ${glowX}%; --y: ${glowY}%;">
                    <div class="project-artwork-glow" aria-hidden="true"></div>
                    <div class="project-artwork-heatmap" aria-hidden="true"></div>
                    <div class="project-artwork-top">
                        <span class="project-index" aria-hidden="true">${escapeHtml(project.index)}</span>
                        <span class="status-badge status-badge--${escapeHtml(project.statusType)}">${escapeHtml(project.status)}</span>
                    </div>
                    <div class="project-artwork-bottom">
                        <span class="project-category-badge">${escapeHtml(project.primaryCategory)}</span>
                    </div>
                </div>
                <div class="project-body">
                    <div>
                        <h3 class="project-title">${escapeHtml(project.title)}</h3>
                        <p class="project-summary">${escapeHtml(project.summary)}</p>
                        ${featuresHtml}
                    </div>
                    <div>
                        <div class="tag-row">
                            ${stackHtml}${extraCount}
                        </div>
                        <div class="project-card-footer">
                            <button
                                type="button"
                                class="inspect-link"
                                data-open-project="${escapeHtml(project.id)}"
                            >
                                <span>View Details</span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                    <path d="M5 12h14M12 5l7 7-7 7"/>
                                </svg>
                            </button>
                            <a
                                href="${escapeHtml(project.repoUrl || githubUrl)}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="project-ext-link"
                                aria-label="Open GitHub repository for ${escapeHtml(project.title)}"
                            >
                                <span>GitHub</span>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    function initProjects(modal) {
        const data = global.PortfolioData;
        const tabsContainer = document.getElementById('project-filter-tabs');
        const columnsContainer = document.getElementById('projects-columns');
        const academicList = document.getElementById('academic-projects-list');
        const realWorldList = document.getElementById('realworld-projects-list');
        const internshipList = document.getElementById('internship-projects-list');
        const academicCountEl = document.getElementById('academic-projects-count');
        const realWorldCountEl = document.getElementById('realworld-projects-count');
        const internshipCountEl = document.getElementById('internship-projects-count');
        const countLabel = document.getElementById('projects-visible-count');

        if (!data || !tabsContainer || !columnsContainer || !academicList || !realWorldList || !internshipList) return;

        let activeCategory = 'All';

        function getFilteredProjects(category) {
            if (category === 'All') return data.PROJECTS;
            return data.PROJECTS.filter((project) => project.categories.includes(category));
        }

        function renderTabs() {
            tabsContainer.innerHTML = data.PROJECT_CATEGORIES.map((category) => {
                const count = getFilteredProjects(category).length;
                const isActive = category === activeCategory;
                return `
                    <button
                        type="button"
                        class="filter-tab ${isActive ? 'is-active' : ''}"
                        data-category="${escapeHtml(category)}"
                        aria-pressed="${isActive ? 'true' : 'false'}"
                    >
                        <span>${escapeHtml(category)}</span>
                        <span class="filter-count">${count}</span>
                    </button>
                `;
            }).join('');
        }

        function renderCards(immediateReveal) {
            const visibleProjects = getFilteredProjects(activeCategory);
            const academicProjects = visibleProjects.filter((p) => p.track === 'academic');
            const realWorldProjects = visibleProjects.filter((p) => p.track === 'real-world');
            const internshipProjects = visibleProjects.filter((p) => p.track === 'internship');

            if (countLabel) {
                countLabel.textContent = `Showing ${visibleProjects.length} of ${data.PROJECTS.length} projects`;
            }
            if (academicCountEl) {
                academicCountEl.textContent = String(academicProjects.length).padStart(2, '0');
            }
            if (realWorldCountEl) {
                realWorldCountEl.textContent = String(realWorldProjects.length).padStart(2, '0');
            }
            if (internshipCountEl) {
                internshipCountEl.textContent = String(internshipProjects.length).padStart(2, '0');
            }

            academicList.innerHTML = academicProjects.length
                ? academicProjects.map((p, idx) => renderProjectCard(p, data.PROFILE.githubUrl, idx, immediateReveal)).join('')
                : '<div class="projects-empty-state">No academic projects match this category filter.</div>';

            realWorldList.innerHTML = realWorldProjects.length
                ? realWorldProjects.map((p, idx) => renderProjectCard(p, data.PROFILE.githubUrl, idx, immediateReveal)).join('')
                : '<div class="projects-empty-state">No real-world impact projects match this category filter.</div>';

            internshipList.innerHTML = internshipProjects.length
                ? internshipProjects.map((p, idx) => renderProjectCard(p, data.PROFILE.githubUrl, idx, immediateReveal)).join('')
                : '<div class="projects-empty-state">No internship projects match this category filter.</div>';
        }

        tabsContainer.addEventListener('click', function (event) {
            const btn = event.target.closest('.filter-tab');
            if (!btn) return;
            activeCategory = btn.getAttribute('data-category') || 'All';
            renderTabs();
            renderCards(true);
        });

        columnsContainer.addEventListener('pointermove', function (event) {
            const card = event.target.closest('.project-card');
            if (!card) return;
            const artwork = card.querySelector('.project-artwork');
            if (!artwork) return;
            const rect = artwork.getBoundingClientRect();
            const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100));
            const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100));
            artwork.style.setProperty('--x', `${x.toFixed(1)}%`);
            artwork.style.setProperty('--y', `${y.toFixed(1)}%`);
        }, { passive: true });

        columnsContainer.addEventListener('click', function (event) {
            if (event.target.closest('.project-ext-link')) {
                return;
            }
            const btn = event.target.closest('[data-open-project]');
            const card = event.target.closest('.project-card');
            const id = btn
                ? btn.getAttribute('data-open-project')
                : card
                ? card.getAttribute('data-project-id')
                : null;
            if (!id) return;
            const project = data.PROJECTS.find((p) => p.id === id);
            if (project && modal) {
                modal.open(project);
            }
        });

        renderTabs();
        renderCards(false);
    }

    global.PortfolioProjects = {
        init: initProjects
    };
})(window);
