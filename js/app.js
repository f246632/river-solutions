/**
 * RIVER SOLUTIONS - MAIN APPLICATION JAVASCRIPT
 * Modern ES6+ code with full functionality
 */

// ========================================
// STATIC PROJECTS DATA (for GitHub Pages)
// ========================================
const staticProjects = [
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "title": {
      "hr": "Pametna automatizacija poslovnog kompleksa",
      "en": "Smart Business Complex Automation",
      "it": "Automazione Intelligente del Complesso Aziendale"
    },
    "description": {
      "hr": "Implementacija naprednog sustava automatizacije za moderan poslovni kompleks s integracijom IoT senzora, pametnog upravljanja klimatizacijom, rasvjetom i pristupom.",
      "en": "Implementation of an advanced automation system for a modern business complex with IoT sensor integration, smart climate control, lighting, and access management.",
      "it": "Implementazione di un sistema di automazione avanzato per un moderno complesso aziendale con integrazione di sensori IoT, controllo intelligente del clima, illuminazione e gestione degli accessi."
    },
    "category": "automatizacija",
    "client": "Poslovna zona Zagreb",
    "location": "Zagreb, Hrvatska",
    "date": "2024-03-15"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "title": {
      "hr": "Integrirani sigurnosni sustav hotela",
      "en": "Integrated Hotel Security System",
      "it": "Sistema di Sicurezza Integrato per Hotel"
    },
    "description": {
      "hr": "Dizajn i implementacija sveobuhvatnog sigurnosnog sustava za luksuzni hotel s 200 soba. Sustav obuhvaća IP video nadzor s naprednom analitikom, kontrolu pristupa s biometrijskom identifikacijom i protupožarnu dojavu.",
      "en": "Design and implementation of a comprehensive security system for a luxury hotel with 200 rooms. The system includes IP video surveillance with advanced analytics, access control with biometric identification, and fire alarm systems.",
      "it": "Progettazione e implementazione di un sistema di sicurezza completo per un hotel di lusso con 200 camere. Il sistema include videosorveglianza IP con analisi avanzata, controllo degli accessi con identificazione biometrica e allarme antincendio."
    },
    "category": "zaštita",
    "client": "Grand Hotel Adriatic",
    "location": "Dubrovnik, Hrvatska",
    "date": "2024-05-22"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "title": {
      "hr": "Korporativna mrežna infrastruktura novog sjedišta",
      "en": "Corporate Network Infrastructure for New Headquarters",
      "it": "Infrastruttura di Rete Aziendale per la Nuova Sede"
    },
    "description": {
      "hr": "Projektiranje i izgradnja kompletne mrežne infrastrukture za novo korporativno sjedište na 8 katova. Implementirana je strukturirana kablažna mreža Cat6A s optičkim okosnicom, distribuirani PoE+ switchevi i Wi-Fi 6E pokrivanje.",
      "en": "Design and construction of complete network infrastructure for a new 8-floor corporate headquarters. Implemented structured Cat6A cabling with fiber optic backbone, distributed PoE+ switches, and Wi-Fi 6E coverage throughout the building.",
      "it": "Progettazione e costruzione di un'infrastruttura di rete completa per una nuova sede aziendale di 8 piani. Implementato cablaggio strutturato Cat6A con dorsale in fibra ottica, switch PoE+ distribuiti e copertura Wi-Fi 6E in tutto l'edificio."
    },
    "category": "mreže",
    "client": "Tech Solutions d.o.o.",
    "location": "Split, Hrvatska",
    "date": "2024-08-10"
  }
];

// ========================================
// STATE MANAGEMENT
// ========================================
let currentLanguage = 'hr';
let isMenuOpen = false;

// ========================================
// LANGUAGE SWITCHER
// ========================================
function switchLanguage(lang) {
    currentLanguage = lang;

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });

    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.dataset.translate;
        if (translations[lang] && translations[lang][key]) {
            // Handle different element types
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Reload projects to update their titles and descriptions
    if (document.getElementById('projectsGrid')) {
        loadProjects();
    }

    // Update document language attribute
    document.documentElement.lang = lang;

    // Save preference
    localStorage.setItem('preferredLanguage', lang);
}

// ========================================
// NAVIGATION
// ========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                isMenuOpen = false;
            }
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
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
}

