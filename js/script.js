// Prakash Portfolio - Main JavaScript File

// Password Protection
const CORRECT_PASSWORD = 'prakash134';

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    // Clear authentication on page reload to force re-login
    if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
        sessionStorage.removeItem('isAuthenticated');
    }
    
    // Check if we're on the login page
    const currentPath = window.location.pathname;
    const isLoginPage = currentPath.includes('login.html');
    const isIndexPage = currentPath === '/' || currentPath === '/index.html' || currentPath.endsWith('/');
    
    // For all pages except login and index, check authentication
    if (!isLoginPage && !isIndexPage) {
        const isAuthenticated = sessionStorage.getItem('isAuthenticated');
        if (!isAuthenticated || isAuthenticated !== 'true') {
            window.location.href = 'login.html';
            return;
        }
    }
    
    // Initialize page-specific functions
    initializeNavigation();
    initializeAnimations();
    initializeParticles();
    initializeProfileScrollAnimation();
    
    // Page-specific initializations
    if (window.location.pathname.includes('login.html') || window.location.pathname.endsWith('/')) {
        initializeLogin();
    } else if (window.location.pathname.includes('index.html') || window.location.pathname.includes('home.html')) {
        initializeHomePage();
    } else if (window.location.pathname.includes('contact.html')) {
        initializeContactForm();
    } else if (window.location.pathname.includes('documents.html')) {
        initializeDocuments();
    } else if (window.location.pathname.includes('gallery.html')) {
        initializeGallery();
    }
});

// Professional Scroll Animation for Profile Image
function initializeProfileScrollAnimation() {
    const profileImage = document.querySelector('.profile-image');
    const navbarProfileMini = document.querySelector('.navbar-profile-mini');
    const logoIcon = document.querySelector('.logo .fas.fa-atom');
    
    if (!profileImage || !navbarProfileMini || !logoIcon) return;
    
    let isScrolling = false;
    let isAnimating = false;
    let currentState = 'down'; // 'up' or 'down'
    
    // Add floating animation to logo icon
    logoIcon.style.animation = 'logoIconFloat 4s ease-in-out infinite';
    
    // Throttled scroll handler for better performance
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            isScrolling = true;
            requestAnimationFrame(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const triggerPoint = window.innerHeight * 0.25; // 25% of viewport height
                const maxScrollForEffect = window.innerHeight * 0.8;
                
                // Calculate scroll progress for smooth transitions
                const scrollProgress = Math.min(scrollTop / maxScrollForEffect, 1);
                
                if (scrollTop > triggerPoint && currentState === 'down' && !isAnimating) {
                    // Animate profile image UP to navigation
                    currentState = 'up';
                    isAnimating = true;
                    
                    // Remove any previous animation classes
                    navbarProfileMini.classList.remove('hide');
                    logoIcon.classList.remove('hide');
                    
                    // Start the upward animation sequence
                    setTimeout(() => {
                        logoIcon.classList.add('hide');
                        logoIcon.style.animation = 'none';
                    }, 100);
                    
                    setTimeout(() => {
                        navbarProfileMini.classList.add('show');
                        profileImage.classList.add('scroll-up');
                    }, 300);
                    
                    setTimeout(() => {
                        isAnimating = false;
                    }, 800);
                    
                } else if (scrollTop <= triggerPoint && currentState === 'up' && !isAnimating) {
                    // Animate profile image DOWN from navigation
                    currentState = 'down';
                    isAnimating = true;
                    
                    // Remove show class and add hide class for smooth exit
                    navbarProfileMini.classList.remove('show');
                    navbarProfileMini.classList.add('hide');
                    
                    setTimeout(() => {
                        logoIcon.classList.remove('hide');
                        logoIcon.style.animation = 'logoIconFloat 4s ease-in-out infinite';
                        profileImage.classList.remove('scroll-up');
                    }, 200);
                    
                    setTimeout(() => {
                        navbarProfileMini.classList.remove('hide');
                        isAnimating = false;
                    }, 600);
                }
                
                // Add parallax effect to main profile image based on scroll
                if (profileImage && scrollProgress > 0) {
                    const parallaxOffset = scrollProgress * 20;
                    profileImage.style.transform = `translateY(${parallaxOffset}px) scale(${1 - scrollProgress * 0.1})`;
                }
                
                isScrolling = false;
            });
        }
    });
    
    // Add smooth scroll behavior
    window.addEventListener('beforeunload', function() {
        window.scrollTo(0, 0);
    });
}

// Authentication Functions
function checkAuthentication() {
    const isAuthenticated = sessionStorage.getItem('isAuthenticated');
    if (!isAuthenticated || isAuthenticated !== 'true') {
        window.location.href = 'login.html';
    }
}

function authenticate(password) {
    if (password === CORRECT_PASSWORD) {
        sessionStorage.setItem('isAuthenticated', 'true');
        return true;
    }
    return false;
}

function logout() {
    sessionStorage.removeItem('isAuthenticated');
    window.location.href = 'login.html';
}

// Login Page Functions
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const loginCard = document.querySelector('.login-card');
    const errorMessage = document.querySelector('.error-message');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = passwordInput.value;
            
            if (authenticate(password)) {
                // Success animation
                loginCard.style.transform = 'scale(0.95)';
                loginCard.style.opacity = '0.8';
                
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 300);
            } else {
                // Error animation
                loginCard.classList.add('shake');
                if (errorMessage) {
                    errorMessage.textContent = 'Incorrect password. Please try again.';
                    errorMessage.style.display = 'block';
                }
                
                setTimeout(() => {
                    loginCard.classList.remove('shake');
                }, 500);
                
                passwordInput.value = '';
                passwordInput.focus();
            }
        });
    }
}

