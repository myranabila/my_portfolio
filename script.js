// script.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded successfully! ✨');
    
    // Initialize all features
    initNavigation();
    initAnimations();
    initSkillsAnimation();
    initContactForm();
    initMobileMenu();
    
    // Check current page to trigger specific animations
    const path = window.location.pathname;
    const page = path.split("/").pop();
    
    if (page === 'about.html') {
        triggerSectionAnimations('about');
    } else if (page === 'academics.html') {
        triggerSectionAnimations('academics');
    } else if (page === 'projects.html') {
        triggerSectionAnimations('projects');
    } else if (page === 'index.html' || page === '') {
        initTypingAnimation();
    }
});

// ===== SECTION NAVIGATION =====
function initNavigation() {
    const navDots = document.querySelectorAll('.nav-dot');
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split("/").pop() || 'index.html';

    navDots.forEach(dot => {
        dot.classList.remove('active');
        const href = dot.getAttribute('href');
        if (href === currentPage) {
            dot.classList.add('active');
        }
    });
}

// ===== ANIMATIONS =====
function triggerSectionAnimations(sectionId) {
    switch(sectionId) {
        case 'about':
            setTimeout(animateSkillBars, 300);
            break;
        case 'academics':
             setTimeout(animateTimeline, 300);
            break;
        case 'projects':
             setTimeout(animateProjectCards, 300);
            break;
    }
}

function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Handle the new .reveal class for your Academic Journey
                if (entry.target.classList.contains('reveal')) {
                    entry.target.classList.add('active');
                }

                // Timeline items (Legacy support)
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.classList.add('visible');
                }
                
                // Project cards
                if (entry.target.classList.contains('project-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                // Activity cards
                if (entry.target.classList.contains('activity-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                
                // Quality cards
                if (entry.target.classList.contains('quality-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, observerOptions);
    
    // Observe all animated elements including the new .reveal class
    document.querySelectorAll('.reveal, .timeline-item, .project-card, .activity-card, .quality-card').forEach(el => {
        // Only set manual styles if it's NOT a .reveal element (reveal styles are in CSS)
        if (!el.classList.contains('reveal')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        }
        observer.observe(el);
    });
    
    // Animate skill bars
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }
}

function animateSkillBars() {
    const skillLevels = document.querySelectorAll('.skill-level');
    skillLevels.forEach(level => {
        const targetWidth = level.style.width; 
        level.style.width = '0';
        level.style.transition = 'width 1.5s ease-out';
        level.offsetHeight;
        setTimeout(() => {
            level.style.width = targetWidth;
        }, 100);
    });
}

function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
            // Also add active if using the reveal class
            item.classList.add('active'); 
        }, index * 300);
    });
}

function animateProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function initSkillsAnimation() {
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const percent = this.querySelector('.skill-percent');
            if (percent) {
                percent.style.transform = 'scale(1.2)';
                percent.style.color = 'var(--pink-secondary)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const percent = this.querySelector('.skill-percent');
            if (percent) {
                percent.style.transform = 'scale(1)';
                percent.style.color = 'var(--sage-dark)';
            }
        });
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            alert(`Thank you ${name}! ✨\nYour message has been received.\nI'll contact you at ${email} soon.`);
            contactForm.reset();
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            submitBtn.style.background = 'var(--gradient-sage)';
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
            }, 3000);
        });
    }
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const floatingNav = document.querySelector('.floating-nav');
    if (mobileBtn && floatingNav) {
        mobileBtn.addEventListener('click', function() {
            floatingNav.classList.toggle('mobile-visible');
            this.classList.toggle('active');
            if (floatingNav.classList.contains('mobile-visible')) {
                this.innerHTML = '<i class="fas fa-times"></i>';
                document.body.style.overflow = 'hidden';
            } else {
                this.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            }
        });
        document.addEventListener('click', function(e) {
            if (!floatingNav.contains(e.target) && !mobileBtn.contains(e.target)) {
                closeMobileMenu();
            }
        });
        floatingNav.querySelectorAll('.nav-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                 closeMobileMenu();
            });
        });
    }
}

function closeMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const floatingNav = document.querySelector('.floating-nav');
    if (floatingNav && floatingNav.classList.contains('mobile-visible')) {
        floatingNav.classList.remove('mobile-visible');
        mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileBtn.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== ADDITIONAL EFFECTS =====
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn')) {
        const btn = e.target.closest('.btn');
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        btn.appendChild(ripple);
        setTimeout(() => { ripple.remove(); }, 600);
    }
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
    }
    @keyframes ripple-animation {
        to { transform: scale(4); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

document.querySelectorAll('.btn, .social-icon, .nav-dot').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = (this.style.transform || '') + ' scale(1.05)';
    });
    element.addEventListener('mouseleave', function() {
        this.style.transform = (this.style.transform || '').replace(' scale(1.05)', '');
    });
});

function initTypingAnimation() {
    const typewriter = document.querySelector('.typewriter-container');
    if (typewriter) {
        typewriter.style.animation = 'none';
        typewriter.offsetHeight; 
        typewriter.style.animation = 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite';
    }
}

const sliderStates = {};

