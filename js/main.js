(function () {
  'use strict';

  const grid = document.getElementById('portfolioGrid');
  const teamGrid = document.getElementById('teamGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxSubtitle = document.getElementById('lightboxSubtitle');
  const lightboxVideo = document.getElementById('lightboxVideo');

  let currentFilter = 'all';
  let visibleProjects = [];
  let lightboxIndex = 0;

  // Build portfolio
  function renderPortfolio() {
    grid.innerHTML = '';
    visibleProjects = currentFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.category === currentFilter);

    visibleProjects.forEach((project, i) => {
      const pad = String(project.page).padStart(2, '0');
      const el = document.createElement('article');
      el.className = 'portfolio-item reveal';
      el.dataset.index = i;
      el.innerHTML = `
        <img src="assets/thumbs/page-${pad}.jpg" alt="${project.title}" loading="lazy">
        <span class="portfolio-badge">${project.service}</span>
        <div class="portfolio-overlay">
          <h3>${project.title}</h3>
          <p>${project.subtitle}</p>
        </div>
      `;
      el.addEventListener('click', () => openLightbox(i));
      grid.appendChild(el);
    });

    observeReveals();
  }

  // Build team
  function renderTeam() {
    teamGrid.innerHTML = TEAM.map(member => `
      <article class="team-card reveal">
        <div class="team-card-img">
          <img src="${member.image}" alt="${member.name}" loading="lazy">
        </div>
        <div class="team-card-body">
          <h3>${member.name}</h3>
          <p class="team-alias">${member.alias}</p>
          <p class="team-role">${member.role}</p>
          <p class="team-bio">${member.bio}</p>
          <a href="${member.instagram}" target="_blank" rel="noopener" class="team-ig">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            ${member.handle}
          </a>
        </div>
      </article>
    `).join('');
    observeReveals();
  }

  // Lightbox
  function openLightbox(index) {
    lightboxIndex = index;
    const project = visibleProjects[index];
    const pad = String(project.page).padStart(2, '0');
    lightboxImg.src = `assets/full/page-${pad}.jpg`;
    lightboxImg.alt = project.title;
    lightboxTitle.textContent = project.title;
    lightboxSubtitle.textContent = `${project.service} · ${project.subtitle}`;
    if (project.video) {
      lightboxVideo.href = project.video;
      lightboxVideo.style.display = 'inline-block';
    } else {
      lightboxVideo.style.display = 'none';
    }
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + visibleProjects.length) % visibleProjects.length;
    openLightbox(lightboxIndex);
  }

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox(1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  // Filter
  document.querySelectorAll('.category-card').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-card').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderPortfolio();
    });
  });

  // Nav scroll + mobile menu
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Scroll reveal
  function observeReveals() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
  }

  renderPortfolio();
  renderTeam();
  observeReveals();
})();