// Navigation Functions
function initializeNavigation() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileClose = document.querySelector('.mobile-menu-close');
    
    // Set active navigation link
    setActiveNavLink();
    
    // Create backdrop element if it doesn't exist
    let backdrop = document.querySelector('.mobile-menu-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.className = 'mobile-menu-backdrop';
        document.body.appendChild(backdrop);
    }
    
    // Mobile menu functionality
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openMobileMenu();
        });
    }
    
    if (mobileClose && mobileMenu) {
        mobileClose.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeMobileMenu();
        });
    }
    
    // Close mobile menu when clicking backdrop
    if (backdrop) {
        backdrop.addEventListener('click', () => {
            closeMobileMenu();
        });
    }
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close mobile menu when clicking nav links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            setTimeout(() => {
                closeMobileMenu();
            }, 300);
        });
    });
    
    function openMobileMenu() {
        const mobileMenu = document.querySelector('.mobile-menu');
        const backdrop = document.querySelector('.mobile-menu-backdrop');
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        
        if (mobileMenu && backdrop && mobileToggle) {
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
            
            // Add active class to toggle for hamburger animation
            mobileToggle.classList.add('active');
            
            // Add active classes with slight delay for smooth animation
            backdrop.classList.add('active');
            setTimeout(() => {
                mobileMenu.classList.add('active');
            }, 100);
        }
    }
    
    function closeMobileMenu() {
        const mobileMenu = document.querySelector('.mobile-menu');
        const backdrop = document.querySelector('.mobile-menu-backdrop');
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        
        if (mobileMenu && backdrop && mobileToggle) {
            // Remove active class from toggle for hamburger animation
            mobileToggle.classList.remove('active');
            
            // Remove active class from menu first
            mobileMenu.classList.remove('active');
            
            // Remove backdrop after menu animation
            setTimeout(() => {
                backdrop.classList.remove('active');
                document.body.style.overflow = '';
            }, 400);
        }
    }
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add specific animation classes based on data attributes
                const animationType = entry.target.dataset.animation;
                if (animationType) {
                    entry.target.classList.add(`animate-${animationType}`);
                }
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Particle System
function initializeParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) {
        // Create particles container if it doesn't exist
        const particles = document.createElement('div');
        particles.className = 'particles';
        document.body.appendChild(particles);
        createParticles(particles);
    } else {
        createParticles(particlesContainer);
    }
}

function createParticles(container) {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random positioning and timing
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        container.appendChild(particle);
    }
}

// Home Page Functions
function initializeHomePage() {
    initializeTypingEffect();
    initializeImageShowcase();
    initializeScrollAnimations();
    initializeProfileImageScroll();
}

function initializeTypingEffect() {
    const textElement = document.querySelector('.animated-text');
    if (!textElement) return;
    
    const texts = [
        "Hi, I'm Prakash! ",
        'A Gamer',
        'Video editor',
        'Photo editor',
        'volly ball player'
    ];
    
    let textIndex = 0;
    
    function showNextText() {
        // Add exit animation
        textElement.style.animation = 'textSlideOut 0.5s ease-in-out';
        
        setTimeout(() => {
            // Change text
            textIndex = (textIndex + 1) % texts.length;
            textElement.textContent = texts[textIndex];
            
            // Add enter animation
            textElement.style.animation = 'textSlideIn 0.8s ease-out';
        }, 500);
    }
    
    // Set initial text
    textElement.textContent = texts[0];
    textElement.style.animation = 'textSlideIn 0.8s ease-out';
    
    // Change text every 3.5 seconds
    setInterval(showNextText, 3500);
    
    // Add particle burst effect when text changes
    textElement.addEventListener('animationstart', (e) => {
        if (e.animationName === 'textSlideIn') {
            createTextParticles();
        }
    });
}

// Create particle burst effect
function createTextParticles() {
    const container = document.querySelector('.hero-text');
    if (!container) return;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'text-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 0.5 + 's';
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
}

// Enhanced image preview function
async function previewImage(imagePath, imageName) {
    try {
        showNotification('🔍 Loading image preview...', 'info');
        
        // Get the image preview URL
        const previewUrl = await getDropboxImagePreview(imagePath);
        
        // Create modal for image preview
        const modal = document.createElement('div');
        modal.className = 'image-preview-modal';
        modal.innerHTML = `
            <div class="preview-overlay" onclick="closeImagePreview()"></div>
            <div class="preview-container">
                <div class="preview-header">
                    <h3>${imageName}</h3>
                    <div class="preview-actions">
                        <button class="preview-btn download" onclick="downloadFile('${imagePath}', '${imageName}')" title="Download">
                            <i class="fas fa-download"></i> Download
                        </button>
                        <button class="preview-btn close" onclick="closeImagePreview()" title="Close">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
                <div class="preview-content">
                    <img src="${previewUrl}" alt="${imageName}" class="preview-image">
                </div>
                <div class="preview-info">
                    <p><i class="fas fa-info-circle"></i> Click outside to close or use the download button to save the image</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add CSS styles for the preview modal
        if (!document.getElementById('preview-styles')) {
            const styles = document.createElement('style');
            styles.id = 'preview-styles';
            styles.textContent = `
                .image-preview-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s ease;
                }
                
                .preview-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    backdrop-filter: blur(10px);
                }
                
                .preview-container {
                    position: relative;
                    max-width: 90vw;
                    max-height: 90vh;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    overflow: hidden;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(20px);
                    animation: slideIn 0.3s ease;
                }
                
                .preview-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 1.5rem;
                    background: rgba(255, 255, 255, 0.1);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                .preview-header h3 {
                    color: white;
                    margin: 0;
                    font-size: 1.1rem;
                    max-width: 300px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                
                .preview-actions {
                    display: flex;
                    gap: 0.5rem;
                }
                
                .preview-btn {
                    padding: 0.5rem 1rem;
                    border: none;
                    border-radius: 8px;
                    color: white;
                    cursor: pointer;
                    font-size: 0.9rem;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                .preview-btn.download {
                    background: var(--primary-gradient);
                }
                
                .preview-btn.close {
                    background: rgba(255, 255, 255, 0.2);
                }
                
                .preview-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                }
                
                .preview-content {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 1rem;
                    min-height: 300px;
                }
                
                .preview-image {
                    max-width: 100%;
                    max-height: 70vh;
                    object-fit: contain;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                }
                
                .preview-info {
                    padding: 1rem 1.5rem;
                    background: rgba(255, 255, 255, 0.05);
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    text-align: center;
                }
                
                .preview-info p {
                    margin: 0;
                    color: rgba(255, 255, 255, 0.8);
                    font-size: 0.9rem;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideIn {
                    from { 
                        opacity: 0;
                        transform: scale(0.8) translateY(-50px);
                    }
                    to { 
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                
                @media (max-width: 768px) {
                    .preview-container {
                        max-width: 95vw;
                        max-height: 95vh;
                    }
                    
                    .preview-header {
                        padding: 1rem;
                        flex-direction: column;
                        gap: 1rem;
                        text-align: center;
                    }
                    
                    .preview-header h3 {
                        max-width: 100%;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
        
        showNotification('✅ Image preview loaded!', 'success');
        
    } catch (error) {
        console.error('Error loading image preview:', error);
        showNotification('❌ Failed to load image preview', 'error');
    }
}

// Function to close image preview
function closeImagePreview() {
    const modal = document.querySelector('.image-preview-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }
}

function initializeImageShowcase() {
    // Placeholder for image showcase functionality
    // This would be implemented with actual images
    console.log('Image showcase initialized');
}

function initializeScrollAnimations() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Profile Image Scroll Animation
function initializeProfileImageScroll() {
    const profileImage = document.querySelector('.profile-image');
    const navbar = document.querySelector('.navbar');
    const logo = document.querySelector('.logo');
    const heroSection = document.querySelector('.hero');
    
    if (!profileImage || !navbar || !logo || !heroSection) return;
    
    // Create mini profile image for navbar
    const miniProfile = document.createElement('img');
    miniProfile.src = profileImage.src;
    miniProfile.className = 'navbar-profile-mini';
    miniProfile.style.cssText = `
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: cover;
        margin-left: 0px;
        opacity: 0;
        transform: scale(0.8) translateY(10px);
        transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        border: 2px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
    `;
    
    // Insert after the logo
    logo.parentNode.insertBefore(miniProfile, logo.nextSibling);
    
    let isScrolled = false;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const heroHeight = heroSection.offsetHeight;
        const triggerPoint = heroHeight * 0.3; // Trigger when 60% scrolled past hero
        
        if (scrollTop > triggerPoint && !isScrolled) {
            // Show mini profile in navbar
            isScrolled = true;
            
            // Animate mini profile in
            miniProfile.style.opacity = '1';
            miniProfile.style.transform = 'scale(1) translateY(0)';
            
            // Animate main profile image
            profileImage.style.transform = 'scale(0.9) translateY(-20px)';
            profileImage.style.opacity = '0.7';
            
            // Add active class to navbar
            navbar.classList.add('scrolled');
            
        } else if (scrollTop <= triggerPoint && isScrolled) {
            // Hide mini profile and restore main image
            isScrolled = false;
            
            // Hide mini profile
            miniProfile.style.opacity = '0';
            miniProfile.style.transform = 'scale(0.8) translateY(10px)';
            
            // Restore main profile image
            profileImage.style.transform = 'scale(1) translateY(0)';
            profileImage.style.opacity = '1';
            
            // Remove active class from navbar
            navbar.classList.remove('scrolled');
        }
    });
}

// Contact Form Functions
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="loading"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual implementation)
        setTimeout(() => {
            // Success state
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            submitBtn.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 2000);
    });
    
    // Floating label functionality
    initializeFloatingLabels();
}

