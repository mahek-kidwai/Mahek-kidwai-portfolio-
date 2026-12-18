let PORTFOLIO_DATA = null;
let currentFilter = 'All';

function visualPlaceholder(style, title) {
  const safe = (title || '').replace(/[<>&"]/g, '');
  if (style === 'bars') {
    return `<svg viewBox="0 0 320 140" width="100%" height="100%" role="img" aria-label="${safe}">
      <rect x="28" y="84" width="32" height="34" rx="8" fill="currentColor" opacity="0.22"/>
      <rect x="74" y="60" width="32" height="58" rx="8" fill="currentColor" opacity="0.45"/>
      <rect x="120" y="34" width="32" height="84" rx="8" fill="currentColor" opacity="0.88"/>
      <rect x="176" y="42" width="112" height="12" rx="6" fill="currentColor" opacity="0.3"/>
      <rect x="176" y="64" width="84" height="10" rx="5" fill="currentColor" opacity="0.18"/>
      <rect x="176" y="84" width="96" height="10" rx="5" fill="currentColor" opacity="0.14"/>
    </svg>`;
  }
  if (style === 'split') {
    return `<svg viewBox="0 0 320 140" width="100%" height="100%" role="img" aria-label="${safe}">
      <rect x="24" y="24" width="128" height="92" rx="14" fill="currentColor" opacity="0.16"/>
      <rect x="168" y="24" width="128" height="92" rx="14" fill="currentColor" opacity="0.38"/>
      <rect x="40" y="48" width="76" height="10" rx="5" fill="currentColor" opacity="0.45"/>
      <rect x="40" y="68" width="92" height="8" rx="4" fill="currentColor" opacity="0.25"/>
      <rect x="184" y="48" width="76" height="10" rx="5" fill="currentColor" opacity="0.88"/>
      <rect x="184" y="68" width="92" height="8" rx="4" fill="currentColor" opacity="0.5"/>
    </svg>`;
  }
  if (style === 'flow') {
    return `<svg viewBox="0 0 320 140" width="100%" height="100%" role="img" aria-label="${safe}">
      <rect x="22" y="46" width="72" height="48" rx="14" fill="currentColor" opacity="0.28"/>
      <line x1="98" y1="70" x2="120" y2="70" stroke="currentColor" stroke-width="3" stroke-dasharray="4 4" opacity="0.55"/>
      <rect x="124" y="46" width="72" height="48" rx="14" fill="currentColor" opacity="0.55"/>
      <line x1="200" y1="70" x2="222" y2="70" stroke="currentColor" stroke-width="3" stroke-dasharray="4 4" opacity="0.55"/>
      <rect x="226" y="46" width="72" height="48" rx="14" fill="currentColor" opacity="0.88"/>
    </svg>`;
  }
  if (style === 'grid') {
    return `<svg viewBox="0 0 320 140" width="100%" height="100%" role="img" aria-label="${safe}">
      <rect x="28" y="22" width="124" height="42" rx="10" fill="currentColor" opacity="0.2"/>
      <rect x="168" y="22" width="124" height="42" rx="10" fill="currentColor" opacity="0.38"/>
      <rect x="28" y="76" width="124" height="42" rx="10" fill="currentColor" opacity="0.34"/>
      <rect x="168" y="76" width="124" height="42" rx="10" fill="currentColor" opacity="0.84"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 320 140" width="100%" height="100%" role="img" aria-label="${safe}">
    <rect x="36" y="22" width="248" height="96" rx="16" fill="currentColor" opacity="0.16"/>
    <rect x="56" y="44" width="84" height="52" rx="10" fill="currentColor" opacity="0.52"/>
    <rect x="158" y="48" width="104" height="12" rx="6" fill="currentColor" opacity="0.78"/>
    <rect x="158" y="70" width="78" height="10" rx="5" fill="currentColor" opacity="0.32"/>
  </svg>`;
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function switchView(viewName, projectId = null) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('is-active'));
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.nav === viewName || (viewName === 'detail' && b.dataset.nav === 'work'));
  });
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('is-active');
  if (viewName === 'detail' && projectId) {
    renderProjectDetail(projectId);
    window.location.hash = `project/${projectId}`;
  } else {
    window.location.hash = viewName;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function createProjectCard(p, showFeaturedLabel = false) {
  const visual = p.image
    ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}">`
    : `<div style="width:100%;height:100%;color:var(--accent);">${visualPlaceholder(p.visualStyle, p.title)}</div>`;
  const badgeText = showFeaturedLabel ? p.featuredLabel : p.category;
  const tagsHtml = (p.tags || []).slice(0, 3).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
  return `
    <article class="project-card" data-project-id="${escapeHtml(p.id)}" tabindex="0" role="button">
      <div class="card-visual">${visual}</div>
      <div class="card-top">
        <span class="role-badge">${escapeHtml(badgeText)}</span>
        <span class="card-company">${escapeHtml(p.company)}</span>
      </div>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.summary)}</p>
      <div class="tag-row">${tagsHtml}</div>
      <div class="card-footer"><span>Read case study</span><span>→</span></div>
    </article>`;
}