// ========================================
// LANGUAGE BUTTON HANDLERS
// ========================================
function initLanguageSwitcher() {
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang) {
        switchLanguage(savedLang);
    }

    // Add click handlers to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchLanguage(btn.dataset.lang);
        });
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollAnimations() {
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

    // Observe all elements with animation class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// COUNTER ANIMATION FOR STATS
// ========================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.number);
                let count = 0;

                const updateCount = () => {
                    const increment = target / speed;
                    count += increment;

                    if (count < target) {
                        counter.textContent = Math.ceil(count);
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

// ========================================
// PROJECTS LOADER
// ========================================
async function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');

    try {
        // Use static projects data for GitHub Pages deployment
        const projects = staticProjects;

        // Clear loading state
        projectsGrid.innerHTML = '';

        if (projects.length === 0) {
            projectsGrid.innerHTML = `
                <div class="no-projects" style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
                    <i class="fas fa-folder-open" style="font-size: 4rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                    <p style="color: var(--text-medium); font-size: 1.125rem;">Uskoro ćemo dodati naše projekte</p>
                </div>
            `;
            return;
        }

        // Render projects
        projects.forEach(project => {
            const projectCard = createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });

        // Re-initialize scroll animations for new elements
        initScrollAnimations();

    } catch (error) {
        console.error('Error loading projects:', error);

        // Show error message
        projectsGrid.innerHTML = `
            <div class="error-message" style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
                <i class="fas fa-exclamation-circle" style="font-size: 4rem; color: var(--danger-color); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-medium); font-size: 1.125rem;">Trenutno ne možemo učitati projekte. Pokušajte ponovno kasnije.</p>
            </div>
        `;
    }
}

// ========================================
// CREATE PROJECT CARD
// ========================================
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card animate-on-scroll';

    const categoryMap = {
        'automatizacija': 'Automatizacija',
        'automation': 'Automation',
        'zaštita': 'Tehnička Zaštita',
        'security': 'Tehnička Zaštita',
        'mreže': 'IT Mreže',
        'network': 'IT Mreže',
        'it': 'IT Mreže'
    };

    const category = categoryMap[project.category] || project.category || 'General';

    // Get title and description in current language
    const title = typeof project.title === 'object' ?
        (project.title[currentLanguage] || project.title.hr || project.title) :
        project.title;

    const description = typeof project.description === 'object' ?
        (project.description[currentLanguage] || project.description.hr || project.description) :
        project.description;

    card.innerHTML = `
        <div class="project-image">
            ${project.image ?
                `<img src="${project.image}" alt="${title}">` :
                `<i class="fas fa-${getIconForCategory(project.category)}"></i>`
            }
        </div>
        <div class="project-content">
            <span class="project-category">${category}</span>
            <h3>${title || 'Untitled Project'}</h3>
            <p>${description || 'No description available'}</p>
            ${project.link ? `<a href="${project.link}" class="btn-link" target="_blank">
                ${translations[currentLanguage]?.learn_more || 'Learn more'}
                <i class="fas fa-arrow-right"></i>
            </a>` : ''}
        </div>
    `;

    return card;
}

// ========================================
// GET ICON FOR PROJECT CATEGORY
// ========================================
function getIconForCategory(category) {
    const iconMap = {
        'automatizacija': 'brain',
        'automation': 'brain',
        'security': 'shield-alt',
        'network': 'network-wired',
        'it': 'server'
    };

    return iconMap[category] || 'project-diagram';
}

// ========================================
// CONTACT FORM HANDLING
// ========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            showFormStatus('error', translations[currentLanguage].form_error);
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormStatus('error', 'Please enter a valid email address');
            return;
        }

        try {
            // Here you would normally send to your backend
            // For now, we'll simulate a successful submission
            console.log('Form submitted:', formData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Show success message
            showFormStatus('success', translations[currentLanguage].form_success);

            // Reset form
            form.reset();

        } catch (error) {
            console.error('Form submission error:', error);
            showFormStatus('error', translations[currentLanguage].form_error);
        }
    });
}

// ========================================
// SHOW FORM STATUS
// ========================================
function showFormStatus(type, message) {
    const formStatus = document.getElementById('formStatus');
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = message;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        formStatus.className = 'form-status';
    }, 5000);
}

// ========================================
// BACK TO TOP BUTTON
// ========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// NETWORK VISUALIZATION
// ========================================
class NetworkVisualization {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.connections = [];
        this.mouse = { x: 0, y: 0 };
        this.animationId = null;

        this.config = {
            nodeCount: 50,
            nodeRadius: 3,
            maxConnectionDistance: 150,
            nodeSpeed: 0.3,
            colors: {
                node: '#3b82f6',
                nodeGlow: 'rgba(59, 130, 246, 0.5)',
                connection: 'rgba(37, 99, 235, 0.3)',
                connectionActive: 'rgba(37, 99, 235, 0.6)',
                highlight: '#2563eb'
            }
        };