function initializeFloatingLabels() {
    const formControls = document.querySelectorAll('.form-control');
    
    formControls.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

// Document Management Functions
async function initializeDocuments() {
    initializeFileUpload();
    initializeDocumentSearch();
    
    // Wait for Dropbox to initialize before loading documents
    await initializeDropboxIntegration();
    loadDocuments();
}

function initializeFileUpload() {
    const fileUploadArea = document.querySelector('.file-upload-area');
    const fileInput = document.getElementById('fileInput');
    
    if (!fileUploadArea || !fileInput) return;
    
    // Click to upload
    fileUploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Drag and drop functionality
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('dragover');
    });
    
    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('dragover');
    });
    
    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
}

function handleFileUpload(file) {
    console.log('Uploading file:', file.name);
    
    // Create progress bar
    const progressBar = createProgressBar();
    
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Upload complete
            setTimeout(() => {
                progressBar.remove();
                uploadFileToDropbox(file);
            }, 500);
        }
        updateProgressBar(progressBar, progress);
    }, 200);
}

function createProgressBar() {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container glass-card mt-2';
    progressContainer.innerHTML = `
        <div class="progress-bar">
            <div class="progress-fill"></div>
        </div>
        <div class="progress-text">0%</div>
    `;
    
    document.querySelector('.file-upload-area').parentElement.appendChild(progressContainer);
    return progressContainer;
}

function updateProgressBar(container, progress) {
    const fill = container.querySelector('.progress-fill');
    const text = container.querySelector('.progress-text');
    
    fill.style.width = progress + '%';
    text.textContent = Math.round(progress) + '%';
}

// Dropbox Integration Functions
let dropboxClient = null;
let dropboxAccessToken = 'sl.u.AGBr3kTN0350i4U6xNaXxUGiWm3e3b4aA4frhqdv-QUz0fe_24tKK35V0Kx848FveXwAkye5ncVt8hITwKpZm4re1raWy7WWmD0lfvwk0NCA-KGZ5EDq4_YZzZt_NN0ljIDjQ-tAvGWlKSc-q-XWi3EcdDnChY4e0IQh_O4kFDt75H5zBuopPWf5uuxEdYAJnPNk2osx4_JwdSC2SHnrZEj41d-sIqMNeUy0XySn8SZ6iN-4T_CjS0T-rwt7ckQaY-nwUlSHoTLLHpH-S32EOlFdDJ7W2KzWIjhqrKa7HCEQkz3kte3dK34hGAXSW9dyH971kW4z-SOoSv4lnWAuM0IPylTu1AFUO5h5vUpujJngqM68g5Nr7sAAtBsCJRckXTby2fuyq7HXgEGzhAry-R6Xbzx7HOaDY4a2SNshzSM4hCUtZ8y4SerC01MNrcvkIn8OwXlfU04KmBTdtx8K2rEzR5jBHu3PrUtO4MrOy1Y4tfJ-qmwSSHlrvlU2QuCXTfguajHgrWEsiv-iNAXbFs6pkLf_sA3NUa4uIbteODzLAOAGBrRRvU9Hk-ChrkTGO5bzo2YxnYNFEnjXOk3BHSebkCf30hPPTbjENPCDnMeYY4CdP2wdvAF1YYHpdbK-r5evVifVCayzUtyE0o--rcQi84AgGBRUWZcLjA5U3UeS4Tly28iGhcz0V31bCTpa1eCZXs_jwM3vS96yucUX37QQ0lacn0-7M9qLH_OfLRKOxROkJgEv9WIXsXE2LsMtSvL-xvoEnjxQHxhfrMKMhDCqaYr3wWtafoor4HSMQChKKm6kWA1IJRJWas_lhyJK7SHjPGQKjlPCp2m3LDPiv4pR4aBTHnv_VCRqHhmsBO8G7RkYXIeAeLdTQ3dmyo0F8BWJGEiKf4b8w0gun8jdgdo3KtBLsZmU04Nw2fKUSn3gA91TnvI3I3gVYN03aCaffbgepUgAOAXxFBVFeDf87x5tQbN6pdZ0yn-D59tiD2odrtyn3sWucBa-WVw2UnKAXJPcHIgB3rr6uzV4LJIhTnohxljbv1j9l9pLgwlR7n8O55Je6TK5eaaG5B1z3bNM27xvBb2Mh4qX6NyPooa_j2DNuKjbkPBXeTF2XZw-yDhJ73Ezoj4KOz_X7UMDA25lToi2MiaEz79IowB59VnU347Peu-y-KUMtsA3iORXF9BPXFO_FSBPKJDg0p5ax1US5hBJv4JyPqz1mCEfUpDjDHgFDYKG5pifUxevHSLwC9dIPQRbJ9eHYDb37vXuuFP1oBBbiZtVjFuHCQyNbKPJj9jv'

