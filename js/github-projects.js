/**
 * ==============================================================================
 * YOMNA MOHAMED — PROJECTS CASE STUDIES MODULE
 * Curated projects showcase (no fabricated fallback projects).
 * Visual Identity: Elegant Plum & Rose Gold
 * ==============================================================================
 */

'use strict';

const GitHubProjects = (() => {
  const GITHUB_USERNAME = 'Yomnaaa1';
  const CACHE_KEY = 'yomna_github_repos_cache';
  const CACHE_TIMESTAMP_KEY = 'yomna_github_repos_time';

  // Verified projects approved by Yomna
  const curatedProjects = [
    {
      title: 'Dar — Full-Stack E-Commerce & Order Management Platform',
      description:
        'Bilingual (AR/EN) clothing storefront and order management system built with Node.js, Express 5, MongoDB, and Angular 22. Features JWT role-based manager auth, Paymob online checkout with HMAC webhook verification, and a persistent MongoDB-backed email confirmation queue.',
      language: 'Node.js · Angular',
      isFeatured: true,
      image: 'assets/images/project-ecommerce.svg',
      htmlUrl: 'https://github.com/Yomnaaa1/dar-ecommerce-platform',
    },
  ];

  let currentLanguageFilter = 'all';

  function init() {
    // Clear any stale cached GitHub repositories from earlier builds
    try {
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem(CACHE_TIMESTAMP_KEY);
    } catch (e) {
      // Ignore storage access restrictions
    }

    renderSection();
  }

  function renderSection() {
    const statusBar = document.querySelector('.github-status-bar');
    const filtersRow = document.getElementById('github-languages-filter');
    const container = document.getElementById('github-projects-container');
    if (!container) return;

    if (curatedProjects.length === 0) {
      if (statusBar) statusBar.style.display = 'none';
      if (filtersRow) filtersRow.style.display = 'none';

      container.innerHTML = `
        <div class="card-plum reveal-on-scroll is-visible" style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 2rem; border-style: dashed; border-color: var(--border-medium);">
          <span class="section-tag" style="margin-bottom: 1rem;">CURATED PORTFOLIO // IN PROGRESS</span>
          <h3 style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.75rem;">
            Engineering Case Studies Coming Soon
          </h3>
          <p style="font-size: 0.98rem; color: var(--text-secondary); max-width: 560px; margin: 0 auto 1.75rem auto; line-height: 1.7;">
            Selected backend and full-stack engineering projects with architectural breakdowns and live demos are being prepared for this space.
          </p>
          <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            <span>Visit GitHub Profile</span>
          </a>
        </div>
      `;
      return;
    }

    if (statusBar) statusBar.style.display = 'none';

    renderFilterChips();
    renderCards();
  }

  function renderFilterChips() {
    const wrap = document.getElementById('github-languages-filter');
    if (!wrap) return;

    const languages = new Set(['all']);
    curatedProjects.forEach(p => {
      if (p.language) languages.add(p.language);
    });

    wrap.innerHTML = '';
    languages.forEach(lang => {
      const chip = document.createElement('button');
      chip.className = `filter-lang-chip ${lang.toLowerCase() === currentLanguageFilter ? 'active' : ''}`;
      chip.textContent = lang === 'all' ? 'All Case Studies' : lang;
      chip.setAttribute('type', 'button');
      chip.setAttribute('data-lang', lang.toLowerCase());

      chip.addEventListener('click', () => {
        wrap.querySelectorAll('.filter-lang-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentLanguageFilter = lang.toLowerCase();
        renderCards();
      });

      wrap.appendChild(chip);
    });
  }

  function renderCards() {
    const container = document.getElementById('github-projects-container');
    if (!container) return;

    container.innerHTML = '';

    const visible = curatedProjects.filter(p => {
      if (currentLanguageFilter === 'all') return true;
      return (p.language || '').toLowerCase() === currentLanguageFilter;
    });

    visible.forEach(proj => {
      const card = document.createElement('article');
      card.className = 'card-plum project-case-card reveal-on-scroll';
      card.setAttribute('data-tilt', '');

      const previewBox = document.createElement('div');
      previewBox.className = 'project-schematic-preview';

      if (proj.image) {
        const img = document.createElement('img');
        img.className = 'project-schematic-img';
        img.src = proj.image;
        img.alt = `${proj.title} preview`;
        img.loading = 'lazy';
        previewBox.appendChild(img);
      }

      const pillStrip = document.createElement('div');
      pillStrip.className = 'project-meta-pill-strip';

      if (proj.language) {
        const langPill = document.createElement('span');
        langPill.className = 'schematic-pill';
        langPill.textContent = proj.language;
        pillStrip.appendChild(langPill);
      }

      if (proj.isFeatured) {
        const featPill = document.createElement('span');
        featPill.className = 'schematic-pill feat';
        featPill.textContent = '★ Case Study';
        pillStrip.appendChild(featPill);
      }
      previewBox.appendChild(pillStrip);
      card.appendChild(previewBox);

      const body = document.createElement('div');
      body.className = 'project-details-body';

      const title = document.createElement('h3');
      title.className = 'project-case-title';
      title.textContent = proj.title;
      body.appendChild(title);

      const desc = document.createElement('p');
      desc.className = 'project-case-overview';
      desc.textContent = proj.description;
      body.appendChild(desc);

      const actions = document.createElement('div');
      actions.className = 'project-actions-strip';

      if (proj.htmlUrl) {
        const repoBtn = document.createElement('a');
        repoBtn.className = 'btn btn-sm btn-outline';
        repoBtn.href = proj.htmlUrl;
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        repoBtn.textContent = 'GitHub';
        actions.appendChild(repoBtn);
      }

      if (proj.demoUrl) {
        const demoBtn = document.createElement('a');
        demoBtn.className = 'btn btn-sm btn-primary';
        demoBtn.href = proj.demoUrl;
        demoBtn.target = '_blank';
        demoBtn.rel = 'noopener noreferrer';
        demoBtn.textContent = 'Live Demo';
        actions.appendChild(demoBtn);
      }

      body.appendChild(actions);
      card.appendChild(body);
      container.appendChild(card);
    });

    if (window.AnimationEngine) {
      if (typeof window.AnimationEngine.initScrollReveal === 'function') {
        window.AnimationEngine.initScrollReveal();
      }
      if (typeof window.AnimationEngine.initTiltCards === 'function') {
        window.AnimationEngine.initTiltCards();
      }
    }
  }

  return {
    init
  };
})();

document.addEventListener('DOMContentLoaded', GitHubProjects.init);
