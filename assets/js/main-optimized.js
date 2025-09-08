document.addEventListener('DOMContentLoaded', function() {
    // JavaScript optimisé avec animations fluides et sans conflits
    
    // Configuration des animations avec performance optimale
    const animationConfig = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Gestion intelligente des animations avec debouncing
    let animationQueue = [];
    let isAnimating = false;
    
    function processAnimationQueue() {
        if (isAnimating || animationQueue.length === 0) return;
        
        isAnimating = true;
        const element = animationQueue.shift();
        
        requestAnimationFrame(() => {
            element.classList.add('animate-in');
            
            // Nettoyage après animation
            setTimeout(() => {
                element.style.willChange = 'auto';
                isAnimating = false;
                processAnimationQueue();
            }, 600);
        });
    }
    
    // Observer optimisé pour les animations d'entrée
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animate-in')) {
                animationQueue.push(entry.target);
                observer.unobserve(entry.target);
                processAnimationQueue();
            }
        });
    }, animationConfig);
    
    // Animation de l'arrière-plan du hero
    function initializeHeroBackground() {
        const heroAnimatedBg = document.querySelector('.hero-animated-bg');
        if (!heroAnimatedBg) return;
        
        // Créer des symboles de code supplémentaires dynamiquement
        const codeSymbols = ['&lt;div&gt;', 'const', 'function', '=&gt;', '&amp;&amp;', '||', '===', 'async', 'await', 'import'];
        
        function createCodeSymbol() {
            const symbol = document.createElement('div');
            symbol.className = 'code-symbol';
            symbol.innerHTML = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
            symbol.style.top = Math.random() * 100 + '%';
            symbol.style.left = Math.random() * 100 + '%';
            symbol.style.fontSize = (12 + Math.random() * 16) + 'px';
            symbol.style.opacity = '0.2';
            symbol.style.animationDelay = Math.random() * 15 + 's';
            symbol.style.animationDuration = (10 + Math.random() * 10) + 's';
            
            heroAnimatedBg.appendChild(symbol);
            
            // Supprimer après animation
            setTimeout(() => {
                if (symbol.parentNode) {
                    symbol.parentNode.removeChild(symbol);
                }
            }, 20000);
        }
        
        // Créer des cercles supplémentaires
        function createFloatingCircle() {
            const circle = document.createElement('div');
            circle.className = 'floating-circle';
            const size = 20 + Math.random() * 60;
            circle.style.width = size + 'px';
            circle.style.height = size + 'px';
            circle.style.top = Math.random() * 100 + '%';
            circle.style.left = Math.random() * 100 + '%';
            circle.style.animationDelay = Math.random() * 25 + 's';
            circle.style.animationDuration = (15 + Math.random() * 20) + 's';
            circle.style.opacity = '0.1';
            
            heroAnimatedBg.appendChild(circle);
            
            setTimeout(() => {
                if (circle.parentNode) {
                    circle.parentNode.removeChild(circle);
                }
            }, 30000);
        }
        
        // Générer des éléments périodiquement
        setInterval(createCodeSymbol, 3000);
        setInterval(createFloatingCircle, 5000);
        
        // Effet de parallax sur les éléments de fond
        let bgTicking = false;
        function updateBackgroundParallax() {
            const scrollY = window.pageYOffset;
            const heroHeight = document.querySelector('.hero').offsetHeight;
            
            if (scrollY < heroHeight) {
                const symbols = heroAnimatedBg.querySelectorAll('.code-symbol');
                const circles = heroAnimatedBg.querySelectorAll('.floating-circle');
                const particles = heroAnimatedBg.querySelectorAll('.light-particle');
                
                symbols.forEach((symbol, index) => {
                    const speed = 0.1 + (index % 3) * 0.05;
                    symbol.style.transform = `translateY(${scrollY * speed}px)`;
                });
                
                circles.forEach((circle, index) => {
                    const speed = 0.05 + (index % 4) * 0.03;
                    circle.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.1}deg)`;
                });
                
                particles.forEach((particle, index) => {
                    const speed = 0.15 + (index % 2) * 0.1;
                    particle.style.transform = `translateY(${scrollY * speed}px)`;
                });
            }
            
            bgTicking = false;
        }
        
        window.addEventListener('scroll', () => {
            if (!bgTicking) {
                requestAnimationFrame(updateBackgroundParallax);
                bgTicking = true;
            }
        }, { passive: true });
        
        console.log('Arrière-plan animé du hero initialisé');
    }
    
    // Animation de typing pour le titre du hero
    function initializeTypingAnimation() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const originalText = heroTitle.textContent;
        const words = originalText.split(' ');
        let currentWordIndex = 0;
        let currentCharIndex = 0;
        let isTyping = true;
        
        heroTitle.innerHTML = '<span class="typed-text"></span><span class="typing-cursor">|</span>';
        const typedTextElement = heroTitle.querySelector('.typed-text');
        const cursor = heroTitle.querySelector('.typing-cursor');
        
        // Animation du curseur
        setInterval(() => {
            cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
        }, 500);
        
        function typeWord() {
            if (currentWordIndex < words.length) {
                const currentWord = words[currentWordIndex];
                
                if (isTyping) {
                    if (currentCharIndex <= currentWord.length) {
                        const wordsToShow = words.slice(0, currentWordIndex).concat(currentWord.slice(0, currentCharIndex));
                        typedTextElement.textContent = wordsToShow.join(' ');
                        currentCharIndex++;
                        
                        if (currentCharIndex > currentWord.length) {
                            currentWordIndex++;
                            currentCharIndex = 0;
                            if (currentWordIndex < words.length) {
                                typedTextElement.textContent += ' ';
                            }
                        }
                        
                        setTimeout(typeWord, currentWordIndex === 0 ? 150 : 100);
                    }
                } else {
                    currentCharIndex--;
                    const currentText = typedTextElement.textContent;
                    typedTextElement.textContent = currentText.slice(0, -1);
                    
                    if (currentCharIndex <= 0) {
                        currentWordIndex = 0;
                        isTyping = true;
                    }
                    
                    setTimeout(typeWord, 50);
                }
            } else {
                // Animation terminée, afficher le texte complet
                setTimeout(() => {
                    typedTextElement.textContent = originalText;
                    cursor.style.display = 'none';
                }, 1000);
            }
        }
        
        // Démarrer l'animation après un délai
        setTimeout(typeWord, 500);
    }
    
    // Effet blur progressif sur l'arrière-plan
    function initializeBlurEffect() {
        const aboutSection = document.querySelector('#about');
        if (!aboutSection) return;
        
        // Utiliser scroll listener pour un effet plus fluide
        let blurTicking = false;
        
        function updateBlurEffect() {
            const rect = aboutSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const sectionCenter = rect.top + rect.height / 2;
            const viewportCenter = windowHeight / 2;
            
            // Calculer la distance du centre de la section au centre de la viewport
            const distanceFromCenter = Math.abs(sectionCenter - viewportCenter);
            const maxDistance = windowHeight / 2;
            
            // Plus la section est centrée, plus l'effet est intense
            const blurProgress = Math.max(0, 1 - (distanceFromCenter / maxDistance));
            
            if (rect.bottom > 0 && rect.top < windowHeight && blurProgress > 0.2) {
                aboutSection.classList.add('blur-active');
                
                // Ajuster l'intensité via CSS custom property
                aboutSection.style.setProperty('--blur-intensity', `${blurProgress * 15}px`);
                
                console.log('Blur active - Progress:', blurProgress.toFixed(2), 'Intensity:', (blurProgress * 15).toFixed(1) + 'px');
            } else {
                aboutSection.classList.remove('blur-active');
                aboutSection.style.setProperty('--blur-intensity', '0px');
            }
            
            blurTicking = false;
        }
        
        window.addEventListener('scroll', () => {
            if (!blurTicking) {
                requestAnimationFrame(updateBlurEffect);
                blurTicking = true;
            }
        }, { passive: true });
        
        // Initialisation
        updateBlurEffect();
    }
    
    // Initialisation progressive des éléments
    function initializeAnimations() {
        // Éléments hero - animation avec typing
        const heroTitle = document.querySelector('.hero-title');
        const heroDescription = document.querySelector('.hero-description');
        const heroStats = document.querySelector('.hero-stats');
        
        if (heroTitle) {
            heroTitle.classList.add('animate-ready');
            // Le titre sera animé par la fonction typing
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
                initializeTypingAnimation();
            }, 100);
        }
        
        if (heroDescription) {
            heroDescription.classList.add('animate-ready');
            setTimeout(() => heroDescription.classList.add('animate-in'), 2000); // Après l'animation typing
        }
        
        if (heroStats) {
            heroStats.classList.add('animate-ready');
            setTimeout(() => heroStats.classList.add('animate-in'), 2500); // Après la description
        }
        
        // Autres éléments - animation au scroll
        const animatedElements = document.querySelectorAll('.section-title, .section-subtitle, .skill-item, .project-card');
        animatedElements.forEach(el => {
            el.classList.add('animate-ready');
            observer.observe(el);
        });
    }
    
    // Navigation fluide optimisée
    function initializeNavigation() {
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Animations des compteurs optimisées
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const finalValue = parseInt(stat.getAttribute('data-target'));
            
            // Vérifier que data-target existe et est valide
            if (isNaN(finalValue)) {
                console.warn('data-target manquant ou invalide pour:', stat);
                return;
            }
            
            const duration = 2000;
            const step = finalValue / (duration / 16);
            let current = 0;
            
            const counter = () => {
                current += step;
                if (current < finalValue) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(counter);
                } else {
                    stat.textContent = finalValue + '+';
                }
            };
            
            // Démarrer le compteur quand visible
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        counter();
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            counterObserver.observe(stat);
        });
    }
    
    // Progress bars avec animation fluide
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.skill-progress');
        
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const percentage = bar.getAttribute('data-percentage');
                    
                    // Animation progressive
                    bar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    setTimeout(() => {
                        bar.style.width = percentage + '%';
                    }, 100);
                    
                    progressObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.3 });
        
        progressBars.forEach(bar => {
            bar.style.width = '0%';
            progressObserver.observe(bar);
        });
    }
    
    // Navbar avec effet de scroll optimisé + Parallax
    function initializeNavbar() {
        const navbar = document.querySelector('.navbar');
        const hero = document.querySelector('.hero');
        const aboutSection = document.querySelector('#about');
        let lastScrollY = window.scrollY;
        let ticking = false;
        
        function updateNavbar() {
            const currentScrollY = window.scrollY;
            
            // Effet parallax sur le hero et son arrière-plan
            if (hero && currentScrollY < window.innerHeight) {
                const parallaxSpeed = currentScrollY * 0.3;
                hero.style.transform = `translateY(${parallaxSpeed}px)`;
                
                // Parallax de l'arrière-plan
                const heroBackground = hero.querySelector('::before');
                if (heroBackground) {
                    hero.style.backgroundPosition = `center ${parallaxSpeed * 0.5}px`;
                }
            }
            
            // Navbar background
            if (currentScrollY > 100) {
                navbar.style.background = 'rgba(13, 17, 23, 0.95)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = 'rgba(13, 17, 23, 0.8)';
                navbar.style.backdropFilter = 'blur(12px)';
            }
            
            lastScrollY = currentScrollY;
            ticking = false;
        }
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        }, { passive: true });
    }
    
    // Gestion du formulaire
    function initializeForm() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                if (name && email && message) {
                    // Animation de succès
                    const submitBtn = contactForm.querySelector('.btn');
                    const originalText = submitBtn.textContent;
                    
                    submitBtn.textContent = 'Message envoyé !';
                    submitBtn.style.background = 'var(--success)';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '';
                        contactForm.reset();
                    }, 2000);
                } else {
                    alert('Veuillez remplir tous les champs.');
                }
            });
        }
    }
    
    // Menu mobile
    function initializeMobileMenu() {
        const mobileMenuButton = document.querySelector('.mobile-menu-button');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('active');
            });
        }
    }
    
    // Animation des cartes de projet avec directions variées
    function initializeProjectCardsAnimation() {
        const projectCards = document.querySelectorAll('.project-card');
        
        if (projectCards.length === 0) return;
        
        // Configuration de l'observer pour les cartes de projet
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    projectObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observer chaque carte de projet
        projectCards.forEach(card => {
            // Initialement, pause l'animation jusqu'à ce qu'elle soit visible
            card.style.animationPlayState = 'paused';
            projectObserver.observe(card);
        });
    }
    
    // Fonction pour ajouter des animations dynamiques supplémentaires
    function enhanceProjectCardsInteraction() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            // Améliorer l'interaction hover avec une transformation plus sophistiquée
            let isHovered = false;
            
            card.addEventListener('mouseenter', function() {
                if (!isHovered) {
                    isHovered = true;
                    this.style.transform = 'translateY(-8px) scale(1.02)';
                    this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
                    this.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                isHovered = false;
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
                this.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            });
            
            // Animation de rotation légère au focus pour l'accessibilité
            card.addEventListener('focus', function() {
                this.style.transform = 'translateY(-5px) rotate(0.5deg)';
            });
            
            card.addEventListener('blur', function() {
                this.style.transform = 'translateY(0) rotate(0deg)';
            });
        });
    }

    // Initialisation avec délais optimisés
    setTimeout(initializeAnimations, 50);
    setTimeout(initializeNavigation, 100);
    setTimeout(animateCounters, 200);
    setTimeout(animateProgressBars, 300);
    setTimeout(initializeNavbar, 100);
    setTimeout(initializeForm, 150);
    setTimeout(initializeMobileMenu, 50);
    setTimeout(initializeBlurEffect, 200);
    setTimeout(initializeHeroBackground, 300); // Ajout de l'arrière-plan animé
    setTimeout(initializeProjectCardsAnimation, 400); // Animation des cartes de projet
    setTimeout(enhanceProjectCardsInteraction, 500); // Interactions améliorées des cartes
    
    // Initialisation du menu burger mobile
    setTimeout(initializeMobileBurgerMenu, 100);
    
    // Nettoyage des will-change après les animations
    setTimeout(() => {
        const animatedElements = document.querySelectorAll('.animate-in');
        animatedElements.forEach(el => {
            if (el.style.willChange) {
                el.style.willChange = 'auto';
            }
        });
    }, 3000);
    
    // Fonction pour le menu burger mobile
    function initializeMobileBurgerMenu() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const body = document.body;
        
        if (!navToggle || !navMenu) return;
        
        // Toggle du menu
        navToggle.addEventListener('click', function() {
            const isActive = navToggle.classList.contains('active');
            
            if (isActive) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        // Fermer le menu quand on clique sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMenu();
            });
        });
        
        // Fermer le menu avec Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navToggle.classList.contains('active')) {
                closeMenu();
            }
        });
        
        // Fermer le menu si on clique sur l'overlay
        document.addEventListener('click', function(e) {
            if (body.classList.contains('menu-open') && 
                !navToggle.contains(e.target) && 
                !navMenu.contains(e.target)) {
                closeMenu();
            }
        });
        
        function openMenu() {
            navToggle.classList.add('active');
            navMenu.classList.add('active');
            body.classList.add('menu-open');
            navToggle.setAttribute('aria-expanded', 'true');
            body.style.overflow = 'hidden'; // Empêcher le scroll du body
        }
        
        function closeMenu() {
            navToggle.classList.remove('active');
            body.classList.remove('menu-open');
            
            // Animation de fermeture vers le haut
            navMenu.style.animation = 'slideUpPanel 0.5s cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards';
            
            // Supprimer l'overlay
            const overlay = document.querySelector('body::before');
            if (overlay) {
                overlay.style.animation = 'fadeOutOverlay 0.3s ease-out forwards';
            }
            
            setTimeout(() => {
                navMenu.classList.remove('active');
                navMenu.style.animation = '';
                navToggle.setAttribute('aria-expanded', 'false');
                body.style.overflow = ''; // Restaurer le scroll du body
            }, 500);
        }
        
        // Gestion du redimensionnement de la fenêtre
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && navToggle.classList.contains('active')) {
                closeMenu();
            }
        });
    }
});
