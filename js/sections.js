(function (global) {
    'use strict';

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function renderExperienceTimeline(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = items.map((item) => `
            <article class="timeline-item">
                <span class="timeline-marker" aria-hidden="true"></span>
                <div class="surface-card experience-card">
                    <div class="exp-top">
                        <h3 class="exp-title">${escapeHtml(item.title)}</h3>
                        <span class="exp-badge">${escapeHtml(item.type)}</span>
                    </div>
                    <p class="exp-org">${escapeHtml(item.organization)}</p>
                    <p class="exp-desc">${escapeHtml(item.description)}</p>
                    <div class="tag-row">
                        ${item.tags.map((tag) => `<span class="stack-badge">${escapeHtml(tag)}</span>`).join('')}
                    </div>
                </div>
            </article>
        `).join('');
    }

    function renderAchievementsGrid(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = items.map((item) => `
            <article class="surface-card experience-card">
                <div class="exp-top">
                    <h3 class="exp-title">${escapeHtml(item.title)}</h3>
                </div>
                <p class="exp-org">${escapeHtml(item.context)}</p>
                <p class="exp-desc">${escapeHtml(item.description)}</p>
                <div class="tag-row">
                    ${item.tags.map((tag) => `<span class="stack-badge">${escapeHtml(tag)}</span>`).join('')}
                </div>
            </article>
        `).join('');
    }

    function renderSkillsMatrix(containerId, groups) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = groups.map((group) => `
            <div class="surface-card skill-group-card ${group.wide ? 'skill-group-card--wide' : ''}">
                <div class="skill-group-header">
                    <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
                    <span class="skill-group-tag">${escapeHtml(group.tag)}</span>
                </div>
                <div class="skill-chip-list">
                    ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    function renderEducationTimeline(containerId, records) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = records.map((record) => `
            <article class="timeline-item">
                <span class="timeline-marker" aria-hidden="true"></span>
                <div class="surface-card edu-card">
                    <div class="edu-card-header">
                        <span class="edu-level">${escapeHtml(record.level)}</span>
                    </div>
                    <h3 class="edu-degree">${escapeHtml(record.degree)}</h3>
                    <p class="edu-institution">${escapeHtml(record.institution)}</p>
                    <p class="edu-notes">${escapeHtml(record.notes)}</p>
                </div>
            </article>
        `).join('');
    }

    function initSections() {
        const data = global.PortfolioData;
        if (!data) return;

        renderExperienceTimeline('experience-timeline', data.EXPERIENCE);
        renderAchievementsGrid('achievements-grid', data.ACHIEVEMENTS);
        renderSkillsMatrix('skills-matrix', data.SKILL_GROUPS);
        renderEducationTimeline('education-timeline', data.EDUCATION);
    }

    global.PortfolioSections = {
        init: initSections
    };
})(window);
