// ============================================================
//  IANT — Upgraded Script v2
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initHeroLines();
    initCounters();
    initContactForm();
    initTechCards();
    initWebGL();
    console.log('🚀 IANT — Systems Online v2');
});

// ===================== LOADER =====================
function initLoader() {
    const messages = ['Initializing Systems', 'Loading Assets', 'Connecting Nodes', 'Almost Ready…'];
    let idx = 0;
    const textEl = document.getElementById('loaderText');
    const interval = setInterval(() => {
        idx = (idx + 1) % messages.length;
        if (textEl) textEl.textContent = messages[idx];
    }, 600);

    window.addEventListener('load', () => {
        clearInterval(interval);
        const loader = document.getElementById('loader');
        if (!loader) return;
        setTimeout(() => {
            loader.classList.add('done');
            setTimeout(() => loader.remove(), 800);
        }, 2000);
    });
}

// ===================== CURSOR =====================
function initCursor() {
    const dot  = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top  = my + 'px';
    });

    (function animRing() {
        rx += (mx - rx) * 0.1;
        ry += (my - ry) * 0.1;
        ring.style.left = rx + 'px';
        ring.style.top  = ry + 'px';
        requestAnimationFrame(animRing);
    })();

    document.querySelectorAll('a, button, .svc-card, .tech-card, input, select, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });
}

// ===================== NAVBAR =====================
function initNavbar() {
    const navbar   = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    document.querySelectorAll('[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const offset = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
            document.getElementById('mobileMenu')?.classList.remove('open');
            document.getElementById('hamburger')?.classList.remove('open');
        });
    });

    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
}

// ===================== MOBILE MENU =====================
function initMobileMenu() {
    const btn  = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;
    btn.addEventListener('click', () => {
        btn.classList.toggle('open');
        menu.classList.toggle('open');
    });
}

// ===================== HERO LINES =====================
function initHeroLines() {
    // Stagger reveal lines with delay
    const lines = document.querySelectorAll('.reveal-line');
    lines.forEach((line, i) => {
        setTimeout(() => {
            line.classList.add('visible');
        }, 400 + i * 150);
    });
}

// ===================== SCROLL REVEAL =====================
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item, .tech-card');
    const observer = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.index ? parseInt(entry.target.dataset.index) * 80 : 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    items.forEach(item => observer.observe(item));
}

// ===================== COUNTERS =====================
function initCounters() {
    const stats = document.querySelectorAll('.stat-val[data-target]');
    let triggered = false;

    const animateCount = (el) => {
        const target = parseInt(el.dataset.target);
        const dur = 2200;
        const step = target / (dur / 16);
        let current = 0;
        const tick = () => {
            current = Math.min(current + step, target);
            el.textContent = Math.floor(current).toLocaleString();
            if (current < target) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const runCounters = () => {
        if (triggered) return;
        const hero = document.querySelector('.hero-stats');
        if (!hero) return;
        if (hero.getBoundingClientRect().top < window.innerHeight * 0.9) {
            triggered = true;
            stats.forEach(el => animateCount(el));
        }
    };

    window.addEventListener('scroll', runCounters, { passive: true });
    runCounters();
}

// ===================== CONTACT FORM =====================
function initContactForm() {
    const form   = document.getElementById('contactForm');
    const msg    = document.getElementById('message');
    const charEl = document.getElementById('charCount');

    if (msg && charEl) {
        msg.addEventListener('input', () => {
            const len = msg.value.length;
            charEl.textContent = len;
            charEl.style.color = len > 450 ? '#F59E0B' : '';
        });
    }

    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const data = {
            name:    form.name?.value?.trim(),
            email:   form.email?.value?.trim(),
            subject: form.subject?.value?.trim(),
            message: form.message?.value?.trim(),
        };
        if (!data.name)   return notify('Please enter your name.', 'error');
        if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
            return notify('Please enter a valid email.', 'error');
        if (!data.subject) return notify('Please enter a subject.', 'error');
        if (!data.message || data.message.length < 10)
            return notify('Message must be at least 10 characters.', 'error');

        const btn = form.querySelector('.submit-btn');
        if (btn) { btn.disabled = true; btn.querySelector('span').textContent = 'Sending…'; }

        setTimeout(() => {
            notify('Thank you! We\'ll get back to you within 24 hours.', 'success');
            form.reset();
            if (charEl) charEl.textContent = '0';
            if (btn) { btn.disabled = false; btn.querySelector('span').textContent = 'Send Message'; }
        }, 1000);
    });
}