// Dropbox OAuth credentials for token refresh
const DROPBOX_APP_KEY = 'heav30hcsuw0cnz';
const DROPBOX_REFRESH_TOKEN = 'kJDTvWU6IqsAAAAAAAAAAa_R2uh_lkjlrTL873-5LOfSgyJsf_JIZfOelhmA2Lqk';
const DROPBOX_APP_SECRET = 'wwdhr4s4roffgba';

// Function to refresh access token using refresh token
async function refreshDropboxToken() {
    try {
        console.log('Refreshing Dropbox access token...');
        
        const response = await fetch('https://api.dropbox.com/oauth2/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'refresh_token',
                refresh_token: DROPBOX_REFRESH_TOKEN,
                client_id: DROPBOX_APP_KEY,
                client_secret: DROPBOX_APP_SECRET
            })
        });
        
        if (!response.ok) {
            throw new Error(`Token refresh failed: ${response.statusText}`);
        }
        
        const data = await response.json();
        dropboxAccessToken = data.access_token;
        
        // Update Dropbox client if using SDK
        if (dropboxClient && dropboxClient !== 'fallback') {
            dropboxClient = new Dropbox.Dropbox({ accessToken: dropboxAccessToken });
        }
        
        console.log('Access token refreshed successfully');
        showNotification('🔄 Dropbox token refreshed successfully!', 'success');
        
        return dropboxAccessToken;
    } catch (error) {
        console.error('Error refreshing token:', error);
        showNotification('❌ Failed to refresh Dropbox token', 'error');
        throw error;
    }
}

// Helper function to make authenticated API calls with auto-retry on token expiry
async function makeDropboxAPICall(apiCall) {
    try {
        return await apiCall();
    } catch (error) {
        // Check if error is due to expired token
        if (error.status === 401 || (error.error && error.error['.tag'] === 'expired_access_token')) {
            console.log('Token expired, refreshing...');
            await refreshDropboxToken();
            // Retry the original API call with new token
            return await apiCall();
        }
        throw error;
    }
}
function initializeDropboxIntegration() {
    return new Promise((resolve) => {
        console.log('Initializing Dropbox integration...');
        
        // Try using the SDK first
        setTimeout(() => {
            if (typeof Dropbox !== 'undefined' && Dropbox.Dropbox) {
                try {
                    dropboxClient = new Dropbox.Dropbox({ accessToken: dropboxAccessToken });
                    console.log('Dropbox SDK initialized successfully');
                    showNotification('Dropbox connected successfully!', 'success');
                    resolve();
                    return;
                } catch (error) {
                    console.error('Error creating Dropbox client:', error);
                }
            }
            
            // Fallback to direct API calls
            console.log('Using Dropbox API fallback mode');
            dropboxClient = 'fallback'; // Flag to indicate we're using direct API calls
            showNotification('Dropbox connected (fallback mode)!', 'success');
            resolve();
        }, 1000);
    });
}

async function uploadFileToDropbox(file) {
    try {
        showNotification('Uploading file to Dropbox...', 'info');
        const reader = new FileReader();
        reader.onload = async function(e) {
            // Remove the data URL prefix to get only the base64 string
            const base64 = e.target.result.split(',')[1];
            const response = await fetch('/.netlify/functions/dropbox-upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileName: file.name, fileContent: base64 })
            });
            const result = await response.json();
            if (!response.ok) {
                showNotification(`Upload failed: ${result.error || response.statusText}`, 'error');
                return;
            }
            // Add to current view
            const fileData = {
                name: result.name || file.name,
                size: result.size || file.size,
                type: file.type,
                client_modified: result.client_modified || new Date().toISOString(),
                path_display: result.path_display || `/portfolio/${file.name}`,
                '.tag': result['.tag'] || 'file',
                id: result.id || ''
            };
            if (file.type.startsWith('image/')) {
                fileData.preview_url = e.target.result;
                addImageToGallery(fileData);
                updateGalleryStats();
            } else {
                addFileToList(fileData);
                updateFileStats();
            }
            showNotification('File uploaded successfully to Dropbox!', 'success');
        };
        reader.readAsDataURL(file);
    } catch (error) {
        console.error('Dropbox upload error:', error);
        showNotification(`Upload failed: ${error.message}`, 'error');
    }
}

async function loadDocuments() {
    if (!dropboxClient) {
        showNotification('Dropbox not initialized. Please refresh the page.', 'error');
        return;
    }
    
    try {
        // Show loading state
        const filesList = document.getElementById('filesList');
        if (filesList) {
            filesList.innerHTML = `
                <div class="loading-state glass-card text-center">
                    <div class="loading-spinner">
                        <i class="fas fa-spinner fa-spin"></i>
                    </div>
                    <p>Loading documents from Dropbox...</p>
                </div>
            `;
        }
        
        let files = [];
        
        // Use the auto-refresh wrapper for API calls
        if (dropboxClient === 'fallback') {
            files = await makeDropboxAPICall(async () => {
                // Use direct API call
                const response = await fetch('https://api.dropboxapi.com/2/files/list_folder', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${dropboxAccessToken}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        path: '/portfolio',
                        recursive: false
                    })
                });
                
                if (response.ok) {
                    const result = await response.json();
                    return result.entries || [];
                } else if (response.status === 409) {
                    // Folder doesn't exist, create it
                    const createResponse = await fetch('https://api.dropboxapi.com/2/files/create_folder_v2', {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${dropboxAccessToken}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            path: '/portfolio'
                        })
                    });
                    
                    if (createResponse.ok) {
                        showNotification('Portfolio folder created. You can now upload files.', 'info');
                        return [];
                    } else {
                        throw new Error('Failed to create portfolio folder');
                    }
                } else if (response.status === 401) {
                    // Token expired, throw specific error for auto-refresh
                    const errorData = await response.json().catch(() => ({}));
                    const error = new Error('Token expired');
                    error.status = 401;
                    error.error = errorData.error;
                    throw error;
                } else {
                    throw new Error(`Failed to load documents: ${response.statusText}`);
                }
            });
        } else {
            // Use SDK with auto-refresh
            files = await makeDropboxAPICall(async () => {
                const response = await dropboxClient.filesListFolder({
                    path: '/portfolio',
                    recursive: false
                });
                return response.result.entries || [];
            });
        }
        
        // Filter out images, only show documents
        const documents = files.filter(file => {
            if (file['.tag'] !== 'file') return false;
            const ext = file.name.split('.').pop().toLowerCase();
            return ['pdf', 'doc', 'docx', 'txt', 'xls', 'xlsx', 'ppt', 'pptx', 'zip', 'rar'].includes(ext);
        });
        
        console.log('Loaded documents from Dropbox:', documents);
        displayDocuments(documents);
        updateFileStats();
        
    } catch (error) {
        console.error('Error loading documents from Dropbox:', error);
        showNotification(`Failed to load documents: ${error.message}`, 'error');
    }
}

