// ── Synthesized Web Audio FX Engine (GitHub Pages Safe, 0 External Assets) ──
const AudioFX = (() => {
    let ctx = null;
    let enabled = localStorage.getItem('ran-sound') !== 'off';

    function getContext() {
        if (!ctx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) ctx = new Ctx();
        }
        if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        return ctx;
    }

    function play(type) {
        if (!enabled) return;
        const audio = getContext();
        if (!audio) return;

        const now = audio.currentTime;

        if (type === 'hover') {
            const osc = audio.createOscillator();
            const gain = audio.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(760, now + 0.04);
            gain.gain.setValueAtTime(0.018, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
            osc.connect(gain);
            gain.connect(audio.destination);
            osc.start(now);
            osc.stop(now + 0.05);
        } else if (type === 'click') {
            const osc = audio.createOscillator();
            const gain = audio.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(340, now);
            osc.frequency.exponentialRampToValueAtTime(160, now + 0.06);
            gain.gain.setValueAtTime(0.055, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
            osc.connect(gain);
            gain.connect(audio.destination);
            osc.start(now);
            osc.stop(now + 0.07);
        } else if (type === 'theme') {
            const osc = audio.createOscillator();
            const gain = audio.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(420, now);
            osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
            osc.connect(gain);
            gain.connect(audio.destination);
            osc.start(now);
            osc.stop(now + 0.11);
        } else if (type === 'chime') {
            [523.25, 659.25, 783.99].forEach((freq, idx) => {
                const osc = audio.createOscillator();
                const gain = audio.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.055);
                gain.gain.setValueAtTime(0.04, now + idx * 0.055);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.22);
                osc.connect(gain);
                gain.connect(audio.destination);
                osc.start(now + idx * 0.055);
                osc.stop(now + idx * 0.055 + 0.24);
            });
        }
    }

    function toggle() {
        enabled = !enabled;
        localStorage.setItem('ran-sound', enabled ? 'on' : 'off');
        if (enabled) play('chime');
        return enabled;
    }

    function isEnabled() {
        return enabled;
    }

    return { play, toggle, isEnabled };
})();

// ── Sound Toggle UI ───────────────────────────────────────
const soundToggle = document.getElementById('soundToggle');
function syncSoundBtn() {
    if (!soundToggle) return;
    const on = AudioFX.isEnabled();
    soundToggle.textContent = on ? '🔊 SFX' : '🔇 Muted';
    soundToggle.classList.toggle('muted', !on);
}
syncSoundBtn();

soundToggle?.addEventListener('click', () => {
    AudioFX.toggle();
    syncSoundBtn();
});

// Attach tactile hover/click SFX to interactive elements
document.querySelectorAll('.btn-primary, .btn-ghost, .filter-btn, .project-link, .contact-link').forEach(el => {
    el.addEventListener('click', () => AudioFX.play('click'));
});
document.querySelectorAll('.filter-btn, .project-link').forEach(el => {
    el.addEventListener('mouseenter', () => AudioFX.play('hover'));
});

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
    AudioFX.play('theme');
    window.dispatchEvent(new CustomEvent('themechange'));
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
    AudioFX.play('click');
    hamburger.classList.toggle('open');
    navMobile?.classList.toggle('open');
});

navMobile?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        AudioFX.play('click');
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

