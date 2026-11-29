/**
 * ==============================================================================
 * YOMNA MOHAMED — DYNAMIC GITHUB PROJECTS INTEGRATION
 * Fetches public repositories from https://api.github.com/users/Yomnaaa1/repos
 * Includes rate-limit caching, exclusion list, featured list, and demo mapping.
 * Visual Identity: Elegant Plum & Rose Gold
 * ==============================================================================
 */

'use strict';

const GitHubProjects = (() => {
  const GITHUB_USERNAME = 'Yomnaaa1';
  const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
  const CACHE_KEY = `yomna_github_repos_cache`;
  const CACHE_TIMESTAMP_KEY = `yomna_github_repos_time`;
  const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour cache

  // Configurable Exclusions
  const exclusionList = [
    'test',
    'practice',
    'sandbox',
    'temp'
  ];

  // Configurable Featured Projects
  const featuredList = [
    'shop',
    'portfolio',
    'e-commerce-api',
    'task-management-system'
  ];

  // Configurable Live Demo URLs
  const liveDemoMap = {
    'portfolio': 'https://yomnaaa1.github.io/portfolio/'
  };

  // Curated Fallback Projects with verified engineering schematics
  const fallbackProjects = [
    {
      name: "scalable-ecommerce-order-api",
      title: "Scalable E-Commerce & Order Management API",
      description: "Full-stack e-commerce system built with Node.js, Express, MongoDB, and Angular featuring JWT role-based access control, cart mechanics, and database aggregation pipelines.",
      language: "JavaScript",
      stars: 5,
      forks: 2,
      updatedAt: "Recent",
      htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
      demoUrl: "https://yomnaaa1.github.io/portfolio/",
      isFeatured: true,
      image: "assets/images/project-ecommerce.svg"
    },
    {
      name: "enterprise-task-workflow-api",
      title: "Enterprise Task & Workflow Management API",
      description: "Enterprise task scheduling and team workflow service utilizing Express.js RESTful routing, MongoDB indexed queries, audit logging, and validation middleware.",
      language: "TypeScript",
      stars: 4,
      forks: 1,
      updatedAt: "Recent",
      htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
      demoUrl: null,
      isFeatured: true,
      image: "assets/images/project-taskflow.svg"
    },
    {
      name: "full-stack-shop-platform",
      title: "Full Stack Shop Application",
      description: "A complete end-to-end shopping application combining a Node.js/Express backend API (shop_back) with an interactive reactive Angular client (shop_front).",
      language: "TypeScript",
      stars: 6,
      forks: 2,
      updatedAt: "Recent",
      htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
      demoUrl: null,
      isFeatured: true,
      image: "assets/images/project-ecommerce.svg"
    },
    {
      name: "reactive-metrics-dashboard",
      title: "Reactive Metrics & Telemetry Dashboard",
      description: "Responsive telemetry dashboard developed with Angular and TypeScript, utilizing reactive forms, custom pipes, RxJS state streams, and fluid layout.",
      language: "Angular",
      stars: 3,
      forks: 1,
      updatedAt: "Recent",
      htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
      demoUrl: null,
      isFeatured: false,
      image: "assets/images/project-taskflow.svg"
    }
  ];

  let allLoadedProjects = [];
  let currentLanguageFilter = 'all';

  function init() {
    const refreshBtn = document.getElementById('github-refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        localStorage.removeItem(CACHE_KEY);
        localStorage.removeItem(CACHE_TIMESTAMP_KEY);
        fetchRepositories(true);
      });
    }

    fetchRepositories(false);
  }

  async function fetchRepositories(forceRefresh = false) {
    const container = document.getElementById('github-projects-container');
    if (!container) return;

    renderSkeleton(container);

    const cachedData = localStorage.getItem(CACHE_KEY);
    const cachedTime = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    const now = Date.now();

    if (!forceRefresh && cachedData && cachedTime && (now - parseInt(cachedTime, 10) < CACHE_DURATION_MS)) {
      try {
        const parsed = JSON.parse(cachedData);
        if (Array.isArray(parsed) && parsed.length > 0) {
          processAndRender(parsed);
          return;
        }
      } catch (e) {
        console.warn('Cache parse error:', e);
      }
    }

    try {
      const response = await fetch(API_URL, {
        headers: { 'Accept': 'application/vnd.github.v3+json' }
      });

      if (!response.ok) {
        throw new Error(`GitHub API error ${response.status}`);
      }

      const repos = await response.json();
      if (Array.isArray(repos) && repos.length > 0) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(repos));
        localStorage.setItem(CACHE_TIMESTAMP_KEY, now.toString());
        processAndRender(repos);
        if (forceRefresh && window.showToastNotification) {
          window.showToastNotification('Synced projects with GitHub account!');
        }
      } else {
        processAndRender(fallbackProjects);
      }
    } catch (err) {
      console.warn('GitHub API offline or rate-limited; using curated engineering projects:', err);
      processAndRender(fallbackProjects);
      if (forceRefresh && window.showToastNotification) {
        window.showToastNotification('Displaying curated case studies (offline/rate-limit)');
      }
    }
  }

  function processAndRender(rawRepos) {
    let filtered = rawRepos.filter(repo => {
      if (!repo || !repo.name) return false;
      const lower = repo.name.toLowerCase();
      if (exclusionList.some(ex => lower.includes(ex.toLowerCase()))) return false;
      return true;
    });

    filtered = filtered.map(repo => {
      const isFeat = repo.isFeatured || featuredList.some(feat => repo.name.toLowerCase() === feat.toLowerCase());
      const schematicImg = repo.image || (repo.name.toLowerCase().includes('task') ? 'assets/images/project-taskflow.svg' : 'assets/images/project-ecommerce.svg');
      return {
        name: repo.name,
        title: repo.title || formatTitle(repo.name),
        description: repo.description || 'Full-stack application engineered with clean architecture, scalable REST APIs, and structured data handling.',
        language: repo.language || 'JavaScript',
        stars: repo.stars !== undefined ? repo.stars : (repo.stargazers_count || 0),
        forks: repo.forks !== undefined ? repo.forks : (repo.forks_count || 0),
        updatedAt: repo.updatedAt || formatDate(repo.updated_at || repo.pushed_at),
        htmlUrl: repo.htmlUrl || repo.html_url || `https://github.com/${GITHUB_USERNAME}/${repo.name}`,
        demoUrl: repo.demoUrl || liveDemoMap[repo.name] || null,
        isFeatured: isFeat,
        image: schematicImg
      };
    });

    filtered.sort((a, b) => {
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return 0;
    });

    allLoadedProjects = filtered;
    renderFilterChips();
    renderCards();
  }

  function renderFilterChips() {
    const wrap = document.getElementById('github-languages-filter');
    if (!wrap) return;

    const languages = new Set(['all']);
    allLoadedProjects.forEach(p => {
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

    const visible = allLoadedProjects.filter(p => {
      if (currentLanguageFilter === 'all') return true;
      return p.language.toLowerCase() === currentLanguageFilter;
    });

    if (visible.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; background: var(--surface-card); border: 1px dashed var(--border-medium); border-radius: var(--radius-lg);">
          <p style="font-family: var(--font-heading); font-size: 1.15rem; color: var(--text-primary); margin-bottom: 0.5rem;">
            No repositories found matching this language.
          </p>
          <p style="font-size: 0.9rem; color: var(--text-muted);">
            Select "All Case Studies" to explore all projects.
          </p>
        </div>
      `;
      return;
    }

    visible.forEach(proj => {
      const card = document.createElement('article');
      card.className = 'card-plum project-case-card reveal-on-scroll';
      card.setAttribute('data-tilt', '');

      // Schematic Image Preview
      const previewBox = document.createElement('div');
      previewBox.className = 'project-schematic-preview';

      const img = document.createElement('img');
      img.className = 'project-schematic-img';
      img.src = proj.image;
      img.alt = `${proj.title} architecture schematic`;
      img.loading = 'lazy';
      previewBox.appendChild(img);

      const pillStrip = document.createElement('div');
      pillStrip.className = 'project-meta-pill-strip';

      const langPill = document.createElement('span');
      langPill.className = 'schematic-pill';
      langPill.textContent = proj.language;
      pillStrip.appendChild(langPill);

      if (proj.isFeatured) {
        const featPill = document.createElement('span');
        featPill.className = 'schematic-pill feat';
        featPill.textContent = '★ Case Study';
        pillStrip.appendChild(featPill);
      }
      previewBox.appendChild(pillStrip);
      card.appendChild(previewBox);

      // Card Content Body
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

      // Telemetry row
      const telemetry = document.createElement('div');
      telemetry.className = 'project-telemetry-row';
      telemetry.innerHTML = `
        <span>★ ${proj.stars}</span>
        <span>⑂ ${proj.forks}</span>
        <span>Updated: ${escapeHTML(proj.updatedAt)}</span>
      `;
      body.appendChild(telemetry);

      // Actions strip
      const actions = document.createElement('div');
      actions.className = 'project-actions-strip';

      const repoBtn = document.createElement('a');
      repoBtn.className = 'btn btn-sm btn-outline';
      repoBtn.href = proj.htmlUrl;
      repoBtn.target = '_blank';
      repoBtn.rel = 'noopener noreferrer';
      repoBtn.setAttribute('aria-label', `View ${proj.name} on GitHub`);
      repoBtn.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
        </svg>
        <span>GitHub</span>
      `;
      actions.appendChild(repoBtn);

      if (proj.demoUrl) {
        const demoBtn = document.createElement('a');
        demoBtn.className = 'btn btn-sm btn-primary';
        demoBtn.href = proj.demoUrl;
        demoBtn.target = '_blank';
        demoBtn.rel = 'noopener noreferrer';
        demoBtn.innerHTML = `
          <span>Live Demo</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        `;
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

  function renderSkeleton(container) {
    container.innerHTML = `
      <div style="height: 380px; background: var(--surface-card); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); animation: shimmerWave 1.6s infinite;"></div>
      <div style="height: 380px; background: var(--surface-card); border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); animation: shimmerWave 1.6s infinite;"></div>
    `;
  }

  function formatTitle(name) {
    if (!name) return '';
    return name
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  }

  function formatDate(iso) {
    if (!iso) return 'Recent';
    try {
      return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return 'Recent';
    }
  }

  function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&<>'"]/g, t => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[t] || t));
  }

  return {
    init,
    refresh: () => fetchRepositories(true)
  };
})();

document.addEventListener('DOMContentLoaded', GitHubProjects.init);
