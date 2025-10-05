// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('show');
    
    const icon = mobileMenuBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
});

mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('show');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 64;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');
const desktopNavLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            desktopNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Navbar Shadow on Scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Skill Progress Bar Animation on Scroll
const skillBars = document.querySelectorAll('.skill-progress');

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fillProgress 1.5s ease-out forwards';
        }
    });
}, observerOptions);

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// Animate Elements on Scroll
const animateOnScrollElements = document.querySelectorAll('.skill-category, .project-card, .stat-card');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

animateOnScrollElements.forEach(element => {
    element.classList.add('animate-on-scroll');
    scrollObserver.observe(element);
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner loading"></i> Sending...';
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    setTimeout(() => {
        formMessage.classList.remove('hidden');
        formMessage.className = 'form-success';
        formMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <strong>Success!</strong> Your message has been sent successfully. I'll get back to you soon!
        `;
        
        contactForm.reset();
        
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000);
    }, 1500);
});

// Dynamic Year in Footer
const yearSpan = document.querySelector('footer p');
if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.innerHTML = yearSpan.innerHTML.replace('2024', currentYear);
}

// Parallax Effect for Hero Section
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('#home');
    const scrollY = window.scrollY;
    
    if (heroSection && scrollY < window.innerHeight) {
        const parallaxSpeed = 0.5;
        heroSection.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
        heroSection.style.opacity = 1 - (scrollY / window.innerHeight) * 0.5;
    }
    
    lastScrollY = scrollY;
});

// Typing Effect for Hero Title (Optional Enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add smooth reveal animation for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(section);
});

// Prevent section animation on hero
const heroSection = document.querySelector('#home');
if (heroSection) {
    heroSection.style.opacity = '1';
    heroSection.style.transform = 'translateY(0)';
}

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Skill category hover animation
const skillCategories = document.querySelectorAll('.skill-category');

skillCategories.forEach(category => {
    category.addEventListener('mouseenter', function() {
        const progressBars = this.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            bar.style.animation = 'none';
            setTimeout(() => {
                bar.style.animation = 'fillProgress 1s ease-out forwards';
            }, 10);
        });
    });
});

// Add ripple effect to buttons
const buttons = document.querySelectorAll('a[class*="px-"], button');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            width: 20px;
            height: 20px;
            left: ${x}px;
            top: ${y}px;
            transform: translate(-50%, -50%) scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        if (this.style.position !== 'absolute' && this.style.position !== 'relative') {
            this.style.position = 'relative';
        }
        this.style.overflow = 'hidden';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(10);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Project Modal Functionality
const projectData = {
    ecommerce: {
        title: "E-Commerce Platform",
        icon: "fa-shopping-cart",
        iconBg: "from-java-orange to-java-red",
        description: "A comprehensive e-commerce solution built with Spring Boot that handles everything from product catalog management to order fulfillment. The platform supports multiple payment gateways, real-time inventory tracking, and provides a seamless shopping experience across all devices.",
        features: [
            "Secure payment gateway integration with Stripe and PayPal",
            "Real-time inventory management and stock alerts",
            "Advanced product search with filters and sorting",
            "Shopping cart with session persistence",
            "Order tracking and notification system",
            "Admin dashboard for product and order management",
            "Customer review and rating system",
            "Email notifications for order status updates"
        ],
        technologies: ["Spring Boot", "MySQL", "REST API", "Docker", "Redis", "Thymeleaf", "Spring Security"],
        highlights: "This project implements a microservices architecture with separate services for user management, product catalog, order processing, and payment handling. It uses Redis for caching frequently accessed data and RabbitMQ for asynchronous order processing. The system can handle 10,000+ concurrent users with sub-second response times.",
        github: "#",
        demo: "#"
    },
    healthcare: {
        title: "Healthcare Management System",
        icon: "fa-heartbeat",
        iconBg: "from-blue-500 to-cyan-500",
        description: "An enterprise-grade hospital management system that streamlines patient care, appointment scheduling, and medical record management. Built with Spring MVC and PostgreSQL, this system serves multiple departments and handles sensitive patient data with robust security measures.",
        features: [
            "Patient registration and profile management",
            "Appointment scheduling with doctor availability",
            "Electronic Medical Records (EMR) with HIPAA compliance",
            "Prescription management and drug interaction checks",
            "Lab test results tracking and reporting",
            "Billing and insurance claim processing",
            "Role-based access control for different staff levels",
            "Analytics dashboard for hospital administrators"
        ],
        technologies: ["Spring MVC", "PostgreSQL", "Thymeleaf", "Spring Security", "JasperReports", "Hibernate"],
        highlights: "The system implements comprehensive audit logging to track all access to patient records, ensuring HIPAA compliance. It uses Spring Security for fine-grained role-based access control and encrypts sensitive patient data at rest. The reporting module generates detailed analytics on hospital operations, patient outcomes, and resource utilization.",
        github: "#",
        demo: "#"
    },
    microservices: {
        title: "Microservices Architecture",
        icon: "fa-server",
        iconBg: "from-purple-500 to-pink-500",
        description: "A scalable microservices-based application demonstrating modern cloud-native architecture patterns. This project showcases service discovery, API gateway, distributed tracing, and resilience patterns like circuit breakers and bulkheads.",
        features: [
            "Service discovery with Netflix Eureka",
            "API Gateway with Spring Cloud Gateway",
            "Distributed configuration with Spring Cloud Config",
            "Circuit breaker pattern with Resilience4j",
            "Distributed tracing with Zipkin and Sleuth",
            "Centralized logging with ELK stack",
            "Event-driven communication with Apache Kafka",
            "Containerized deployment with Docker and Kubernetes"
        ],
        technologies: ["Spring Cloud", "Eureka", "Kafka", "MongoDB", "Docker", "Kubernetes", "Zipkin"],
        highlights: "This architecture demonstrates best practices for building resilient distributed systems. Each microservice is independently deployable and scalable. The system uses Kafka for asynchronous communication between services, ensuring loose coupling. Circuit breakers prevent cascading failures, and the distributed tracing helps identify performance bottlenecks across services.",
        github: "#",
        demo: "#"
    },
    financial: {
        title: "Financial Analytics Dashboard",
        icon: "fa-chart-line",
        iconBg: "from-green-500 to-emerald-500",
        description: "A real-time financial analytics platform that processes market data streams and provides interactive dashboards for traders and analysts. The system handles millions of data points per day and provides sub-second query responses through intelligent caching and indexing strategies.",
        features: [
            "Real-time stock price updates via WebSocket",
            "Interactive charts with technical indicators",
            "Portfolio tracking and performance analytics",
            "Custom alert system for price movements",
            "Historical data analysis and trend prediction",
            "Risk assessment and portfolio optimization",
            "Multi-currency support with live exchange rates",
            "Export reports in PDF and Excel formats"
        ],
        technologies: ["Spring Boot", "Redis", "WebSocket", "Chart.js", "PostgreSQL", "Apache Kafka"],
        highlights: "The platform uses WebSocket for real-time data streaming and Redis for caching hot data, achieving millisecond-level latency. Complex analytical queries are optimized using materialized views and time-series data structures. The system processes over 1 million market data updates per hour and serves 5,000+ active users simultaneously.",
        github: "#",
        demo: "#"
    },
    learning: {
        title: "Learning Management System",
        icon: "fa-graduation-cap",
        iconBg: "from-indigo-500 to-blue-500",
        description: "A comprehensive online education platform that enables instructors to create and manage courses, while students can access learning materials, complete assignments, and track their progress. The system supports video streaming, interactive quizzes, and peer collaboration.",
        features: [
            "Course creation and content management",
            "Video streaming with adaptive bitrate",
            "Interactive quizzes with instant feedback",
            "Assignment submission and grading system",
            "Discussion forums and peer collaboration",
            "Progress tracking and achievement badges",
            "Live virtual classrooms with video conferencing",
            "Certificate generation upon course completion"
        ],
        technologies: ["Spring Boot", "MySQL", "AWS S3", "JWT", "WebRTC", "FFmpeg", "Redis"],
        highlights: "The platform uses AWS S3 for scalable video storage and CloudFront for content delivery. Videos are transcoded into multiple resolutions to support adaptive streaming. JWT-based authentication ensures secure API access. The system implements a recommendation engine that suggests courses based on user interests and learning patterns.",
        github: "#",
        demo: "#"
    },
    chat: {
        title: "Real-Time Chat Application",
        icon: "fa-comments",
        iconBg: "from-red-500 to-orange-500",
        description: "A modern instant messaging platform with real-time communication capabilities. The application supports one-on-one messaging, group chats, file sharing, and maintains message history. Built with WebSocket technology for low-latency message delivery.",
        features: [
            "Real-time messaging with WebSocket",
            "Private and group chat rooms",
            "File and image sharing",
            "Typing indicators and read receipts",
            "Message history and search functionality",
            "Push notifications for offline users",
            "End-to-end encryption for private messages",
            "Emoji reactions and message formatting"
        ],
        technologies: ["Spring Boot", "WebSocket", "Redis", "React", "MongoDB", "Socket.IO"],
        highlights: "The application uses WebSocket with STOMP protocol for bidirectional communication. Redis Pub/Sub enables message broadcasting across multiple server instances, allowing horizontal scaling. Messages are stored in MongoDB for quick retrieval and full-text search capabilities. The system can handle 50,000+ concurrent connections with message delivery latency under 50ms.",
        github: "#",
        demo: "#"
    }
};

// Modal Elements
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalIcon = document.getElementById('modal-icon');
const modalDescription = document.getElementById('modal-description');
const modalFeatures = document.getElementById('modal-features');
const modalTechnologies = document.getElementById('modal-technologies');
const modalHighlights = document.getElementById('modal-highlights');
const modalGithub = document.getElementById('modal-github');
const modalDemo = document.getElementById('modal-demo');
const closeModalBtn = document.getElementById('close-modal');

// Open Modal
function openProjectModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;
    
    modalTitle.textContent = project.title;
    
    const iconDiv = modalIcon.querySelector('.inline-flex');
    iconDiv.className = `inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${project.iconBg} text-white text-5xl`;
    iconDiv.innerHTML = `<i class="fas ${project.icon}"></i>`;
    
    modalDescription.textContent = project.description;
    
    modalFeatures.innerHTML = project.features.map(feature => 
        `<li class="text-gray-700">${feature}</li>`
    ).join('');
    
    modalTechnologies.innerHTML = project.technologies.map(tech => 
        `<span class="px-4 py-2 bg-gradient-to-r from-java-orange/10 to-java-red/10 text-gray-800 text-sm font-semibold rounded-lg border border-java-orange/20">${tech}</span>`
    ).join('');
    
    modalHighlights.textContent = project.highlights;
    
    modalGithub.href = project.github;
    modalDemo.href = project.demo;
    
    modal.classList.remove('hidden');
    modal.classList.add('show');
    document.body.classList.add('modal-open');
}

// Close Modal
function closeProjectModal() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
    }, 300);
}

// Event Listeners for Project Buttons
document.querySelectorAll('.view-project-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        openProjectModal(projectId);
    });
});

// Close Modal Events
closeModalBtn.addEventListener('click', closeProjectModal);

modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeProjectModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeProjectModal();
    }
});

// Console greeting
console.log('%c👋 Welcome to my Portfolio!', 'color: #f89820; font-size: 24px; font-weight: bold;');
console.log('%c🚀 Built with passion using HTML, CSS, JavaScript & Tailwind CSS', 'color: #5382a1; font-size: 14px;');
console.log('%c💼 Looking for opportunities? Let\'s connect!', 'color: #e76f00; font-size: 14px;');

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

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

// Optimized scroll handler
const optimizedScroll = debounce(() => {
    updateActiveNav();
}, 10);

window.addEventListener('scroll', optimizedScroll);
