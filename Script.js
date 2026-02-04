// ============================
// NAVIGATION & MOBILE MENU
// ============================

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// ============================
// SCROLL ANIMATIONS
// ============================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.skill-card, .project-card, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================
// PROJECT MODALS
// ============================

const projectData = {
    project1: {
        title: 'Windows Automation Application',
        icon: '🤖',
        description: 'An advanced automation tool that interprets text and speech commands, parses user intent using a local LLM, and executes safe, controlled OS-level actions.',
        overview: 'This project represents the cutting edge of desktop automation, combining natural language processing with system-level control to create a powerful productivity tool.',
        techStack: ['Python', 'LangChain', 'PowerShell', 'Local LLM', 'NLP', 'Speech Recognition'],
        features: [
            'Natural language command interpretation',
            'Intent validation and safety checks',
            'PowerShell script execution',
            'Memory handling with LangChain',
            'Speech-to-text integration',
            'Safe OS-level operations',
            'Robust error handling'
        ],
        challenges: [
            'Implementing secure command execution without system vulnerabilities',
            'Parsing ambiguous natural language into precise system commands',
            'Managing context and memory across multiple command sessions',
            'Balancing automation power with user safety'
        ],
        status: 'In Progress'
    },
    project2: {
        title: 'Balanced Text Classification Dataset',
        icon: '📊',
        description: 'A carefully engineered multi-category dataset with advanced preprocessing pipelines for machine learning experiments.',
        overview: 'This dataset project demonstrates expertise in data engineering, featuring balanced categories across Business, Sports, Politics, Technology, and Entertainment.',
        techStack: ['Python', 'Pandas', 'NLTK', 'Scikit-learn', 'Jupyter Notebook'],
        features: [
            'Multi-category text classification (5 categories)',
            'Balanced dataset with equal representation',
            'Advanced text preprocessing pipeline',
            'Tokenization and lemmatization',
            'Stopword removal and cleaning',
            'Export to multiple formats',
            'Reproducible preprocessing workflow'
        ],
        challenges: [
            'Ensuring balanced representation across all categories',
            'Designing a robust preprocessing pipeline',
            'Handling various text formats and encodings',
            'Creating reproducible ML experiments'
        ],
        status: 'Completed'
    },
    project3: {
        title: 'Campus Event Management System (CEMS)',
        icon: '📅',
        description: 'A comprehensive full-stack platform for managing campus events, registrations, and analytics.',
        overview: 'CEMS streamlines the entire event lifecycle from creation to analytics, providing both organizers and participants with an intuitive interface.',
        techStack: ['Node.js', 'Express.js', 'React', 'MongoDB', 'JWT Auth', 'REST API'],
        features: [
            'Event creation and management dashboard',
            'Student registration system',
            'Real-time event updates',
            'Analytics and reporting',
            'Role-based access control',
            'Email notifications',
            'Responsive design for mobile and desktop'
        ],
        challenges: [
            'Implementing efficient database queries for event filtering',
            'Managing concurrent registrations without conflicts',
            'Creating an intuitive UI for both organizers and students',
            'Handling file uploads for event posters'
        ],
        status: 'Completed'
    },
    project4: {
        title: 'Student Query & Helpdesk System',
        icon: '💬',
        description: 'A role-based helpdesk platform connecting students and faculty with structured query tracking and analytics.',
        overview: 'This system revolutionizes student-faculty communication with organized query management, priority levels, and comprehensive analytics.',
        techStack: ['Express.js', 'React', 'MongoDB', 'JWT', 'bcrypt', 'Dashboard Analytics'],
        features: [
            'Role-based authentication (Students & Faculty)',
            'Query submission and tracking',
            'Priority and status management',
            'Faculty dashboard with analytics',
            'Query assignment system',
            'Response notifications',
            'Search and filter functionality'
        ],
        challenges: [
            'Designing an effective role-based permission system',
            'Creating meaningful analytics from query data',
            'Implementing real-time status updates',
            'Balancing security with usability'
        ],
        status: 'Completed'
    },
    project5: {
        title: 'E-Commerce Platform',
        icon: '🛒',
        description: 'A scalable e-commerce solution with advanced cart logic, GST calculation, and recommendation engine integration.',
        overview: 'Built with modularity and scalability in mind, this platform demonstrates enterprise-level architecture and best practices.',
        techStack: ['Node.js', 'React', 'MongoDB', 'Stripe API', 'Recommendation Engine', 'REST API'],
        features: [
            'Product catalog with search and filters',
            'Shopping cart with real-time updates',
            'GST and tax calculation',
            'Payment gateway integration',
            'Product recommendation system',
            'Order tracking and history',
            'Admin dashboard for inventory'
        ],
        challenges: [
            'Implementing accurate GST calculations for different product categories',
            'Designing a modular cart system for scalability',
            'Integrating recommendation algorithms',
            'Ensuring secure payment processing'
        ],
        status: 'Completed'
    },
    project6: {
        title: 'Analytics & Domain Dashboards',
        icon: '📈',
        description: 'Interactive, data-driven dashboards designed for agriculture and other domain-specific applications.',
        overview: 'These dashboards transform raw data into actionable insights through beautiful visualizations and intuitive interfaces.',
        techStack: ['HTML/CSS', 'JavaScript', 'Chart.js', 'D3.js', 'Bootstrap', 'Data Visualization'],
        features: [
            'Real-time data visualization',
            'Interactive charts and graphs',
            'Domain-specific metrics',
            'Responsive dashboard layouts',
            'Data export functionality',
            'Custom theming',
            'Mobile-optimized views'
        ],
        challenges: [
            'Creating performant visualizations for large datasets',
            'Designing domain-specific metrics that matter',
            'Making complex data accessible to non-technical users',
            'Ensuring cross-browser compatibility'
        ],
        status: 'Completed'
    }
};

function openModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const project = projectData[projectId];

    if (!project) return;

    const modalHTML = `
        <div class="project-modal-header">
            <div class="modal-icon">${project.icon}</div>
            <h2>${project.title}</h2>
            <p class="project-status">Status: <span class="gradient-text">${project.status}</span></p>
        </div>
        
        <div class="modal-section">
            <h3>📋 Overview</h3>
            <p>${project.overview}</p>
        </div>

        <div class="modal-section">
            <h3>🛠️ Tech Stack</h3>
            <div class="tech-stack-grid">
                ${project.techStack.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
            </div>
        </div>

        <div class="modal-section">
            <h3>✨ Key Features</h3>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>🎯 Challenges Overcome</h3>
            <ul>
                ${project.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
            </ul>
        </div>
    `;

    modalBody.innerHTML = modalHTML;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('projectModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeConsole();
    }
});

// Add styles for modal content
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .project-modal-header {
        text-align: center;
        margin-bottom: 2rem;
    }
    .modal-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
    }
    .project-status {
        color: var(--text-secondary);
        margin-top: 0.5rem;
    }
    .modal-section {
        margin-bottom: 2rem;
    }
    .tech-stack-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 0.8rem;
        margin-top: 1rem;
    }
    .tech-badge {
        padding: 0.5rem 1rem;
        background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2));
        border: 1px solid rgba(139, 92, 246, 0.3);
        border-radius: 20px;
        color: var(--text-primary);
        font-size: 0.9rem;
    }
