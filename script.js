// TaskFlow Landing Page JavaScript

// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Intersection Observer for scroll animations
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

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes to elements
    const animatedElements = [
        { selector: '.hero-content', animation: 'fade-in' },
        { selector: '.hero-visual', animation: 'slide-in-right' },
        { selector: '.section-title', animation: 'fade-in' },
        { selector: '.feature-card', animation: 'slide-in-left' },
        { selector: '.review-card', animation: 'scale-in' },
        { selector: '.pricing-card', animation: 'scale-in' }
    ];

    // Apply animation classes
    animatedElements.forEach(({ selector, animation }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add(animation);
            // Stagger animation for multiple elements
            if (elements.length > 1) {
                element.style.transitionDelay = `${index * 0.1}s`;
            }
            observer.observe(element);
        });
    });

    // Add scroll-triggered animations for sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Enhanced task card animations
    animateTaskCards();
    
    // Add click handlers for pricing buttons
    addPricingHandlers();
    
    // Add scroll progress indicator
    addScrollProgress();
    
    // Add parallax effect to hero section
    addParallaxEffect();
});

// Animate task cards with more dynamic effects
function animateTaskCards() {
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach((card, index) => {
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-10px) scale(1.02)';
            this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });
        
        // Add click animation
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Professional Modal System
class TaskFlowModals {
    constructor() {
        this.createModals();
        this.bindEvents();
    }

    createModals() {
        // Interactive Demo Modal
        const demoModal = document.createElement('div');
        demoModal.id = 'demo-modal';
        demoModal.className = 'taskflow-modal';
        demoModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>🚀 Try TaskFlow Live Demo</h3>
                    <button class="modal-close" data-modal="demo-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="demo-container">
                        <div class="demo-sidebar">
                            <h4>Your Tasks</h4>
                            <div class="demo-tasks">
                                <div class="demo-task completed">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Complete project proposal</span>
                                </div>
                                <div class="demo-task in-progress">
                                    <i class="fas fa-clock"></i>
                                    <span>Team meeting at 3 PM</span>
                                </div>
                                <div class="demo-task pending">
                                    <i class="fas fa-star"></i>
                                    <span>Review quarterly goals</span>
                                </div>
                            </div>
                            <button class="demo-add-task">+ Add New Task</button>
                        </div>
                        <div class="demo-main">
                            <div class="demo-stats">
                                <div class="stat-card">
                                    <h5>Productivity</h5>
                                    <div class="stat-value">87%</div>
                                </div>
                                <div class="stat-card">
                                    <h5>Tasks Completed</h5>
                                    <div class="stat-value">24/30</div>
                                </div>
                            </div>
                            <div class="demo-chart">
                                <h5>Weekly Progress</h5>
                                <div class="progress-bars">
                                    <div class="progress-bar" data-width="90%"></div>
                                    <div class="progress-bar" data-width="75%"></div>
                                    <div class="progress-bar" data-width="95%"></div>
                                    <div class="progress-bar" data-width="60%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="demo-actions">
                        <button class="btn btn-secondary modal-close" data-modal="demo-modal">Close Demo</button>
                        <button class="btn btn-primary" onclick="taskFlowModals.openSignupModal()">Start Free Trial</button>
                    </div>
                </div>
            </div>
        `;

        // Professional Signup Modal
        const signupModal = document.createElement('div');
        signupModal.id = 'signup-modal';
        signupModal.className = 'taskflow-modal';
        signupModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>🎯 Start Your Free Trial</h3>
                    <button class="modal-close" data-modal="signup-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="signup-benefits">
                        <div class="benefit-item">
                            <i class="fas fa-rocket"></i>
                            <span>14-day free trial</span>
                        </div>
                        <div class="benefit-item">
                            <i class="fas fa-credit-card"></i>
                            <span>No credit card required</span>
                        </div>
                        <div class="benefit-item">
                            <i class="fas fa-users"></i>
                            <span>Up to 5 team members</span>
                        </div>
                    </div>
                    <form id="signup-form" class="professional-form">
                        <div class="form-group">
                            <label for="signup-name">Full Name *</label>
                            <input type="text" id="signup-name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-email">Work Email</label>
                            <input type="email" id="signup-email" name="email" placeholder="Enter your email (optional)">
                        </div>
                        <div class="form-group">
                            <label for="signup-company">Company Name</label>
                            <input type="text" id="signup-company" name="company" placeholder="Enter your company name (optional)">
                        </div>
                        <div class="form-group">
                            <label for="signup-password">Create Password *</label>
                            <input type="password" id="signup-password" name="password" required minlength="8">
                        </div>
                        <div class="form-group checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" id="signup-terms" name="terms" required>
                                <span class="checkmark"></span>
                                I agree to the <a href="#" target="_blank">Terms of Service</a> and <a href="#" target="_blank">Privacy Policy</a>
                            </label>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close" data-modal="signup-modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Start Free Trial</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Contact Sales Modal
        const contactModal = document.createElement('div');
        contactModal.id = 'contact-modal';
        contactModal.className = 'taskflow-modal';
        contactModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>💼 Contact Our Sales Team</h3>
                    <button class="modal-close" data-modal="contact-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="contact-info">
                        <div class="contact-method">
                            <i class="fas fa-phone"></i>
                            <div>
                                <h5>Call Us</h5>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div class="contact-method">
                            <i class="fas fa-envelope"></i>
                            <div>
                                <h5>Email Us</h5>
                                <p>sales@taskflow.com</p>
                            </div>
                        </div>
                        <div class="contact-method">
                            <i class="fas fa-calendar"></i>
                            <div>
                                <h5>Schedule a Demo</h5>
                                <p>Book a personalized demo</p>
                            </div>
                        </div>
                    </div>
                    <form id="contact-form" class="professional-form">
                        <div class="form-group">
                            <label for="contact-name">Full Name *</label>
                            <input type="text" id="contact-name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="contact-email">Business Email</label>
                            <input type="email" id="contact-email" name="email" placeholder="Enter your email (optional)">
                        </div>
                        <div class="form-group">
                            <label for="contact-company">Company Name</label>
                            <input type="text" id="contact-company" name="company" placeholder="Enter your company name (optional)">
                        </div>
                        <div class="form-group">
                            <label for="contact-phone">Phone Number</label>
                            <input type="tel" id="contact-phone" name="phone">
                        </div>
                        <div class="form-group">
                            <label for="contact-team-size">Team Size</label>
                            <select id="contact-team-size" name="teamSize">
                                <option value="">Select team size</option>
                                <option value="1-10">1-10 employees</option>
                                <option value="11-50">11-50 employees</option>
                                <option value="51-200">51-200 employees</option>
                                <option value="200+">200+ employees</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="contact-message">Tell us about your needs</label>
                            <textarea id="contact-message" name="message" rows="4" placeholder="Describe your current workflow challenges and how TaskFlow can help..."></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary modal-close" data-modal="contact-modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        // Success Modal
        const successModal = document.createElement('div');
        successModal.id = 'success-modal';
        successModal.className = 'taskflow-modal';
        successModal.innerHTML = `
            <div class="modal-content success-content">
                <div class="modal-header">
                    <h3>🎉 Success!</h3>
                    <button class="modal-close" data-modal="success-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="success-animation">
                        <div class="success-icon">✓</div>
                        <div class="success-particles"></div>
                    </div>
                    <p id="success-message">Your request has been submitted successfully!</p>
                    <div class="success-actions">
                        <button type="button" class="btn btn-primary modal-close" data-modal="success-modal">Continue</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(demoModal);
        document.body.appendChild(signupModal);
        document.body.appendChild(contactModal);
        document.body.appendChild(successModal);
    }