function displayDocuments(files) {
    const filesList = document.getElementById('filesList');
    if (!filesList) return;
    
    filesList.innerHTML = '';
    
    files.forEach(file => {
        const fileItem = createFileItem(file);
        filesList.appendChild(fileItem);
    });
}

function createFileItem(file) {
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const fileSize = formatFileSize(file.size);
    const uploadDate = new Date(file.client_modified).toLocaleDateString();
    
    // Determine file icon and type
    let fileIcon = 'fas fa-file';
    let fileType = 'default';
    
    if (['pdf'].includes(fileExtension)) {
        fileIcon = 'fas fa-file-pdf';
        fileType = 'pdf';
    } else if (['doc', 'docx'].includes(fileExtension)) {
        fileIcon = 'fas fa-file-word';
        fileType = 'doc';
    } else if (['xls', 'xlsx'].includes(fileExtension)) {
        fileIcon = 'fas fa-file-excel';
        fileType = 'sheet';
    } else if (['ppt', 'pptx'].includes(fileExtension)) {
        fileIcon = 'fas fa-file-powerpoint';
        fileType = 'presentation';
    } else if (['zip', 'rar', '7z'].includes(fileExtension)) {
        fileIcon = 'fas fa-file-archive';
        fileType = 'archive';
    }
    
    const item = document.createElement('div');
    item.className = 'file-item glass-card';
    item.innerHTML = `
        <div class="file-info">
            <div class="file-icon ${fileType}">
                <i class="${fileIcon}"></i>
            </div>
            <div class="file-details">
                <div class="file-name">${file.name}</div>
                <div class="file-meta">
                    <span class="file-size">${fileSize}</span>
                    <span class="file-date">Modified: ${uploadDate}</span>
                </div>
            </div>
        </div>
        <div class="file-actions">
            <button class="action-btn download" onclick="downloadFile('${file.path_display}', '${file.name}')" title="Download">
                <i class="fas fa-download"></i>
            </button>
            <button class="action-btn delete" onclick="deleteFile('${file.path_display}', '${file.name}')" title="Delete">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    return item;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function updateFileStats() {
    if (!dropboxClient) return;
    
    try {
        // Get file count from current display
        const fileItems = document.querySelectorAll('.file-item').length;
        const totalFilesElement = document.getElementById('totalFiles');
        if (totalFilesElement) {
            totalFilesElement.textContent = fileItems;
        }
        
        // Calculate total size from Dropbox data
        const response = await dropboxClient.filesListFolder({
            path: '/portfolio',
            recursive: false
        });
        
        const files = response.result.entries || [];
        let totalSize = 0;
        let recentCount = 0;
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        
        files.forEach(file => {
            if (file['.tag'] === 'file') {
                totalSize += file.size || 0;
                const fileDate = new Date(file.client_modified);
                if (fileDate > oneWeekAgo) {
                    recentCount++;
                }
            }
        });
        
        // Update total size
        const totalSizeElement = document.getElementById('totalSize');
        if (totalSizeElement) {
            totalSizeElement.textContent = formatFileSize(totalSize);
        }
        
        // Update recent uploads
        const recentUploadsElement = document.getElementById('recentUploads');
        if (recentUploadsElement) {
            recentUploadsElement.textContent = recentCount;
        }
        
    } catch (error) {
        console.error('Error updating file stats:', error);
    }
}

// Enhanced download function with proper MIME types and file handling
async function downloadFile(path, fileName) {
    if (!dropboxClient) {
        showNotification('Dropbox not initialized. Please refresh the page.', 'error');
        return;
    }
    
    try {
        const actualFileName = fileName || path.split('/').pop();
        showNotification(`📥 Downloading ${actualFileName}...`, 'info');
        
        let blob;
        let fileData;
        
        if (dropboxClient === 'fallback') {
            // Use direct API call
            const response = await fetch('https://content.dropboxapi.com/2/files/download', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${dropboxAccessToken}`,
                    'Dropbox-API-Arg': JSON.stringify({
                        path: path
                    })
                }
            });
            
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Download failed: ${response.status} ${response.statusText} - ${errorText}`);
            }
            
            // Get the raw data as array buffer for better handling
            fileData = await response.arrayBuffer();
        } else {
            // Use SDK - but the SDK response format is inconsistent, so let's use direct API
            // This ensures we get the actual file content properly
            const apiResponse = await fetch('https://content.dropboxapi.com/2/files/download', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${dropboxAccessToken}`,
                    'Dropbox-API-Arg': JSON.stringify({
                        path: path
                    })
                }
            });
            
            if (!apiResponse.ok) {
                const errorText = await apiResponse.text();
                throw new Error(`Download failed: ${apiResponse.status} ${apiResponse.statusText} - ${errorText}`);
            }
            
            // Get the raw data as array buffer for better handling
            fileData = await apiResponse.arrayBuffer();
        }
        
        // Determine MIME type based on file extension
        const mimeType = getMimeType(actualFileName);
        
        // Create blob with correct MIME type
        blob = new Blob([fileData], { type: mimeType });
        
        // Validate blob size
        if (blob.size === 0) {
            throw new Error('Downloaded file is empty or corrupted');
        }
        
        console.log(`Downloaded blob: ${blob.size} bytes, type: ${mimeType}`);
        
        // Create download link with proper attributes
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = actualFileName;
        a.style.display = 'none';
        
        // Add to DOM temporarily
        document.body.appendChild(a);
        
        // Trigger download
        a.click();
        
        // Cleanup after a short delay to ensure download starts
        setTimeout(() => {
            window.URL.revokeObjectURL(url);
            if (document.body.contains(a)) {
                document.body.removeChild(a);
            }
        }, 100);
        
        showNotification(`✅ "${actualFileName}" downloaded successfully!`, 'success');
        
        // Update download stats
        updateDownloadStats();
        
    } catch (error) {
        console.error('Dropbox download error:', error);
        let errorMessage = 'Download failed';
        
        if (error.message.includes('not_found')) {
            errorMessage = 'File not found - it may have been moved or deleted';
        } else if (error.message.includes('insufficient_space')) {
            errorMessage = 'Insufficient permissions to download this file';
        } else if (error.message.includes('network')) {
            errorMessage = 'Network error - check your connection and try again';
        } else {
            errorMessage = `Download failed: ${error.message}`;
        }
        
        showNotification(`❌ ${errorMessage}`, 'error');
    }
}

