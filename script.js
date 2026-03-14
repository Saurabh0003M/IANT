// ============================================================
//  IANT — Professional Upgraded Script v3
//  New: Scroll Progress, Back-to-Top, FAQ, Enhanced Validation
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initNavbar();
    initMobileMenu();
    initScrollProgress();
    initBackToTop();
    initScrollReveal();
    initHeroLines();
    initCounters();
    initContactForm();
    initFAQ();
    initWebGL();
    console.log('🚀 IANT — Professional Systems Online v3');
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

    document.querySelectorAll('a, button, .svc-card, .tech-card, .portfolio-item, .team-card, .pricing-card, input, select, textarea').forEach(el => {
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
            const hamburger = document.getElementById('hamburger');
            if (hamburger) {
                hamburger.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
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
        const isOpen = btn.classList.toggle('open');
        menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen);
    });
}

// ===================== SCROLL PROGRESS =====================
function initScrollProgress() {
    const progress = document.querySelector('.scroll-progress');
    if (!progress) return;

    const updateProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progress.style.width = scrollPercent + '%';
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

// ===================== BACK TO TOP =====================
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const toggleVisibility = () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    toggleVisibility();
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
        entries.forEach((entry) => {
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
    const stats = document.querySelectorAll('.stat-val[data-target], .stat-num[data-target]');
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

// ===================== FAQ ACCORDION =====================
function initFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    
    questions.forEach(question => {
        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            
            // Close all other FAQs
            questions.forEach(q => {
                if (q !== question) {
                    q.setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current FAQ
            question.setAttribute('aria-expanded', !isExpanded);
        });
    });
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

    // Real-time validation
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            notify('Please fix the errors before submitting.', 'error');
            return;
        }

        const data = {
            name:    form.name?.value?.trim(),
            email:   form.email?.value?.trim(),
            subject: form.subject?.value?.trim(),
            message: form.message?.value?.trim(),
        };

        const btn = form.querySelector('.submit-btn');
        if (btn) { 
            btn.disabled = true; 
            btn.classList.add('loading');
        }

        // Simulate API call
        setTimeout(() => {
            notify('Thank you! We\'ll get back to you within 24 hours.', 'success');
            form.reset();
            if (charEl) charEl.textContent = '0';
            if (btn) { 
                btn.disabled = false; 
                btn.classList.remove('loading');
            }
            // Clear all error states
            inputs.forEach(input => {
                input.classList.remove('error');
                const errorEl = input.parentElement.querySelector('.field-error');
                if (errorEl) errorEl.classList.remove('show');
            });
        }, 1500);
    });
}

// ===================== FIELD VALIDATION =====================
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorEl = field.parentElement.querySelector('.field-error');
    
    let errorMsg = '';

    if (!value && field.hasAttribute('required')) {
        errorMsg = 'This field is required';
    } else if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMsg = 'Please enter a valid email address';
        }
    } else if (fieldName === 'message' && value && value.length < 10) {
        errorMsg = 'Message must be at least 10 characters';
    } else if (field.tagName === 'SELECT' && !value) {
        errorMsg = 'Please select an option';
    }

    if (errorMsg) {
        field.classList.add('error');
        if (errorEl) {
            errorEl.textContent = errorMsg;
            errorEl.classList.add('show');
        }
        return false;
    } else {
        field.classList.remove('error');
        if (errorEl) {
            errorEl.classList.remove('show');
        }
        return true;
    }
}

// ===================== NOTIFICATION =====================
function notify(message, type = 'success') {
    const el  = document.getElementById('notification');
    const txt = document.getElementById('notif-msg');
    const cls = document.getElementById('notif-close');
    if (!el || !txt) return;

    // Remove any existing classes
    el.className = 'notification';
    el.classList.add(type);
    txt.textContent = message;

    let timer = setTimeout(() => el.classList.add('hidden'), 4500);
    
    const closeHandler = () => {
        clearTimeout(timer);
        el.classList.add('hidden');
    };
    
    if (cls) {
        cls.removeEventListener('click', closeHandler);
        cls.addEventListener('click', closeHandler, { once: true });
    }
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

// ===================== PERFORMANCE OPTIMIZATIONS =====================
// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}