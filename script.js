// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

// Animate elements on scroll
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

// Observe all elements that need animation
document.addEventListener('DOMContentLoaded', () => {
    // Text and image panels
    const panels = document.querySelectorAll('.text-panel, .image-panel');
    panels.forEach(panel => animateOnScroll.observe(panel));

    // Feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            animateOnScroll.observe(card);
        }, index * 100);
    });

    // Process steps
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach((step, index) => {
        setTimeout(() => {
            animateOnScroll.observe(step);
        }, index * 150);
    });
});

// Horizontal scroll for gallery
let isScrolling = false;
let startX;
let scrollLeft;
const galleryTrack = document.querySelector('.gallery-track');

// Auto-scroll gallery on page scroll
window.addEventListener('scroll', () => {
    const gallerySection = document.querySelector('.gallery-section');
    if (gallerySection) {
        const rect = gallerySection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;

        if (isInView && galleryTrack) {
            const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const maxScroll = galleryTrack.scrollWidth - galleryTrack.parentElement.offsetWidth;
            const targetScroll = scrollProgress * maxScroll * 0.5;
            galleryTrack.style.transform = `translateX(-${targetScroll}px)`;
        }
    }
});

// Parallax effect for images with data-scroll-speed
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-scroll-speed]');

    parallaxElements.forEach(element => {
        const speed = element.dataset.scrollSpeed;
        const rect = element.getBoundingClientRect();
        const elementTop = rect.top + scrolled;
        const elementVisible = (scrolled + window.innerHeight - elementTop) * 0.01;

        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const yPos = -(elementVisible * speed * 10);
            element.style.transform = `translateY(${yPos}px)`;
        }
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background opacity on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});

// Apple-style scroll-triggered horizontal movement
const horizontalScrollSections = document.querySelectorAll('.scroll-section');
horizontalScrollSections.forEach(section => {
    const imagePanel = section.querySelector('.image-panel');
    const textPanel = section.querySelector('.text-panel');

    window.addEventListener('scroll', () => {
        const rect = section.getBoundingClientRect();
        const sectionHeight = rect.height;
        const sectionTop = rect.top;

        // Calculate progress through the section (0 to 1)
        const progress = Math.max(0, Math.min(1, -sectionTop / (sectionHeight - window.innerHeight)));

        if (rect.top < window.innerHeight && rect.bottom > 0) {
            // Horizontal movement based on scroll progress
            const moveDistance = progress * 100;

            if (imagePanel) {
                const isReverse = section.classList.contains('reverse');
                const direction = isReverse ? 1 : -1;
                imagePanel.style.transform = `translateX(${direction * (100 - moveDistance)}px)`;
            }

            if (textPanel) {
                textPanel.style.opacity = Math.min(1, progress * 2);
            }
        }
    });
});

// Add subtle rotation to feature cards on hover
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Animate hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease forwards';
    }
});