// Helper function to determine MIME type based on file extension
function getMimeType(fileName) {
    const extension = fileName.split('.').pop().toLowerCase();
    
    const mimeTypes = {
        // Images
        'jpg': 'image/jpeg',
        'jpeg': 'image/jpeg',
        'png': 'image/png',
        'gif': 'image/gif',
        'webp': 'image/webp',
        'svg': 'image/svg+xml',
        'bmp': 'image/bmp',
        'ico': 'image/x-icon',
        
        // Documents
        'pdf': 'application/pdf',
        'doc': 'application/msword',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xls': 'application/vnd.ms-excel',
        'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'ppt': 'application/vnd.ms-powerpoint',
        'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'txt': 'text/plain',
        'rtf': 'application/rtf',
        
        // Archives
        'zip': 'application/zip',
        'rar': 'application/vnd.rar',
        '7z': 'application/x-7z-compressed',
        'tar': 'application/x-tar',
        'gz': 'application/gzip',
        
        // Audio
        'mp3': 'audio/mpeg',
        'wav': 'audio/wav',
        'ogg': 'audio/ogg',
        
        // Video
        'mp4': 'video/mp4',
        'avi': 'video/x-msvideo',
        'mov': 'video/quicktime',
        'wmv': 'video/x-ms-wmv'
    };
    
    return mimeTypes[extension] || 'application/octet-stream';
}

// Helper function to update download statistics
function updateDownloadStats() {
    const totalDownloadsElement = document.getElementById('totalDownloads');
    if (totalDownloadsElement) {
        const currentDownloads = parseInt(totalDownloadsElement.textContent) || 0;
        totalDownloadsElement.textContent = currentDownloads + 1;
    }
    
    const downloadsElement = document.getElementById('downloads');
    if (downloadsElement) {
        const currentDownloads = parseInt(downloadsElement.textContent) || 0;
        downloadsElement.textContent = currentDownloads + 1;
    }
}

// Initialize document search and filter functionality
function initializeDocumentSearch() {
    const searchInput = document.getElementById('searchFiles');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', filterDocuments);
    }
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            filterDocuments();
        });
    });
}

function filterDocuments() {
    const searchTerm = document.getElementById('searchFiles')?.value.toLowerCase() || '';
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const fileItems = document.querySelectorAll('.file-item');
    
    fileItems.forEach(item => {
        const fileName = item.querySelector('.file-name')?.textContent.toLowerCase() || '';
        const fileExtension = fileName.split('.').pop();
        
        // Check if matches search term
        const matchesSearch = fileName.includes(searchTerm);
        
        // Check if matches filter
        let matchesFilter = true;
        if (activeFilter !== 'all') {
            switch (activeFilter) {
                case 'pdf':
                    matchesFilter = fileExtension === 'pdf';
                    break;
                case 'doc':
                    matchesFilter = ['doc', 'docx'].includes(fileExtension);
                    break;
                case 'sheet':
                    matchesFilter = ['xls', 'xlsx'].includes(fileExtension);
                    break;
                default:
                    matchesFilter = true;
            }
        }
        
        // Show/hide item based on filters
        if (matchesSearch && matchesFilter) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Enhanced delete file function with better UX and error handling
async function deleteFile(path, fileName, showConfirmation = true) {
    if (!dropboxClient) {
        showNotification('Dropbox not initialized. Please refresh the page.', 'error');
        return false;
    }
    
    // Enhanced confirmation dialog
    if (showConfirmation) {
        const confirmMessage = `⚠️ Delete "${fileName}"?\n\nThis will permanently remove the file from both the gallery and cloud storage.\n\nThis action cannot be undone.`;
        if (!confirm(confirmMessage)) {
            return false;
        }
    }
    
    // Add visual feedback - disable delete button and show loading
    const deleteButton = document.querySelector(`button[onclick*="${path.replace(/'/g, "\\'")}"]`);
    if (deleteButton) {
        deleteButton.disabled = true;
        deleteButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    }
    
    try {
        showNotification('🗑️ Deleting file from storage...', 'info');
        
        if (dropboxClient === 'fallback') {
            // Use direct API call
            const response = await fetch('https://api.dropboxapi.com/2/files/delete_v2', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${dropboxAccessToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    path: path
                })
            });
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error_summary: response.statusText }));
                throw new Error(`Delete failed: ${errorData.error_summary || response.statusText}`);
            }
        } else {
            // Use SDK
            await dropboxClient.filesDeleteV2({
                path: path
            });
        }
        
        console.log('File deleted successfully:', path);
        showNotification(`✅ "${fileName}" deleted successfully from both gallery and storage!`, 'success');
        
        // Determine file type and reload appropriate section
        const fileExtension = fileName.split('.').pop().toLowerCase();
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg'];
        
        if (imageExtensions.includes(fileExtension)) {
            // It's an image, reload gallery with smooth transition
            await loadGalleryImages();
            updateGalleryStats();
        } else {
            // It's a document, reload documents
            if (typeof loadDocuments === 'function') {
                await loadDocuments();
            }
        }
        
        return true;
        
    } catch (error) {
        console.error('Dropbox delete error:', error);
        
        // Re-enable delete button on error
        if (deleteButton) {
            deleteButton.disabled = false;
            deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
        }
        
        // Enhanced error messaging
        let errorMessage = 'Delete failed';
        if (error.message.includes('not_found')) {
            errorMessage = 'File not found - it may have been already deleted';
        } else if (error.message.includes('insufficient_space')) {
            errorMessage = 'Insufficient permissions to delete this file';
        } else if (error.message.includes('network')) {
            errorMessage = 'Network error - check your connection and try again';
        } else {
            errorMessage = `Delete failed: ${error.message}`;
        }
        
        showNotification(`❌ ${errorMessage}`, 'error');
        return false;
    }
}

// Bulk delete function for multiple files
async function deleteMultipleFiles(filePaths, fileNames) {
    if (!filePaths || filePaths.length === 0) {
        showNotification('No files selected for deletion', 'error');
        return;
    }
    
    const confirmMessage = `⚠️ Delete ${filePaths.length} file(s)?\n\nThis will permanently remove all selected files from both the gallery and cloud storage.\n\nThis action cannot be undone.`;
    if (!confirm(confirmMessage)) {
        return;
    }
    
    showNotification(`🗑️ Deleting ${filePaths.length} files...`, 'info');
    
    let successCount = 0;
    let failCount = 0;
    
    for (let i = 0; i < filePaths.length; i++) {
        const success = await deleteFile(filePaths[i], fileNames[i], false);
        if (success) {
            successCount++;
        } else {
            failCount++;
        }
    }
    
    if (failCount === 0) {
        showNotification(`✅ Successfully deleted all ${successCount} files!`, 'success');
    } else {
        showNotification(`⚠️ Deleted ${successCount} files, ${failCount} failed`, 'warning');
    }
}

