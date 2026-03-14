// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initParticleSystem();
    initWebGL();
    initScrollAnimations();
    initNavigation();
    initCounters();
    initForms();
    initCursorGlow();
    init3DCardTilt();
    console.log('🚀 IANT - Advanced 3D Website Initialized');
});

// ===== PARTICLE SYSTEM =====
function initParticleSystem() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
    
    setInterval(() => {
        if (container.children.length < particleCount) {
            createParticle(container);
        }
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const startX = Math.random() * window.innerWidth;
    const duration = 5 + Math.random() * 10;
    const size = 1 + Math.random() * 2;
    const opacity = 0.3 + Math.random() * 0.5;
    
    particle.style.left = startX + 'px';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.opacity = opacity;
    particle.style.animationDuration = duration + 's';
    
    const colors = ['#00F5FF', '#FF006E', '#FFBE0B', '#8338EC'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

// ===== THREE.JS WEBGL BACKGROUND =====
function initWebGL() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    camera.position.z = 5;
    
    // Create glowing sphere
    const geometry = new THREE.IcosahedronGeometry(2, 1);
    const material = new THREE.MeshBasicMaterial({
        color: 0x00F5FF,
        wireframe: true,
        transparent: true,
        opacity: 0.1
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);
    
    // Create particle field
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.015,
        color: 0x00F5FF,
        transparent: true,
        opacity: 0.6
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Animation loop
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });
    
    function animate() {
        requestAnimationFrame(animate);
        
        sphere.rotation.x += 0.001;
        sphere.rotation.y += 0.002;
        
        particlesMesh.rotation.x += 0.0003;
        particlesMesh.rotation.y += 0.0005;
        
        camera.position.x = mouseX * 0.5;
        camera.position.y = mouseY * 0.5;
        camera.lookAt(scene.position);
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// ===== CURSOR GLOW =====
function initCursorGlow() {
    const cursorGlow = document.querySelector('.cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
    
    // Hide on links
    document.querySelectorAll('a, button').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorGlow.style.opacity = '0';
        });
        element.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '1';
        });
    });
}

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 90;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('.section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        // Navbar scroll effect
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe text blocks
    document.querySelectorAll('.text-block').forEach(block => {
        observer.observe(block);
    });
    
    // Parallax effect for sections
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax for home section
        const homeSection = document.querySelector('.home-section');
        if (homeSection) {
            homeSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                counters.forEach(counter => animateCounter(counter));
                hasAnimated = true;
            }
        });
    }, { threshold: 0.5 });
    
    if (counters.length > 0) {
        counterObserver.observe(counters[0].closest('.hero-stats'));
    }
}