`;
document.head.appendChild(modalStyles);

// ============================
// CONTACT FORM
// ============================

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            // Send to backend API
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                formStatus.className = 'form-status success';
                formStatus.textContent = '✅ ' + data.message;
                contactForm.reset();
            } else {
                formStatus.className = 'form-status error';
                formStatus.textContent = '❌ ' + data.message;
            }
        } catch (error) {
            // Fallback: Show success message even if backend is not running
            formStatus.className = 'form-status success';
            formStatus.textContent = '✅ Thank you for your message! I will get back to you soon. (Note: Backend server may be offline)';
            contactForm.reset();
            console.log('Form data:', formData);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }

        // Hide status message after 5 seconds
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    });
}

// ============================
// EASTER EGG: KONAMI CODE
// ============================

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    
    if (key === konamiCode[konamiIndex].toLowerCase()) {
        konamiIndex++;
        
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    // Show secret console
    const console = document.getElementById('secretConsole');
    console.classList.add('active');
    
    // Activate Matrix effect
    enableMatrix();
    
    // Play success sound (visual feedback)
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'rainbow-flash 0.5s ease';
    }, 10);
}

// Rainbow flash animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow-flash {
        0%, 100% { filter: hue-rotate(0deg); }
        25% { filter: hue-rotate(90deg); }
        50% { filter: hue-rotate(180deg); }
        75% { filter: hue-rotate(270deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ============================
// EASTER EGG: MATRIX RAIN
// ============================

const matrix = document.getElementById('matrix');
const ctx = matrix?.getContext('2d');
let matrixActive = false;
let matrixInterval;

function enableMatrix() {
    if (!matrix || !ctx) return;
    
    matrixActive = !matrixActive;
    
    if (matrixActive) {
        matrix.classList.add('active');
        matrix.width = window.innerWidth;
        matrix.height = window.innerHeight;
        
        const characters = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ01';
        const fontSize = 14;
        const columns = matrix.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);
        
        function draw() {
            ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
            ctx.fillRect(0, 0, matrix.width, matrix.height);
            
            ctx.fillStyle = '#8b5cf6';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = characters[Math.floor(Math.random() * characters.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > matrix.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        
        matrixInterval = setInterval(draw, 33);
    } else {
        matrix.classList.remove('active');
        clearInterval(matrixInterval);
    }
}

// Resize matrix canvas on window resize
window.addEventListener('resize', () => {
    if (matrixActive && matrix) {
        matrix.width = window.innerWidth;
        matrix.height = window.innerHeight;
    }
});

// ============================
// SECRET CONSOLE FUNCTIONS
// ============================

function closeConsole() {
    const console = document.getElementById('secretConsole');
    console.classList.remove('active');
}

// Add to window for browser console access
window.showSkills = function() {
    console.log('%c🎯 SKILL LEVELS', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
    console.log('%cFull-Stack Development: ████████████ 95%', 'color: #3b82f6');
    console.log('%cUI/UX Design: ██████████ 90%', 'color: #8b5cf6');
    console.log('%cCloud & DevOps: ████████ 75%', 'color: #ec4899');
    console.log('%cAI/ML: ███████ 70%', 'color: #3b82f6');
    console.log('%cDatabase: █████████ 85%', 'color: #8b5cf6');
};

window.enableMatrix = enableMatrix;

window.showStats = function() {
    console.log('%c📊 PORTFOLIO STATISTICS', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
    console.log('%c• Total Projects: 6+', 'color: #3b82f6');
    console.log('%c• Lines of Code: 50,000+', 'color: #8b5cf6');
    console.log('%c• Technologies Mastered: 20+', 'color: #ec4899');
    console.log('%c• Coffee Consumed: ∞', 'color: #3b82f6');
    console.log('%c• Bugs Fixed: Too many to count 🐛', 'color: #8b5cf6');
};

// ============================
// SMOOTH SCROLLING
// ============================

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

// ============================
// NAVBAR BACKGROUND ON SCROLL
// ============================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ============================
// LOADING ANIMATION
// ============================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================
// CONSOLE EASTER EGG MESSAGE
// ============================

console.log('%c👋 Hey there, fellow developer!', 'color: #8b5cf6; font-size: 24px; font-weight: bold;');
console.log('%cLooks like you found the console! 🎉', 'color: #3b82f6; font-size: 16px;');
console.log('%c\nTry these commands:', 'color: #ec4899; font-size: 14px;');
console.log('%c  showSkills()   - View skill levels', 'color: #a0a0b0');
console.log('%c  enableMatrix() - Toggle Matrix rain', 'color: #a0a0b0');
console.log('%c  showStats()    - Portfolio stats', 'color: #a0a0b0');
console.log('%c\nOr try the Konami Code: ↑↑↓↓←→←→BA', 'color: #8b5cf6; font-size: 14px;');

console.log('%c\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #3b82f6');
console.log('%cBuilt with ❤️ by P. Srikar', 'color: #8b5cf6; font-size: 14px;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n', 'color: #3b82f6');