// Gallery Functions
async function initializeGallery() {
    initializeImageUpload();
    
    // Wait for Dropbox to initialize before loading gallery images
    await initializeDropboxIntegration();
    loadGalleryImages();
}

function initializeImageUpload() {
    const imageUploadArea = document.querySelector('.image-upload-area');
    const imageInput = document.getElementById('imageInput');
    
    if (!imageUploadArea || !imageInput) return;
    
    imageUploadArea.addEventListener('click', () => {
        imageInput.click();
    });
    
    imageUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        imageUploadArea.classList.add('dragover');
    });
    
    imageUploadArea.addEventListener('dragleave', () => {
        imageUploadArea.classList.remove('dragover');
    });
    
    imageUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        imageUploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            handleImageUpload(files[0]);
        }
    });
    
    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleImageUpload(e.target.files[0]);
        }
    });
}

function handleImageUpload(file) {
    if (!file.type.startsWith('image/')) {
        showNotification('Please select an image file.', 'error');
        return;
    }
    
    console.log('Uploading image:', file.name);
    uploadFileToDropbox(file);
}

async function loadGalleryImages() {
    try {
        // Show loading state
        const galleryGrid = document.getElementById('galleryGrid');
        if (galleryGrid) {
            galleryGrid.innerHTML = `
                <div class="loading-state glass-card text-center">
                    <div class="loading-spinner">
                        <i class="fas fa-spinner fa-spin"></i>
                    </div>
                    <p>Loading gallery...</p>
                </div>
            `;
        }
        
        if (!dropboxClient) {
            showNotification('Dropbox not initialized. Please refresh the page.', 'error');
            return;
        }
        
        let files = [];
        
        // Use the auto-refresh wrapper for API calls
        if (dropboxClient === 'fallback') {
            files = await makeDropboxAPICall(async () => {
                // Use direct API call
                const response = await fetch('https://api.dropboxapi.com/2/files/list_folder', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${dropboxAccessToken}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        path: '/portfolio',
                        recursive: false
                    })
                });
                
                if (response.ok) {
                    const result = await response.json();
                    return result.entries || [];
                } else if (response.status === 409) {
                    // Folder doesn't exist, show empty gallery
                    return [];
                } else if (response.status === 401) {
                    // Token expired, throw specific error for auto-refresh
                    const errorData = await response.json().catch(() => ({}));
                    const error = new Error('Token expired');
                    error.status = 401;
                    error.error = errorData.error;
                    throw error;
                } else {
                    throw new Error(`Failed to load images: ${response.statusText}`);
                }
            });
        } else {
            // Use SDK with auto-refresh
            files = await makeDropboxAPICall(async () => {
                const response = await dropboxClient.filesListFolder({
                    path: '/portfolio',
                    recursive: false
                });
                return response.result.entries || [];
            });
        }
        
        // Filter for images only
        const images = files.filter(file => {
            if (file['.tag'] !== 'file') return false;
            const ext = file.name.split('.').pop().toLowerCase();
            return ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'].includes(ext);
        });
        
        console.log('Loaded images from Dropbox:', images);
        
        // Get preview URLs for images
        const imagesWithPreviews = await Promise.all(images.map(async (image) => {
            try {
                const previewUrl = await getDropboxImagePreview(image.path_display);
                return {
                    ...image,
                    preview_url: previewUrl
                };
            } catch (error) {
                console.error('Error getting preview for', image.name, error);
                return {
                    ...image,
                    preview_url: 'https://via.placeholder.com/400x300/6a11cb/ffffff?text=' + encodeURIComponent(image.name.substring(0, 10))
                };
            }
        }));
        
        displayGalleryImages(imagesWithPreviews);
        updateGalleryStats();
        
    } catch (error) {
        console.error('Error loading gallery:', error);
        showNotification('Failed to load gallery', 'error');
    }
}

function displayGalleryImages(images) {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    // Store images for lightbox navigation
    window.galleryImages = images;
    
    images.forEach((image, index) => {
        const imageItem = createGalleryItem(image, index);
        galleryGrid.appendChild(imageItem);
    });
    
    // Update image count
    const imageCount = document.getElementById('imageCount');
    if (imageCount) {
        imageCount.textContent = images.length;
    }
}

function createGalleryItem(image, index) {
    const uploadDate = new Date(image.client_modified).toLocaleDateString();
    const fileSize = formatFileSize(image.size);
    
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `
        <img src="${image.preview_url}" 
             alt="${image.name}" 
             loading="lazy"
             onclick="openLightbox(${index})">
        <div class="gallery-overlay">
            <div class="gallery-actions">
                <button class="gallery-action" onclick="openLightbox(${index})" title="Lightbox View">
                    <i class="fas fa-expand"></i>
                </button>
                <button class="gallery-action" onclick="previewImage('${image.path_display}', '${image.name}')" title="Quick Preview">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="gallery-action" onclick="downloadFile('${image.path_display}', '${image.name}')" title="Download">
                    <i class="fas fa-download"></i>
                </button>
                <button class="gallery-action" onclick="deleteFile('${image.path_display}', '${image.name}')" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <div class="gallery-info">
                <div class="gallery-title">${image.name}</div>
                <div class="gallery-date">${uploadDate} • ${fileSize}</div>
            </div>
        </div>
    `;
    return item;
}

function updateGalleryStats() {
    // Update gallery statistics
    const totalImagesElement = document.getElementById('totalImages');
    const totalViewsElement = document.getElementById('totalViews');
    const favoritesElement = document.getElementById('favorites');
    const downloadsElement = document.getElementById('downloads');
    
    if (totalImagesElement) {
        const imageItems = document.querySelectorAll('.gallery-item').length;
        totalImagesElement.textContent = imageItems;
    }
    
    if (totalViewsElement) {
        totalViewsElement.textContent = '248';
    }
    
    if (favoritesElement) {
        favoritesElement.textContent = '12';
    }
    
    if (downloadsElement) {
        downloadsElement.textContent = '89';
    }
}

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content glass-card">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function addFileToList(file) {
    const filesList = document.getElementById('filesList');
    if (!filesList) return;
    
    const fileItem = createFileItem(file);
    filesList.insertBefore(fileItem, filesList.firstChild);
}