// ===== 3D CARD TILT EFFECT =====
function init3DCardTilt() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// ===== FORM HANDLING =====
function initForms() {
    // Character counter for message field
    const messageField = document.getElementById('message');
    const charCurrent = document.getElementById('char-current');
    
    if (messageField && charCurrent) {
        messageField.addEventListener('input', function() {
            const length = this.value.length;
            charCurrent.textContent = length;
            
            // Visual feedback for character count
            if (length < 50) {
                charCurrent.style.color = 'var(--text-gray)';
            } else if (length >= 50 && length < 500) {
                charCurrent.style.color = 'var(--primary-cyan)';
            } else {
                charCurrent.style.color = 'var(--primary-purple)';
            }
        });
    }
    
    // Show/hide technology interest field based on inquiry type
    const inquiryType = document.getElementById('inquiry-type');
    const techInterestGroup = document.getElementById('tech-interest-group');
    
    if (inquiryType && techInterestGroup) {
        inquiryType.addEventListener('change', function() {
            if (this.value === 'project' || this.value === 'training') {
                techInterestGroup.style.display = 'block';
                setTimeout(() => {
                    techInterestGroup.style.opacity = '1';
                    techInterestGroup.style.transform = 'translateY(0)';
                }, 10);
            } else {
                techInterestGroup.style.opacity = '0';
                techInterestGroup.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    techInterestGroup.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // Unified contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            if (!data.name || !data.email || !data.inquiryType || !data.subject || !data.message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Message length validation (minimum 10 characters for meaningful message)
            if (data.message.length < 10) {
                showNotification('Please provide a more detailed message (at least 10 characters).', 'error');
                return;
            }
            
            console.log('Form Data:', data);
            
            // Show success message
            showNotification('Thank you for reaching out! We\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            this.reset();
            if (charCurrent) charCurrent.textContent = '0';
            if (techInterestGroup) {
                techInterestGroup.style.display = 'none';
                techInterestGroup.style.opacity = '0';
            }
            
            // In a real application, you would send this data to a server
            // Example:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // }).then(response => response.json())
            //   .then(result => {
            //       showNotification('Message sent successfully!', 'success');
            //   })
            //   .catch(error => {
            //       showNotification('Failed to send message. Please try again.', 'error');
            //   });
        });
    }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 40px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00F5FF, #8338EC)' : 'linear-gradient(135deg, #FF006E, #FFBE0B)'};
        color: white;
        padding: 20px 40px;
        border-radius: 50px;
        font-family: 'Rajdhani', sans-serif;
        font-weight: 600;
        font-size: 16px;
        z-index: 10000;
        box-shadow: 0 10px 40px ${type === 'success' ? 'rgba(0, 245, 255, 0.3)' : 'rgba(255, 0, 110, 0.3)'};
        animation: slideIn 0.5s ease, slideOut 0.5s ease 3s;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3500);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== TECH CARD INTERACTIONS =====
document.querySelectorAll('.tech-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const techCard = this.closest('.tech-card');
        const techName = techCard.getAttribute('data-tech');
        showNotification(`Exploring ${techName.toUpperCase()} courses...`, 'success');
    });
});

// ===== GLITCH EFFECT ON SCROLL =====
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add glitch effect to title when scrolling fast
    if (Math.abs(scrollTop - lastScrollTop) > 50) {
        document.querySelectorAll('.word').forEach(word => {
            word.style.animation = 'glitch 0.3s';
            setTimeout(() => {
                word.style.animation = 'glitch 3s infinite';
            }, 300);
        });
    }
    
    lastScrollTop = scrollTop;
}, false);

// ===== DYNAMIC GRID LINES =====
function createGridOverlay() {
    const gridOverlay = document.createElement('div');
    gridOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        opacity: 0.02;
        background-image: 
            linear-gradient(#00F5FF 1px, transparent 1px),
            linear-gradient(90deg, #00F5FF 1px, transparent 1px);
        background-size: 100px 100px;
    `;
    document.body.appendChild(gridOverlay);
}

createGridOverlay();

// ===== PERFORMANCE OPTIMIZATION =====
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            ticking = false;
        });
        ticking = true;
    }
});

// ===== EASTER EGG: KONAMI CODE =====
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    showNotification('🎮 ULTRA MODE ACTIVATED! 🎮', 'success');
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    const rainbowStyle = document.createElement('style');
    rainbowStyle.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(rainbowStyle);
    
    setTimeout(() => {
        document.body.style.animation = '';
        rainbowStyle.remove();
    }, 10000);
}

// ===== SMOOTH REVEAL FOR ELEMENTS =====
const revealElements = document.querySelectorAll('.service-card, .tech-card');
revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = `all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    revealObserver.observe(el);
});

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    const loadingScreen = document.createElement('div');
    loadingScreen.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #0A0E27;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    loadingScreen.innerHTML = `
        <div style="text-align: center;">
            <h1 style="font-family: 'Audiowide', cursive; font-size: 72px; background: linear-gradient(135deg, #00F5FF, #FF006E); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 30px;">IANT</h1>
            <div style="width: 200px; height: 4px; background: rgba(255, 255, 255, 0.1); border-radius: 2px; overflow: hidden; margin: 0 auto;">
                <div style="height: 100%; background: linear-gradient(90deg, #00F5FF, #FF006E); animation: loading 2s ease-in-out;"></div>
            </div>
        </div>
    `;
    
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        @keyframes loading {
            0% { width: 0%; }
            100% { width: 100%; }
        }
    `;
    document.head.appendChild(loadingStyle);
    
    document.body.appendChild(loadingScreen);
    
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 2000);
});

console.log('✨ Advanced features loaded: 3D Graphics, Particle System, Animations, Easter Eggs');