        this.init();
    }

    init() {
        this.resize();
        this.createNodes();
        this.setupEventListeners();
        this.animate();
    }

    resize() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.offsetWidth;
        this.canvas.height = container.offsetHeight;
    }

    createNodes() {
        this.nodes = [];
        for (let i = 0; i < this.config.nodeCount; i++) {
            this.nodes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * this.config.nodeSpeed,
                vy: (Math.random() - 0.5) * this.config.nodeSpeed,
                radius: this.config.nodeRadius + Math.random() * 2
            });
        }
    }

    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
        });

        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.mouse.x = -1000;
            this.mouse.y = -1000;
        });
    }

    updateNodes() {
        this.nodes.forEach(node => {
            // Update position
            node.x += node.vx;
            node.y += node.vy;

            // Bounce off edges
            if (node.x < 0 || node.x > this.canvas.width) {
                node.vx *= -1;
                node.x = Math.max(0, Math.min(this.canvas.width, node.x));
            }
            if (node.y < 0 || node.y > this.canvas.height) {
                node.vy *= -1;
                node.y = Math.max(0, Math.min(this.canvas.height, node.y));
            }

            // Mouse interaction - subtle attraction
            const dx = this.mouse.x - node.x;
            const dy = this.mouse.y - node.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                const force = (100 - distance) / 100 * 0.5;
                node.vx += (dx / distance) * force * 0.01;
                node.vy += (dy / distance) * force * 0.01;
            }

            // Limit velocity
            const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
            if (speed > this.config.nodeSpeed * 2) {
                node.vx = (node.vx / speed) * this.config.nodeSpeed * 2;
                node.vy = (node.vy / speed) * this.config.nodeSpeed * 2;
            }
        });
    }

    drawConnections() {
        this.nodes.forEach((nodeA, i) => {
            this.nodes.slice(i + 1).forEach(nodeB => {
                const dx = nodeB.x - nodeA.x;
                const dy = nodeB.y - nodeA.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.config.maxConnectionDistance) {
                    const opacity = 1 - (distance / this.config.maxConnectionDistance);

                    // Check if near mouse
                    const distToMouseA = Math.sqrt(
                        Math.pow(this.mouse.x - nodeA.x, 2) +
                        Math.pow(this.mouse.y - nodeA.y, 2)
                    );
                    const distToMouseB = Math.sqrt(
                        Math.pow(this.mouse.x - nodeB.x, 2) +
                        Math.pow(this.mouse.y - nodeB.y, 2)
                    );

                    const isNearMouse = distToMouseA < 80 || distToMouseB < 80;

                    this.ctx.beginPath();
                    this.ctx.moveTo(nodeA.x, nodeA.y);
                    this.ctx.lineTo(nodeB.x, nodeB.y);
                    this.ctx.strokeStyle = isNearMouse
                        ? `rgba(37, 99, 235, ${opacity * 0.8})`
                        : `rgba(37, 99, 235, ${opacity * 0.3})`;
                    this.ctx.lineWidth = isNearMouse ? 1.5 : 0.5;
                    this.ctx.stroke();
                }
            });
        });
    }

    drawNodes() {
        this.nodes.forEach(node => {
            const dx = this.mouse.x - node.x;
            const dy = this.mouse.y - node.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const isNearMouse = distance < 80;

            // Draw glow for nodes near mouse
            if (isNearMouse) {
                const gradient = this.ctx.createRadialGradient(
                    node.x, node.y, 0,
                    node.x, node.y, node.radius * 4
                );
                gradient.addColorStop(0, this.config.colors.nodeGlow);
                gradient.addColorStop(1, 'transparent');

                this.ctx.beginPath();
                this.ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2);
                this.ctx.fillStyle = gradient;
                this.ctx.fill();
            }

            // Draw node
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = isNearMouse
                ? this.config.colors.highlight
                : this.config.colors.node;
            this.ctx.fill();

            // Add subtle glow to all nodes
            if (!isNearMouse) {
                this.ctx.shadowBlur = 10;
                this.ctx.shadowColor = this.config.colors.nodeGlow;
                this.ctx.fill();
                this.ctx.shadowBlur = 0;
            }
        });
    }

    animate() {
        // Clear canvas with fade effect for trails
        this.ctx.fillStyle = 'rgba(10, 14, 26, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.updateNodes();
        this.drawConnections();
        this.drawNodes();

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// Initialize network visualization
let networkViz = null;

// ========================================
// INITIALIZE ALL FUNCTIONALITY
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌊 River Solutions - Website Loaded');

    // Initialize all features
    initLanguageSwitcher();
    initNavigation();
    initScrollAnimations();
    initCounters();
    initContactForm();
    initBackToTop();

    // Initialize network visualization
    networkViz = new NetworkVisualization('networkCanvas');

    // Load projects from API
    loadProjects();

    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Lazy load images when they come into viewport
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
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
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        switchLanguage,
        loadProjects,
        createProjectCard,
        debounce,
        throttle
    };
}
