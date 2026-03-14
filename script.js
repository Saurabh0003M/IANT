// Smooth Scrolling for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (window.pageYOffset > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Technologies Carousel
let currentIndex = 0;
const techItems = document.querySelectorAll('.tech-item');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function updateCarousel() {
    techItems.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentIndex) {
            item.classList.add('active');
        }
    });
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + techItems.length) % techItems.length;
    updateCarousel();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % techItems.length;
    updateCarousel();
});

// Auto-rotate carousel
setInterval(() => {
    currentIndex = (currentIndex + 1) % techItems.length;
    updateCarousel();
}, 5000);

// Character Counter for Enquiry Form
const descriptionTextarea = document.getElementById('description');
const charCount = document.querySelector('.char-count');

if (descriptionTextarea && charCount) {
    descriptionTextarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        charCount.textContent = `${currentLength} / 7000`;
        
        if (currentLength >= 3000 && currentLength <= 7000) {
            charCount.style.color = '#00A86B';
        } else if (currentLength > 7000) {
            charCount.style.color = '#FF2525';
        } else {
            charCount.style.color = '#666';
        }
    });
}

// Enquiry Form Submission
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
    enquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate description length
        const descLength = data.description.length;
        if (descLength < 3000 || descLength > 7000) {
            alert('Description must be between 3000 and 7000 characters.');
            return;
        }
        
        console.log('Enquiry Form Data:', data);
        alert('Thank you for your enquiry! We will get back to you soon.');
        this.reset();
        charCount.textContent = '0 / 7000';
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        console.log('Contact Form Data:', data);
        alert('Thank you for contacting us! We will respond shortly.');
        this.reset();
    });
}

// Animate sections on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Add entrance animation for about text
document.querySelectorAll('.about-text p').forEach((p, index) => {
    p.style.opacity = '0';
    p.style.transform = 'translateX(-30px)';
    p.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(p);
});

// Parallax effect for floating shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.2;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add smooth reveal for section titles
document.querySelectorAll('.section-title, .section-divider').forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.8s ease';
    observer.observe(element);
});

console.log('IANT Website Initialized Successfully!');