function moveSlide(sliderId, direction) {
    const container = document.getElementById(sliderId);
    const slider = container.querySelector('.slider');
    const totalSlides = slider.querySelectorAll('.slide').length;
    
    // Initialize state if it doesn't exist
    if (sliderStates[sliderId] === undefined) {
        sliderStates[sliderId] = 0;
    }
    
    // Update index
    sliderStates[sliderId] = (sliderStates[sliderId] + direction + totalSlides) % totalSlides;
    
    // Apply transform
    const percentage = -(sliderStates[sliderId] * 100);
    slider.style.transform = `translateX(${percentage}%)`;
}

// ===== ENHANCED HOME PAGE ANIMATIONS =====
function initHomePageAnimations() {
    // Add staggered animation to social icons
    const socialIcons = document.querySelectorAll('.social-icons-large .social-icon');
    socialIcons.forEach((icon, index) => {
        icon.style.animationDelay = `${0.2 + (index * 0.1)}s`;
        icon.classList.add('animate__animated', 'animate__fadeIn');
    });

    // Add hover effect to profile image
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            this.style.animation = 'floatProfile 3s ease-in-out infinite';
            this.style.transform = 'scale(1.05)';
        });
        
        profileImage.addEventListener('mouseleave', function() {
            this.style.animation = 'floatProfile 6s ease-in-out infinite';
            this.style.transform = 'scale(1)';
        });
    }

    // Add typing effect to tagline
    const tagline = document.querySelector('.tagline');
    if (tagline) {
        const originalText = tagline.textContent;
        tagline.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                tagline.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        setTimeout(typeWriter, 1500);
    }

    // Add scroll indicator animation
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.pointerEvents = 'none';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.pointerEvents = 'auto';
            }
        });
    }

    // Add interactive background shapes
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach(shape => {
        shape.addEventListener('mouseenter', function() {
            this.style.opacity = '0.25';
            this.style.transform = 'scale(1.2)';
        });
        
        shape.addEventListener('mouseleave', function() {
            this.style.opacity = '0.1';
            this.style.transform = 'scale(1)';
        });
    });
}

// ===== ENHANCED PAGE TRANSITIONS =====
function initPageTransitions() {
    // Add fade transition between pages
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });

    // Add transition to all links
    document.querySelectorAll('a').forEach(link => {
        if (link.href && !link.href.includes('#')) {
            link.addEventListener('click', (e) => {
                if (link.target !== '_blank' && !link.href.includes('mailto:')) {
                    e.preventDefault();
                    document.body.style.opacity = '0';
                    setTimeout(() => {
                        window.location.href = link.href;
                    }, 500);
                }
            });
        }
    });
}

// ===== ENHANCED SCROLL ANIMATIONS =====
function initEnhancedScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add bounce animation to cards
                if (entry.target.classList.contains('glass-card')) {
                    entry.target.style.animation = 'bounceIn 0.6s ease forwards';
                }
                
                // Add fade in to all reveal elements
                if (entry.target.classList.contains('reveal')) {
                    entry.target.classList.add('active');
                }
                
                // Add specific animations based on element type
                if (entry.target.classList.contains('project-card')) {
                    entry.target.style.animation = 'slideUpFade 0.8s ease forwards';
                }
                
                if (entry.target.classList.contains('quality-card')) {
                    entry.target.style.animation = 'flipIn 1s ease forwards';
                }
            }
        });
    }, observerOptions);
    
    // Observe all elements that should animate on scroll
    document.querySelectorAll('.reveal, .glass-card, .project-card, .quality-card, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== UPDATE THE DOMContentLoaded FUNCTION =====
// Replace the existing DOMContentLoaded function with this enhanced version:
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded successfully! ✨');
    
    // Initialize all features
    initNavigation();
    initAnimations();
    initSkillsAnimation();
    initContactForm();
    initMobileMenu();
    initHomePageAnimations();
    initEnhancedScrollAnimations();
    initSmoothScrolling();
    
    // Check current page to trigger specific animations
    const path = window.location.pathname;
    const page = path.split("/").pop();
    
    if (page === 'about.html') {
        triggerSectionAnimations('about');
    } else if (page === 'academics.html') {
        triggerSectionAnimations('academics');
    } else if (page === 'projects.html') {
        triggerSectionAnimations('projects');
    } else if (page === 'index.html' || page === '') {
        initTypingAnimation();
        initPageTransitions();
    }
});

// Animate skill bars on scroll
function animateSkillBars() {
    const skillLevels = document.querySelectorAll('.skill-level');
    
    skillLevels.forEach(level => {
        const levelValue = level.getAttribute('data-level');
        const percentage = (levelValue / 10) * 100;
        level.style.width = `${percentage}%`;
    });
}

// Initialize skill bars when page loads
document.addEventListener('DOMContentLoaded', function() {
    animateSkillBars();
    
    // Add click effect to floating icons
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
});

// Animate skill bars when they come into view
const observerOptions = {
    threshold: 0.3
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
        }
    });
}, observerOptions);

// Observe skills section
const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Initialize skill range bars
function initSkillRanges() {
    const rangeFills = document.querySelectorAll('.range-fill');
    
    rangeFills.forEach(fill => {
        const level = parseFloat(fill.getAttribute('data-level'));
        const percentage = (level / 5) * 100;
        
        // Animate on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        fill.style.width = `${percentage}%`;
                    }, 300);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(fill);
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    initSkillRanges();
    
    // Add click animation to floating icons
    const floatingIcons = document.querySelectorAll('.floating-platform-icon');
    floatingIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.3)';
            
            setTimeout(() => {
                this.style.animation = '';
                this.style.transform = '';
            }, 300);
        });
    });
});