// Add image to gallery function
async function addImageToGallery(imageData) {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    // Get preview URL for the image
    try {
        const previewUrl = await getDropboxImagePreview(imageData.path_display);
        imageData.preview_url = previewUrl;
    } catch (error) {
        console.error('Error getting preview for uploaded image:', error);
        // Use the local preview URL that was already set
    }
    
    // Get current images array
    let currentImages = window.galleryImages || [];
    
    // Add new image to the beginning
    currentImages.unshift(imageData);
    
    // Update global array
    window.galleryImages = currentImages;
    
    // Create and add the gallery item
    const imageItem = createGalleryItem(imageData, 0);
    galleryGrid.insertBefore(imageItem, galleryGrid.firstChild);
    
    // Update image count
    const imageCount = document.getElementById('imageCount');
    if (imageCount) {
        imageCount.textContent = currentImages.length;
    }
    
    // Remove loading state if it exists
    const loadingState = galleryGrid.querySelector('.loading-state');
    if (loadingState) {
        loadingState.remove();
    }
}

// Function to get image preview URL from Dropbox
async function getDropboxImagePreview(path) {
    if (!dropboxClient) {
        throw new Error('Dropbox not initialized');
    }
    
    try {
        if (dropboxClient === 'fallback') {
            // Use direct API call to get temporary link
            const response = await fetch('https://api.dropboxapi.com/2/files/get_temporary_link', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${dropboxAccessToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    path: path
                })
            });
            
            if (!response.ok) {
                throw new Error(`Failed to get preview: ${response.statusText}`);
            }
            
            const result = await response.json();
            return result.link;
        } else {
            // Use SDK
            const response = await dropboxClient.filesGetTemporaryLink({
                path: path
            });
            return response.result.link;
        }
    } catch (error) {
        console.error('Error getting Dropbox preview:', error);
        throw error;
    }
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href') && e.target.getAttribute('href').startsWith('#')) {
        const href = e.target.getAttribute('href');
        // Only handle valid anchor links, not just '#'
        if (href && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
});

// Add CSS for notifications
const notificationStyles = `
.notification {
    position: fixed;
    top: 100px;
    right: 20px;
    z-index: 9999;
    opacity: 0;
    transform: translateX(100%);
    transition: all 0.3s ease;
}

.notification.show {
    opacity: 1;
    transform: translateX(0);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: white;
    min-width: 250px;
}

.notification-success .notification-content {
    border-color: rgba(40, 167, 69, 0.5);
    background: rgba(40, 167, 69, 0.1);
}

.notification-error .notification-content {
    border-color: rgba(220, 53, 69, 0.5);
    background: rgba(220, 53, 69, 0.1);
}

.progress-container {
    margin-top: 1rem;
}

.progress-bar {
    width: 100%;
    height: 8px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 4px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: var(--primary-gradient);
    border-radius: 4px;
    transition: width 0.3s ease;
    width: 0%;
}

.progress-text {
    text-align: center;
    margin-top: 0.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
}

.file-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-radius: 10px;
}

.file-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.file-info i {
    font-size: 1.5rem;
    color: var(--text-secondary);
}

.file-details h4 {
    margin: 0;
    font-size: 1rem;
    color: var(--text-primary);
}

.file-details p {
    margin: 0;
    font-size: 0.8rem;
    color: var(--text-secondary);
}

.file-actions {
    display: flex;
    gap: 0.5rem;
}

.gallery-item {
    position: relative;
    overflow: hidden;
}

.gallery-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
    opacity: 1;
}
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Portfolio Gallery Slider functionality
class PortfolioSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = [];
        this.indicators = [];
        this.autoSlideInterval = null;
        this.init();
    }
    
    init() {
        // Get slider elements
        this.slider = document.getElementById('portfolioSlider');
        if (!this.slider) return;
        
        this.slides = this.slider.querySelectorAll('.portfolio-slide');
        this.prevBtn = document.getElementById('portfolioPrev');
        this.nextBtn = document.getElementById('portfolioNext');
        this.indicatorsContainer = document.getElementById('portfolioIndicators');
        
        if (this.indicatorsContainer) {
            this.indicators = this.indicatorsContainer.querySelectorAll('.indicator');
        }
        
        // Add event listeners
        this.addEventListeners();
        
        // Start auto-slide
        this.startAutoSlide();
        
        // Pause on hover
        this.slider.addEventListener('mouseenter', () => this.pauseAutoSlide());
        this.slider.addEventListener('mouseleave', () => this.startAutoSlide());
        
        console.log('Portfolio slider initialized with', this.slides.length, 'slides');
    }
    
    addEventListeners() {
        // Previous/Next buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Indicator dots
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
        
        // Touch/swipe support
        let startX = 0;
        let endX = 0;
        
        this.slider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.slider.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) { // Minimum swipe distance
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        });
    }
    
    goToSlide(index) {
        if (index < 0 || index >= this.slides.length) return;
        
        // Update current slide
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');
        
        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
        
        // Restart auto-slide timer
        this.startAutoSlide();
    }
    
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }
    
    startAutoSlide() {
        this.pauseAutoSlide();
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 4000); // Change slide every 4 seconds
    }
    
    pauseAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
            this.autoSlideInterval = null;
        }
    }
    
    destroy() {
        this.pauseAutoSlide();
        // Remove event listeners if needed
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded');
    
    // Initialize core functionality
    initializeAnimations();
    initializeNavigation();
    
    // Initialize mobile menu
    initializeNavigation();
    
    // Initialize portfolio slider on home page
    if (window.location.pathname.includes('home.html') || window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
        new PortfolioSlider();
    }
    
    // Initialize specific page functionality based on current page
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('documents.html')) {
        console.log('Initializing documents page');
        initializeDropbox();
    } else if (currentPath.includes('gallery.html')) {
        console.log('Initializing gallery page');
        initializeGalleryDropbox();
    } else if (currentPath.includes('contact.html')) {
        console.log('Initializing contact page');
        initializeContactForm();
    } else {
        console.log('Initializing home page');
    }
    
    // Initialize particles on all pages
    const particlesContainer = document.querySelector('.particles');
    if (particlesContainer && typeof createParticles === 'function') {
        createParticles(particlesContainer);
    }
    
    // Initialize interactive elements on about page
    if (currentPath.includes('about.html')) {
        initializeInteractiveStats();
        initializeSkillProgressBars();
    }
});

// Interactive Stats Counter
function initializeInteractiveStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;
    
    const observeStats = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                if (!isNaN(target)) {
                    animateCounter(entry.target, target);
                }
                observeStats.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        observeStats.observe(stat);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 25);
}

// Skill Progress Bars Animation
function initializeSkillProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    if (progressBars.length === 0) return;
    
    const observeProgress = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                if (width) {
                    setTimeout(() => {
                        entry.target.style.width = width + '%';
                    }, 300);
                }
                observeProgress.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    progressBars.forEach(bar => {
        observeProgress.observe(bar);
    });
}

// Window load event for additional setup
window.addEventListener('load', () => {
    console.log('Window fully loaded');
    // Any additional setup that needs to happen after all resources are loaded
});