    bindEvents() {
        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = e.target.getAttribute('data-modal');
                this.closeModal(modalId);
            });
        });

        // Close modal on backdrop click
        document.querySelectorAll('.taskflow-modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Form submissions
        document.getElementById('signup-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup(e.target);
        });

        document.getElementById('contact-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleContact(e.target);
        });

        // Demo interactions
        this.addDemoInteractions();
    }

    addDemoInteractions() {
        // Add task functionality
        const addTaskBtn = document.querySelector('.demo-add-task');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', () => {
                this.addDemoTask();
            });
        }

        // Animate progress bars
        this.animateProgressBars();
    }

    addDemoTask() {
        const tasksContainer = document.querySelector('.demo-tasks');
        const newTask = document.createElement('div');
        newTask.className = 'demo-task pending new-task';
        newTask.innerHTML = `
            <i class="fas fa-plus-circle"></i>
            <span>New task added!</span>
        `;
        
        tasksContainer.appendChild(newTask);
        
        // Animate the new task
        setTimeout(() => {
            newTask.style.transform = 'scale(1)';
            newTask.style.opacity = '1';
        }, 100);
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach((bar, index) => {
            setTimeout(() => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            }, index * 200);
        });
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Focus first input
            const firstInput = modal.querySelector('input');
            if (firstInput) firstInput.focus();
            
            // Add entrance animation
            modal.classList.add('modal-entering');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('modal-leaving');
            setTimeout(() => {
                modal.style.display = 'none';
                modal.classList.remove('modal-entering', 'modal-leaving');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }

    async handleSignup(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Check if required fields are filled
        const name = form.querySelector('#signup-name').value.trim();
        const password = form.querySelector('#signup-password').value.trim();
        const terms = form.querySelector('#signup-terms').checked;
        
        if (!name) {
            this.showError('Please enter your full name.');
            return;
        }
        
        if (!password || password.length < 8) {
            this.showError('Please enter a password with at least 8 characters.');
            return;
        }
        
        if (!terms) {
            this.showError('Please agree to the Terms of Service and Privacy Policy.');
            return;
        }
        
        // Email and company are optional, so we don't validate them
        
        try {
            submitBtn.textContent = 'Creating Account...';
            submitBtn.disabled = true;

            // Simulate API call
            await this.simulateAPICall();
            
            this.closeModal('signup-modal');
            this.showSuccess('Welcome to TaskFlow! Your free trial has started. Check your email for login details.');
            form.reset();
        } catch (error) {
            this.showError('Something went wrong. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    async handleContact(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Check if required fields are filled
        const name = form.querySelector('#contact-name').value.trim();
        
        if (!name) {
            this.showError('Please enter your full name.');
            return;
        }
        
        try {
            submitBtn.textContent = 'Sending Message...';
            submitBtn.disabled = true;

            // Simulate API call
            await this.simulateAPICall();
            
            this.closeModal('contact-modal');
            this.showSuccess('Thank you! Our sales team will contact you within 24 hours.');
            form.reset();
        } catch (error) {
            this.showError('Something went wrong. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    async simulateAPICall() {
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }

    showSuccess(message) {
        document.getElementById('success-message').textContent = message;
        this.openModal('success-modal');
        this.animateSuccess();
    }

    showError(message) {
        showNotification(message, 'error');
    }

    animateSuccess() {
        const particles = document.querySelector('.success-particles');
        if (particles) {
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: #4a7c59;
                    border-radius: 50%;
                    left: 50%;
                    top: 50%;
                    animation: particle-burst 1s ease-out forwards;
                    animation-delay: ${i * 0.05}s;
                `;
                particles.appendChild(particle);
            }
        }
    }

    openSignupModal() {
        this.closeModal('demo-modal');
        setTimeout(() => this.openModal('signup-modal'), 300);
    }
}

// Initialize modals
const taskFlowModals = new TaskFlowModals();

// Add pricing button handlers
function addPricingHandlers() {
    const pricingButtons = document.querySelectorAll('.pricing-button');
    
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Handle different button actions
            const buttonText = this.textContent.trim();
            if (buttonText.includes('Free') || buttonText.includes('Started')) {
                taskFlowModals.openModal('demo-modal');
            } else if (buttonText.includes('Trial')) {
                taskFlowModals.openModal('signup-modal');
            } else if (buttonText.includes('Sales')) {
                taskFlowModals.openModal('contact-modal');
            }
        });
    });
}

// Add ripple animation CSS
const rippleCSS = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

// Inject ripple CSS
const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);

// Add scroll progress indicator
function addScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #4a7c59, #ffd700);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Add parallax effect to hero section
function addParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${rate}px)`;
        }
        
        // Add parallax to hero background
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    `;
    
    // Set background color based on type
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add typing animation to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation for hero title
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// Add counter animation for pricing numbers
function animateCounters() {
    const counters = document.querySelectorAll('.amount');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Trigger counter animation when pricing section is visible
const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            pricingObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const pricingSection = document.querySelector('.pricing');
    if (pricingSection) {
        pricingObserver.observe(pricingSection);
    }
});

// Add mobile menu functionality (for future expansion)
function addMobileMenu() {
    const menuButton = document.createElement('button');
    menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    menuButton.style.cssText = `
        display: none;
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 8px;
        padding: 12px;
        font-size: 1.2rem;
        color: #333;
        cursor: pointer;
        z-index: 1000;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(menuButton);
    
    // Show/hide on mobile
    function checkMobile() {
        if (window.innerWidth <= 768) {
            menuButton.style.display = 'block';
        } else {
            menuButton.style.display = 'none';
        }
    }
    
    window.addEventListener('resize', checkMobile);
    checkMobile();
}

// Initialize mobile menu
document.addEventListener('DOMContentLoaded', addMobileMenu);

// Add smooth reveal animation for elements
function addRevealAnimation() {
    const revealElements = document.querySelectorAll('.feature-card, .review-card, .pricing-card');
    
    revealElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        revealObserver.observe(element);
    });
}

// Initialize reveal animations
document.addEventListener('DOMContentLoaded', addRevealAnimation);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const keyboardCSS = `
    .keyboard-navigation *:focus {
        outline: 2px solid #4a7c59 !important;
        outline-offset: 2px !important;
    }
`;

const keyboardStyle = document.createElement('style');
keyboardStyle.textContent = keyboardCSS;
document.head.appendChild(keyboardStyle);

// Performance optimization: Throttle scroll events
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
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations can be added here
}, 16));

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded class styles
    const loadedCSS = `
        body.loaded .hero-title {
            animation: fadeInUp 1s ease-out;
        }
        
        body.loaded .hero-subtitle {
            animation: fadeInUp 1s ease-out 0.2s both;
        }
        
        body.loaded .hero-description {
            animation: fadeInUp 1s ease-out 0.4s both;
        }
        
        body.loaded .cta-button {
            animation: fadeInUp 1s ease-out 0.6s both;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    
    const loadedStyle = document.createElement('style');
    loadedStyle.textContent = loadedCSS;
    document.head.appendChild(loadedStyle);
});

console.log('🚀 TaskFlow Landing Page Loaded Successfully!');
