// Smooth scrolling for navigation links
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

// Scrollytelling animations using IntersectionObserver
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to sections for animation
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Add slide-in animations to specific elements
const caseStudies = document.querySelectorAll('.case-study');
caseStudies.forEach((study, index) => {
    if (index % 2 === 0) {
        study.classList.add('slide-in-left');
    } else {
        study.classList.add('slide-in-right');
    }
    observer.observe(study);
});

// Interactive Fee Estimator
const projectSizeSelect = document.getElementById('project-size');
const serviceTypeSelect = document.getElementById('service-type');
const consultingLevelSelect = document.getElementById('consulting-level');
const estimateResult = document.getElementById('estimate-result');

function calculateEstimate() {
    const projectSize = projectSizeSelect.value;
    const serviceType = serviceTypeSelect.value;
    const consultingLevel = consultingLevelSelect.value;

    let basePrice = 0;

    // Base prices based on project size
    switch (projectSize) {
        case 'small':
            basePrice = 50000;
            break;
        case 'medium':
            basePrice = 150000;
            break;
        case 'large':
            basePrice = 500000;
            break;
    }

    // Multipliers based on service type
    switch (serviceType) {
        case 'design':
            basePrice *= 0.6;
            break;
        case 'construction':
            basePrice *= 0.8;
            break;
        case 'full':
            basePrice *= 1.0;
            break;
    }

    // Multipliers based on consulting level
    switch (consultingLevel) {
        case 'basic':
            basePrice *= 0.8;
            break;
        case 'premium':
            basePrice *= 1.0;
            break;
        case 'full':
            basePrice *= 1.2;
            break;
    }

    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(basePrice);

    estimateResult.innerHTML = `
        <h3>Estimated Fee: ${formattedPrice}</h3>
        <p>This is a rough estimate based on your selections. Actual costs may vary depending on specific project requirements, location, and other factors. Contact us for a detailed quote.</p>
    `;
}

// Add event listeners to estimator selects
projectSizeSelect.addEventListener('change', calculateEstimate);
serviceTypeSelect.addEventListener('change', calculateEstimate);
consultingLevelSelect.addEventListener('change', calculateEstimate);

// Initialize estimate on page load
calculateEstimate();

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
    } else {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    }
});

// Micro-interactions for buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.05)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});

// Form submission (placeholder)
const contactForm = document.querySelector('.contact-form form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Newsletter subscription (placeholder)
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    newsletterForm.reset();
});