function bindCardClicks(container) {
  container.querySelectorAll('.project-card').forEach(card => {
    const open = () => switchView('detail', card.dataset.projectId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

function renderHome(data) {
  const { profile, experience, skills, projects } = data;
  document.getElementById('brand-initials').textContent = profile.initials || 'MK';
  document.getElementById('brand-name').textContent = profile.name;
  document.getElementById('hero-status').textContent = profile.availability;
  document.getElementById('hero-bio').textContent = profile.bio;
  document.getElementById('profile-name').textContent = profile.name;
  document.getElementById('profile-role').textContent = profile.role;
  document.getElementById('profile-location').textContent = profile.location;
  document.getElementById('profile-linkedin').href = profile.linkedin;
  document.getElementById('profile-email').href = `mailto:${profile.email}`;
  document.getElementById('contact-email-display').textContent = profile.email;
  document.getElementById('contact-email-link').href = `mailto:${profile.email}`;
  document.getElementById('contact-linkedin-link').href = profile.linkedin;
  document.getElementById('footer-text').textContent = `© ${new Date().getFullYear()} ${profile.name} · Product Manager`;

  document.getElementById('stats-strip').innerHTML = profile.stats.map(s => `
    <div class="stat-card"><div class="stat-value">${escapeHtml(s.value)}</div><div class="stat-label">${escapeHtml(s.label)}</div></div>`).join('');

  const featured = projects.filter(p => p.featured).slice(0, 3);
  document.getElementById('more-count-btn').textContent = `View All Projects (${projects.length}) →`;
  const featuredRoot = document.getElementById('featured-grid');
  featuredRoot.innerHTML = featured.map(p => createProjectCard(p, true)).join('');
  bindCardClicks(featuredRoot);

  document.getElementById('experience-list').innerHTML = experience.map(item => `
    <div class="timeline-item">
      <span class="timeline-period">${escapeHtml(item.period)} · ${escapeHtml(item.company)}</span>
      <h3>${escapeHtml(item.role)}</h3>
      <p>${escapeHtml(item.summary)}</p>
    </div>`).join('');

  document.getElementById('skills-list').innerHTML = skills.map(g => `
    <div class="skill-group">
      <h4>${escapeHtml(g.group)}</h4>
      <div class="tag-row">${g.items.map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
    </div>`).join('');
}

function renderWorkFilters(projects) {
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const bar = document.getElementById('filter-bar');
  bar.innerHTML = categories.map(cat => {
    const count = cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length;
    return `<button type="button" class="filter-chip ${currentFilter === cat ? 'is-active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
  }).join('');
  bar.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.cat;
      renderWorkFilters(projects);
      renderWorkGrid(projects);
    });
  });
}

function renderWorkGrid(projects) {
  const list = currentFilter === 'All' ? projects : projects.filter(p => p.category === currentFilter);
  const grid = document.getElementById('work-grid');
  grid.innerHTML = list.map(p => createProjectCard(p, false)).join('');
  bindCardClicks(grid);
}

function renderPrototypes(prototypes) {
  document.getElementById('proto-grid').innerHTML = (prototypes || []).map(pt => `
    <div class="proto-card">
      <div class="card-top"><span class="role-badge">${escapeHtml(pt.tag)}</span></div>
      <h3>${escapeHtml(pt.title)}</h3>
      <p>${escapeHtml(pt.description)}</p>
      <div><a class="btn btn-secondary btn-sm" href="${escapeHtml(pt.url)}" target="_blank" rel="noopener">Open Prototype ↗</a></div>
    </div>`).join('');
}

function renderVideoBlock(videoUrl, posterUrl) {
  if (!videoUrl) return '';
  const url = String(videoUrl).trim();
  // Support Loom share links
  if (url.includes('loom.com/share/')) {
    const id = url.split('loom.com/share/')[1].split(/[?#]/)[0];
    return `<div class="detail-video"><iframe src="https://www.loom.com/embed/${escapeHtml(id)}" allowfullscreen loading="lazy"></iframe></div>`;
  }
  // Support YouTube links (regular, short, or unlisted)
  if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
    let vid = '';
    if (url.includes('youtu.be/')) vid = url.split('youtu.be/')[1].split(/[?#]/)[0];
    else {
      const m = url.match(/[?&]v=([^&]+)/);
      if (m) vid = m[1];
    }
    if (vid) {
      return `<div class="detail-video"><iframe src="https://www.youtube.com/embed/${escapeHtml(vid)}" allowfullscreen loading="lazy"></iframe></div>`;
    }
  }
  // Local MP4 / WebM uploaded to videos/ folder on GitHub
  const posterAttr = posterUrl ? ` poster="${escapeHtml(posterUrl)}"` : '';
  return `<div class="detail-video"><video controls playsinline preload="metadata"${posterAttr}><source src="${escapeHtml(url)}">Your browser does not support video playback.</video></div>`;
}

function renderProjectDetail(id) {
  const projects = PORTFOLIO_DATA.projects;
  const idx = projects.findIndex(p => p.id === id);
  const p = projects[idx >= 0 ? idx : 0];
  const next = projects[(Math.max(0, idx) + 1) % projects.length];
  const visual = p.image
    ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}">`
    : `<div style="width:100%;height:100%;color:var(--accent);">${visualPlaceholder(p.visualStyle, p.title)}</div>`;
  const liveBtn = p.liveUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener">Open Live Build ↗</a>` : '';
  const artifactsHtml = (p.artifacts || []).map(a => `<li>${escapeHtml(a)}</li>`).join('');

  document.getElementById('detail-content').innerHTML = `
    <div class="detail-hero">
      <div class="card-top">
        <span class="role-badge">${escapeHtml(p.category)} · ${escapeHtml(p.year)}</span>
        <span class="card-company">${escapeHtml(p.company)}</span>
      </div>
      <h1>${escapeHtml(p.title)}</h1>
      <p class="detail-meta">${escapeHtml(p.role)}</p>
      <div class="hero-actions">${liveBtn}<button type="button" class="btn btn-secondary btn-sm" id="detail-all-work">← All Projects</button></div>
    </div>
    ${p.video ? renderVideoBlock(p.video, p.image) : `<div class="detail-visual">${visual}</div>`}
    <div class="detail-grid">
      <div class="detail-block"><h3><span class="num">01</span> Problem</h3><p>${escapeHtml(p.problem)}</p></div>
      <div class="detail-block"><h3><span class="num">02</span> Approach & Decisions</h3><p>${escapeHtml(p.approach)}</p></div>
      <div class="detail-block"><h3><span class="num">03</span> Key Artifacts</h3><ul>${artifactsHtml}</ul></div>
      <div class="detail-block"><h3><span class="num">04</span> Outcome & Impact</h3><p>${escapeHtml(p.outcome)}</p></div>
    </div>
    <div class="panel" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
      <div><div class="eyebrow" style="margin-bottom:0.15rem;">Next Project</div><strong style="font-family:var(--font-display);font-size:1.1rem;">${escapeHtml(next.title)}</strong></div>
      <button type="button" class="btn btn-primary btn-sm" id="next-project-btn">View Next →</button>
    </div>`;

  document.getElementById('detail-all-work').addEventListener('click', () => switchView('work'));
  document.getElementById('next-project-btn').addEventListener('click', () => switchView('detail', next.id));
}

function initTheme() {
  const saved = localStorage.getItem('mk-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('theme-toggle');
  const sync = () => {
    const t = document.documentElement.getAttribute('data-theme');
    btn.textContent = t === 'dark' ? '☀' : '☾';
    btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  };
  sync();
  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('mk-theme', next);
    sync();
  });
}

function initForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const first = form.firstName.value.trim();
    const last = form.lastName.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${first} ${last}`.trim())}&body=${encodeURIComponent(`${msg}\n\nFrom: ${first} ${last} (${email})`)}`;
    status.textContent = 'Opening your email app with this message ready to send.';
  });
  document.getElementById('copy-email-btn').addEventListener('click', () => {
    navigator.clipboard?.writeText(PORTFOLIO_DATA.profile.email).then(() => {
      document.getElementById('copy-email-btn').textContent = 'Copied!';
      setTimeout(() => { document.getElementById('copy-email-btn').textContent = 'Copy Email'; }, 1800);
    });
  });
}

function initNavigation() {
  document.querySelectorAll('[data-nav]').forEach(el => el.addEventListener('click', () => switchView(el.dataset.nav)));
  document.getElementById('more-count-btn').addEventListener('click', () => switchView('work'));
  document.getElementById('hero-work-btn').addEventListener('click', () => switchView('work'));
  document.getElementById('hero-contact-btn').addEventListener('click', () => switchView('contact'));
}

async function boot() {
  initTheme();
  try {
    const res = await fetch('./projects.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Could not load projects.json');
    PORTFOLIO_DATA = await res.json();
  } catch (err) {
    document.getElementById('featured-grid').innerHTML =
      '<div class="panel">Deploy on Vercel / GitHub Pages so <code>projects.json</code> loads dynamically.</div>';
    return;
  }
  renderHome(PORTFOLIO_DATA);
  renderWorkFilters(PORTFOLIO_DATA.projects);
  renderWorkGrid(PORTFOLIO_DATA.projects);
  renderPrototypes(PORTFOLIO_DATA.prototypes);
  initNavigation();
  initForm();
  const hash = window.location.hash.replace('#', '');
  if (hash.startsWith('project/')) switchView('detail', hash.split('/')[1]);
  else if (['home', 'work', 'prototypes', 'contact'].includes(hash)) switchView(hash);
}

document.addEventListener('DOMContentLoaded', boot);