// ===================== TECH CARDS =====================
function initTechCards() {
    document.querySelectorAll('.tech-explore-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            notify(`Exploring ${btn.dataset.tech} courses…`, 'success');
        });
    });
}

// ===================== NOTIFICATION =====================
function notify(message, type = 'success') {
    const el  = document.getElementById('notification');
    const txt = document.getElementById('notif-msg');
    const cls = document.getElementById('notif-close');
    if (!el || !txt) return;

    txt.textContent = message;
    el.className = `notification ${type}`;

    let timer = setTimeout(() => el.classList.add('hidden'), 4500);
    cls?.addEventListener('click', () => {
        clearTimeout(timer);
        el.classList.add('hidden');
    }, { once: true });
}

// ===================== THREE.JS BACKGROUND =====================
function initWebGL() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    camera.position.z = 5;

    // Wireframe icosahedron — teal tinted
    const geo = new THREE.IcosahedronGeometry(2.4, 1);
    const mat = new THREE.MeshBasicMaterial({
        color: 0x00F5D4, wireframe: true,
        transparent: true, opacity: 0.04
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // Second icosahedron — indigo
    const geo2 = new THREE.OctahedronGeometry(1.8, 0);
    const mat2 = new THREE.MeshBasicMaterial({
        color: 0x6366F1, wireframe: true,
        transparent: true, opacity: 0.03
    });
    const mesh2 = new THREE.Mesh(geo2, mat2);
    scene.add(mesh2);

    // Particle cloud
    const N = 1500;
    const pos  = new Float32Array(N * 3);
    const cols = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi   = Math.acos(2 * Math.random() - 1);
        const r     = 2.5 + Math.random() * 7;
        pos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
        pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i*3+2] = r * Math.cos(phi);
        // Teal/indigo palette
        const teal = Math.random() > 0.5;
        cols[i*3]   = teal ? 0.0  : 0.38;
        cols[i*3+1] = teal ? 0.96 : 0.40;
        cols[i*3+2] = teal ? 0.83 : 0.95;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color',    new THREE.BufferAttribute(cols, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.018, vertexColors: true, transparent: true, opacity: 0.6 });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', e => {
        mouseX = (e.clientX / innerWidth  - 0.5) * 2;
        mouseY = (e.clientY / innerHeight - 0.5) * 2;
    });

    const clock = new THREE.Clock();
    const tick = () => {
        requestAnimationFrame(tick);
        const t = clock.getElapsedTime();
        mesh.rotation.x  = t * 0.035;
        mesh.rotation.y  = t * 0.06;
        mesh2.rotation.x = -t * 0.05;
        mesh2.rotation.z = t * 0.04;
        points.rotation.y = t * 0.025;
        camera.position.x += (mouseX * 0.35 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 0.25 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);
        renderer.render(scene, camera);
    };
    tick();

    window.addEventListener('resize', () => {
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(innerWidth, innerHeight);
    });
}

// ===================== KONAMI EASTER EGG =====================
let kCode = [];
const kPattern = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', e => {
    kCode.push(e.key);
    kCode = kCode.slice(-10);
    if (kCode.join(',') === kPattern.join(',')) {
        notify('🎮 ULTRA MODE ACTIVATED!', 'success');
        const s = document.createElement('style');
        s.textContent = '@keyframes hue-spin{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}';
        document.head.appendChild(s);
        document.body.style.animation = 'hue-spin 3s linear infinite';
        setTimeout(() => { document.body.style.animation = ''; s.remove(); }, 8000);
    }
});