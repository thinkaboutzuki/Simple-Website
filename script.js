document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.createElement('div');
    mobileMenuOverlay.className = 'mobile-menu-overlay';
    document.body.appendChild(mobileMenuOverlay);
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    mobileMenuOverlay.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
    mobileDropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        link.addEventListener('click', function(e) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });
    });
    
    document.querySelectorAll('nav a[href^="#"], .mobile-menu a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                mobileMenu.classList.remove('active');
                mobileMenuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('nav a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
    
    const applicantCards = document.querySelectorAll('.applicant-card');
    const admissionSteps = document.querySelectorAll('.admission-steps .step');
    const admissionContents = document.querySelectorAll('.admission-content');
    
    applicantCards.forEach(card => {
        card.addEventListener('click', function() {
            const applicantType = this.getAttribute('data-type');
            
            admissionSteps[0].classList.remove('active');
            admissionSteps[0].classList.add('complete');
            admissionSteps[1].classList.add('active');
            
            document.getElementById('step-1').classList.add('hidden');
            document.getElementById('step-2').classList.remove('hidden');
            
            document.getElementById('registration-form').setAttribute('data-applicant-type', applicantType);
        });
    });
    
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            admissionSteps[1].classList.remove('active');
            admissionSteps[1].classList.add('complete');
            admissionSteps[2].classList.add('active');
            
            document.getElementById('step-2').classList.add('hidden');
            document.getElementById('step-3').classList.remove('hidden');
            
            const userData = {
                email: email,
                password: password,
                applicantType: this.getAttribute('data-applicant-type')
            };
            localStorage.setItem('iscpUserData', JSON.stringify(userData));
        });
    }
    
    const informationForm = document.getElementById('information-form');
    if (informationForm) {
        informationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            admissionSteps[2].classList.remove('active');
            admissionSteps[2].classList.add('complete');
            admissionSteps[3].classList.add('active');
            
            document.getElementById('step-3').classList.add('hidden');
            document.getElementById('step-4').classList.remove('hidden');
            
            const formData = new FormData(this);
            const infoData = {};
            formData.forEach((value, key) => {
                infoData[key] = value;
            });
            
            const userData = JSON.parse(localStorage.getItem('iscpUserData')) || {};
            userData.info = infoData;
            localStorage.setItem('iscpUserData', JSON.stringify(userData));
        });
    }
    
    const documentsForm = document.getElementById('documents-form');
    if (documentsForm) {
        documentsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            admissionSteps[3].classList.remove('active');
            admissionSteps[3].classList.add('complete');
            admissionSteps[4].classList.add('active');
            
            document.getElementById('step-4').classList.add('hidden');
            document.getElementById('step-5').classList.remove('hidden');
            
            const userData = JSON.parse(localStorage.getItem('iscpUserData')) || {};
            userData.documentsSubmitted = true;
            userData.applicationDate = new Date().toISOString();
            localStorage.setItem('iscpUserData', JSON.stringify(userData));
        });
    }
    
    const programTabBtns = document.querySelectorAll('.program-tabs .tab-btn');
    const programTabContents = document.querySelectorAll('.tab-content');
    
    programTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            programTabBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            programTabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });

    const portalTabBtns = document.querySelectorAll('.portal-tab-btn');
    const portalTabContents = document.querySelectorAll('.portal-tab-content');
    
    portalTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            portalTabBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            portalTabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `portal-${tabId}`) {
                    content.classList.add('active');
                }
            });
        });
    });
    

    const loginBtn = document.getElementById('login-btn');
    const mobileLoginBtn = document.getElementById('mobile-login-btn');
    const portalLoginBtn = document.getElementById('portal-login-btn');
    const loginModal = document.getElementById('login-modal');
    const closeLoginModal = document.querySelector('#login-modal .close-btn');
    
    function openLoginModal() {
        loginModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLoginModalFunc() {
        loginModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (loginBtn) loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openLoginModal();
    });
    
    if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openLoginModal();
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    if (portalLoginBtn) portalLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openLoginModal();
    });
    
    closeLoginModal.addEventListener('click', closeLoginModalFunc);
    
    
    loginModal.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            closeLoginModalFunc();
        }
    });
    
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const userData = JSON.parse(localStorage.getItem('iscpUserData')) || {};
            
            if (userData.email === email && userData.password === password) {
                closeLoginModalFunc();
                
                const portalModal = document.getElementById('portal-modal');
                const closePortalModal = document.querySelector('#portal-modal .close-btn');
                
                document.getElementById('portal-username').textContent = `Welcome, ${email}`;
                
                if (userData.decision) {
                    if (userData.decision === 'accepted') {
                        document.getElementById('decision-pending').classList.add('hidden');
                        document.getElementById('decision-accepted').classList.remove('hidden');
                        document.getElementById('decision-rejected').classList.add('hidden');
                        document.getElementById('accepted-program').textContent = userData.info ? userData.info['desired-program'] || 'BS Computer Science' : 'BS Computer Science';
                    } else {
                        document.getElementById('decision-pending').classList.add('hidden');
                        document.getElementById('decision-accepted').classList.add('hidden');
                        document.getElementById('decision-rejected').classList.remove('hidden');
                    }
                } else {
                    document.getElementById('decision-pending').classList.remove('hidden');
                    document.getElementById('decision-accepted').classList.add('hidden');
                    document.getElementById('decision-rejected').classList.add('hidden');
                }
                
                if (userData.documentsSubmitted) {
                    document.getElementById('app-status-text').textContent = 'Under Review';
                    document.getElementById('doc-status-text').textContent = 'Received';
                } else {
                    document.getElementById('app-status-text').textContent = 'Incomplete';
                    document.getElementById('doc-status-text').textContent = 'Pending';
                }
                
                if (userData.decision) {
                    document.getElementById('decision-status-text').textContent = userData.decision === 'accepted' ? 'Accepted' : 'Not Accepted';
                } else {
                    document.getElementById('decision-status-text').textContent = 'Pending';
                }
                
                portalModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                closePortalModal.addEventListener('click', function() {
                    portalModal.classList.remove('active');
                    document.body.style.overflow = '';
                });
                
                portalModal.addEventListener('click', function(e) {
                    if (e.target === portalModal) {
                        portalModal.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                });
                
                document.getElementById('logout-btn').addEventListener('click', function() {
                    portalModal.classList.remove('active');
                    document.body.style.overflow = '';
                });
                
                document.getElementById('view-letter-btn').addEventListener('click', function() {
                    const letterModal = document.getElementById('letter-modal');
                    const closeLetterModal = document.querySelector('#letter-modal .close-btn');
                    
                    document.getElementById('letter-student-name').textContent = `Dear ${userData.info ? userData.info['full-name'] || 'Applicant' : 'Applicant'},`;
                    
                    letterModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    closeLetterModal.addEventListener('click', function() {
                        letterModal.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                    
                    letterModal.addEventListener('click', function(e) {
                        if (e.target === letterModal) {
                            letterModal.classList.remove('active');
                            document.body.style.overflow = '';
                        }
                    });
                });
                
                document.getElementById('confirm-acceptance-btn').addEventListener('click', function() {
                    const confirmationModal = document.getElementById('confirmation-modal');
                    const closeConfirmationBtn = document.getElementById('close-confirmation-btn');
                    
                    userData.confirmed = true;
                    localStorage.setItem('iscpUserData', JSON.stringify(userData));
                    
                    confirmationModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    closeConfirmationBtn.addEventListener('click', function() {
                        confirmationModal.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                });
            } else {
                alert('Invalid email or password. Please try again.');
            }
        });
    }
    
    setTimeout(() => {
        const userData = JSON.parse(localStorage.getItem('iscpUserData')) || {};
        if (userData.email && !userData.decision) {
            userData.decision = Math.random() > 0.3 ? 'accepted' : 'rejected';
            localStorage.setItem('iscpUserData', JSON.stringify(userData));
        }
    }, 5000);
});
document.addEventListener('DOMContentLoaded', function() {
    let currentModal = null;
    
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (currentModal) {
                currentModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            
            const modalId = this.getAttribute('href');
            currentModal = document.querySelector(modalId);
            currentModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            currentModal.querySelector('.modal-content').scrollTop = 0;
        });
    });
    
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.course-modal');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            currentModal = null;
        });
    });
    
    document.querySelectorAll('.course-modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
                document.body.style.overflow = 'auto';
                currentModal = null;
            }
        });
    });
});