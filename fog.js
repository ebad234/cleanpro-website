// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Hero animations
    gsap.from('.hero-badge', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });

    gsap.from('.hero-title', {
        duration: 1,
        y: 50,
        opacity: 0,
        delay: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.hero-description', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.4,
        ease: 'power3.out'
    });

    gsap.from('.hero-buttons', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.6,
        ease: 'power3.out'
    });

    gsap.from('.hero-stats', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.8,
        ease: 'power3.out'
    });

    // Service cards animation
    gsap.from('.service-card', {
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.services',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });

    // Feature cards animation
    gsap.from('.feature-card', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });

    // Animate numbers
    animateNumbers();
});

// Service card animation
function animateServiceCard(button) {
    // Create ripple effect
    const card = button.closest('.service-card');
    
    gsap.to(card, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
        onComplete: () => {
            openBookingModal();
        }
    });
}

// Number counting animation
function animateNumbers() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = target;
            }
        };
        
        ScrollTrigger.create({
            trigger: counter,
            start: 'top 80%',
            onEnter: updateCount,
            once: true
        });
    });
}

// Modal functions
function openBookingModal() {
    alert('Booking modal would open here! For demo, please contact us via WhatsApp.');
    openWhatsApp();
}

// WhatsApp integration
function openWhatsApp() {
    const phone = "918197335235";
    const message = "Hi CleanPro! I'm interested in your cleaning services. Please share more details.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});