// ── Real-Time 3D Spatial Neural Constellation (<canvas>) ──
(function initHero3D() {
    const canvas = document.getElementById('hero3dCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const heroSection = canvas.closest('.hero');
    if (!ctx || !heroSection) return;

    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let pulseBoost = 0;

    function resize() {
        const rect = heroSection.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const nodeCount = window.innerWidth < 768 ? 36 : 64;
    const nodes = Array.from({ length: nodeCount }, () => ({
        x: (Math.random() - 0.5) * 560,
        y: (Math.random() - 0.5) * 340,
        z: (Math.random() - 0.5) * 420,
        r: 1.6 + Math.random() * 2.4
    }));

    let colors = { accent: '#C84B2F', accent2: '#2F5AC8', muted: '#7A766F' };
    function refreshColors() {
        const s = getComputedStyle(document.documentElement);
        colors = {
            accent: s.getPropertyValue('--accent').trim() || '#C84B2F',
            accent2: s.getPropertyValue('--accent-2').trim() || '#2F5AC8',
            muted: s.getPropertyValue('--text-muted').trim() || '#7A766F'
        };
    }

    let angleY = 0;
    let angleX = 0.16;

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);

        angleY += 0.0028 + pulseBoost * 0.025;
        pulseBoost *= 0.94;

        const targetX = 0.16 + mouseY * 0.25;
        angleX += (targetX - angleX) * 0.05;

        const totalY = angleY + mouseX * 0.35;
        const cosY = Math.cos(totalY);
        const sinY = Math.sin(totalY);
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);

        const fov = 440;
        const cx = width > 860 ? width * 0.66 : width * 0.5;
        const cy = height * 0.5;

        const projected = nodes.map(p => {
            const x1 = p.x * cosY - p.z * sinY;
            const z1 = p.z * cosY + p.x * sinY;
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = z1 * cosX + p.y * sinX;

            const scale = fov / (fov + z2 + 300);
            return {
                sx: cx + x1 * scale,
                sy: cy + y2 * scale,
                scale,
                r: p.r * scale
            };
        });

        const maxDist = width < 768 ? 95 : 128;
        ctx.lineWidth = 0.85;
        for (let i = 0; i < projected.length; i++) {
            for (let j = i + 1; j < projected.length; j++) {
                const dx = projected[i].sx - projected[j].sx;
                const dy = projected[i].sy - projected[j].sy;
                const dist = Math.hypot(dx, dy);
                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * (0.22 + pulseBoost * 0.25);
                    ctx.globalAlpha = Math.min(0.45, alpha);
                    ctx.strokeStyle = i % 4 === 0 ? colors.accent : colors.muted;
                    ctx.beginPath();
                    ctx.moveTo(projected[i].sx, projected[i].sy);
                    ctx.lineTo(projected[j].sx, projected[j].sy);
                    ctx.stroke();
                }
            }
        }

        projected.forEach((p, idx) => {
            ctx.globalAlpha = Math.max(0.2, Math.min(0.85, p.scale * 0.78));
            ctx.fillStyle = idx % 5 === 0 ? colors.accent : (idx % 3 === 0 ? colors.accent2 : colors.muted);
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, Math.max(1.2, p.r * (1 + pulseBoost * 0.5)), 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;
        requestAnimationFrame(drawFrame);
    }

    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }, { passive: true });

    document.getElementById('pulse3dBtn')?.addEventListener('click', () => {
        pulseBoost = 1;
        AudioFX.play('chime');
    });

    window.addEventListener('resize', resize);
    window.addEventListener('themechange', refreshColors);
    refreshColors();
    resize();
    drawFrame();
})();

// ── 3D Perspective Tilt + Specular Glare (Desktop Hover) ─
if (window.matchMedia('(hover: hover)').matches) {
    const tiltTargets = document.querySelectorAll('.honor-card, .flagship-card, .project-card, .skill-group, .stat-pill, .profile-frame');
    tiltTargets.forEach(card => {
        const isProfile = card.classList.contains('profile-frame');
        card.classList.add('tilt-card');
        let glare = null;
        if (!isProfile) {
            glare = document.createElement('div');
            glare.className = 'card-glare';
            card.appendChild(glare);
        }

        const maxTilt = isProfile ? 10 : 7;

        card.addEventListener('mouseenter', () => {
            AudioFX.play('hover');
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - y) * maxTilt;
            const ry = (x - 0.5) * maxTilt;

            card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
            if (glare) {
                glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.14), transparent 62%)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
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
            AudioFX.play('chime');
            const original = copyBtn.textContent;
            copyBtn.textContent = 'Copied! ✓';
            setTimeout(() => { copyBtn.textContent = original; }, 1800);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    });
}
