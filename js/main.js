/* ============================================================
   main.js — Michael Yousi Portfolio
   ============================================================ */

// ── Nav toggle ───────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('show');
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
    });
    // Close on outside click
    document.addEventListener('click', e => {
        if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('show');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ── Active nav link ──────────────────────────────────────────
(function markActiveNav() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a:not(.btn)').forEach(a => {
        const href = a.getAttribute('href') || '';
        if (href === page || (page === '' && href === 'index.html') ||
            (href !== 'index.html' && page.startsWith(href.replace('.html', '')))) {
            a.classList.add('active');
        }
    });
})();

// ── Scroll reveal ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Skill bar animations ─────────────────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll('.skill-fill').forEach(bar => {
                bar.style.width = bar.dataset.width || '0%';
            });
            skillObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-grid').forEach(el => skillObserver.observe(el));

// ── Featured projects (home page) ────────────────────────────
const PROJECTS = [
    {
        id: 'taskflow',
        title: 'TaskFlow',
        desc: 'A smart task management app with AI-powered prioritization, team collaboration, and real-time sync across devices.',
        icon: 'TF',
        iconBg: 'linear-gradient(135deg,#7c5cff,#5a3fcf)',
        tags: ['React Native', 'Node.js', 'MongoDB'],
        category: 'mobile',
        year: '2024',
    },
    {
        id: 'shopwave',
        title: 'ShopWave',
        desc: 'Full-stack e-commerce platform with cart, payment integration via Stripe, admin dashboard, and product management.',
        icon: 'SW',
        iconBg: 'linear-gradient(135deg,#00d4ff,#0090b0)',
        tags: ['Next.js', 'Stripe', 'PostgreSQL'],
        category: 'web',
        year: '2024',
    },
    {
        id: 'fittrack',
        title: 'FitTrack',
        desc: 'Cross-platform fitness tracker with workout plans, calorie counter, wearable sync, and progress analytics.',
        icon: 'FT',
        iconBg: 'linear-gradient(135deg,#ff6b6b,#cc3333)',
        tags: ['Flutter', 'Firebase', 'HealthKit'],
        category: 'mobile',
        year: '2023',
    },
    {
        id: 'weathervue',
        title: 'WeatherVue',
        desc: 'Beautiful real-time weather dashboard with 7-day forecasts, interactive maps, and severe weather alerts.',
        icon: 'WV',
        iconBg: 'linear-gradient(135deg,#f59e0b,#d97706)',
        tags: ['Vue.js', 'OpenWeather API', 'Chart.js'],
        category: 'web',
        year: '2023',
    },
    {
        id: 'devblog',
        title: 'DevBlog CMS',
        desc: 'Headless CMS for developers — markdown editor, syntax highlighting, SEO optimization, and RSS feeds.',
        icon: 'DB',
        iconBg: 'linear-gradient(135deg,#22c55e,#16a34a)',
        tags: ['React', 'GraphQL', 'Prisma'],
        category: 'web',
        year: '2023',
    },
    {
        id: 'portfoliosite',
        title: 'This Portfolio',
        desc: 'My personal portfolio site — fully responsive, hand-crafted HTML/CSS/JS with smooth animations.',
        icon: 'PF',
        iconBg: 'linear-gradient(135deg,#ec4899,#9333ea)',
        tags: ['HTML', 'CSS', 'JavaScript'],
        category: 'design',
        year: '2025',
    },
];

function projectCard(p, featured = false) {
    return `
    <a href="projects/${p.id}.html" class="project-card reveal" aria-label="View ${p.title} project">
      <div class="project-card-icon" style="background:${p.iconBg}">${p.icon}</div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="project-card-footer">
        <span class="project-link">View project →</span>
        <span class="tag">${p.year}</span>
      </div>
    </a>`;
}

const grid = document.getElementById('projectsGrid');
if (grid) {
    // home: show first 3
    const shown = PROJECTS.slice(0, 3);
    grid.innerHTML = shown.map(p => projectCard(p, true)).join('');
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ── All-projects page grid + filter ─────────────────────────
const allGrid = document.getElementById('allProjectsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProjects(category) {
    if (!allGrid) return;
    const list = category === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === category);
    allGrid.innerHTML = list.map(p => `
    <div class="project-item reveal">
      <div class="project-thumb" style="background:${p.iconBg}"><span style="font-size:1.6rem;font-weight:900;color:#fff;letter-spacing:-1px;font-family:inherit">${p.icon}</span></div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-actions">
          <a class="btn sm" href="projects/${p.id}.html">View Details</a>
          <a class="btn sm ghost" href="projects/${p.id}.html">Live Demo</a>
        </div>
      </div>
    </div>`).join('');
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

if (allGrid) {
    renderProjects('all');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });
}

// ── Contact form ─────────────────────────────────────────────
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('[type="submit"]');
        const orig = btn.textContent;
        btn.textContent = 'Sending…';
        btn.disabled = true;

        await new Promise(r => setTimeout(r, 1500)); // simulate send

        formStatus.textContent = '✅ Message sent! I\'ll get back to you within 24 hours.';
        formStatus.className = 'form-status success';
        form.reset();
        btn.textContent = orig;
        btn.disabled = false;

        setTimeout(() => { formStatus.className = 'form-status'; formStatus.textContent = ''; }, 6000);
    });
}

// ── Typed text effect (hero) ─────────────────────────────────
const typed = document.getElementById('typed');
if (typed) {
    const words = ['Fullstack Developer', 'Mobile App Developer', 'UI/UX Designer', 'Problem Solver'];
    let wi = 0, ci = 0, deleting = false;
    (function tick() {
        const current = words[wi];
        typed.textContent = deleting ? current.slice(0, ci--) : current.slice(0, ci++);
        let delay = deleting ? 60 : 90;
        if (!deleting && ci === current.length + 1) { delay = 1800; deleting = true; }
        if (deleting && ci < 0) { deleting = false; ci = 0; wi = (wi + 1) % words.length; delay = 300; }
        setTimeout(tick, delay);
    })();
}
