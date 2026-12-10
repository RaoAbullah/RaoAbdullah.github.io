// ── Theme Management ──────────────────────────────────────
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

const savedTheme = localStorage.getItem('ran-theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ran-theme', next);
});

// ── Fast Non-Blocking Loader ──────────────────────────────
window.addEventListener('load', () => {
    const pageLoader = document.getElementById('pageLoader');
    if (pageLoader) {
        setTimeout(() => pageLoader.classList.add('hide'), 280);
    }
});

// ── Mobile Hamburger Menu ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMobile?.classList.toggle('open');
});

navMobile?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('open');
        navMobile?.classList.remove('open');
    });
});

// ── Sticky Navbar Shadow ──────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }
}, { passive: true });

// ── Role Subtitle Rotator (Hero) ──────────────────────────
const roleEl = document.getElementById('roleRotator');
if (roleEl) {
    const roles = [
        'AI & Machine Learning Engineer',
        'Python, FastAPI & LangGraph Builder',
        'Geospatial Computer Vision Researcher',
        'Distributed Systems & Full-Stack Engineer'
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tickRole = () => {
        const currentRole = roles[roleIdx];
        if (!deleting) {
            charIdx++;
            roleEl.textContent = currentRole.slice(0, charIdx);
            if (charIdx === currentRole.length) {
                deleting = true;
                setTimeout(tickRole, 2200);
                return;
            }
            setTimeout(tickRole, 42);
        } else {
            charIdx--;
            roleEl.textContent = currentRole.slice(0, charIdx);
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                setTimeout(tickRole, 320);
                return;
            }
            setTimeout(tickRole, 24);
        }
    };
    setTimeout(tickRole, 2400);
}

// ── Reveal Animations on Scroll ───────────────────────────
const revealElements = document.querySelectorAll('.reveal-up, .reveal-right');
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));

window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
        setTimeout(() => el.classList.add('visible'), 40);
    });
});

// ── Smooth Anchor Scroll ──────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ── Active Nav Highlight on Scroll ────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    },
    { threshold: 0.25 }
);

sections.forEach(section => sectionObserver.observe(section));

// ── Hero Stat Counter Animation ───────────────────────────
document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (!target) return;

    let current = 0;
    const steps = 24;
    const stepVal = Math.max(1, Math.ceil(target / steps));
    const timer = setInterval(() => {
        current += stepVal;
        if (current >= target) {
            el.textContent = `${prefix}${target}${suffix}`;
            clearInterval(timer);
        } else {
            el.textContent = `${prefix}${current}${suffix}`;
        }
    }, 32);
});

// ── Reusable Filter Bar Controller (Certs & Projects) ─────
function setupFilterBar(barId, gridId, itemSelector) {
    const bar = document.getElementById(barId);
    const grid = document.getElementById(gridId);
    if (!bar || !grid) return;

    const buttons = bar.querySelectorAll('.filter-btn');
    const items = grid.querySelectorAll(itemSelector);

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter || 'all';
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            items.forEach(item => {
                const match = filter === 'all' || item.dataset.cat === filter;
                item.classList.toggle('hidden-item', !match);
            });
        });
    });
}

setupFilterBar('certFilterBar', 'certsGrid', '.cert-card');
setupFilterBar('projFilterBar', 'projectsGallery', '.project-card');

// ── Copy Email Button ─────────────────────────────────────
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email || 'abdullahnasirrao7@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            const original = copyBtn.textContent;
            copyBtn.textContent = 'Copied! ✓';
            setTimeout(() => { copyBtn.textContent = original; }, 1800);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    });
}
