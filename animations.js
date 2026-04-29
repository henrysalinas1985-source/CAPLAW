/* ===== SCROLL ANIMATIONS (Intersection Observer) ===== */
(function() {
    var observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    function handleIntersect(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }

    var observer = new IntersectionObserver(handleIntersect, observerOptions);

    document.addEventListener('DOMContentLoaded', function() {
        var elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(function(el) {
            observer.observe(el);
        });
    });

    /* --- Parallax on Hero shapes --- */
    var heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            var scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                var shapes = document.querySelectorAll('.floating-shape');
                shapes.forEach(function(shape, index) {
                    var speed = 0.02 + (index * 0.01);
                    shape.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
                });
            }
        });
    }

    /* --- Typing effect for hero (optional subtle) --- */
    document.addEventListener('DOMContentLoaded', function() {
        var heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(20px)';
            setTimeout(function() {
                heroTitle.style.transition = 'opacity 1s ease, transform 1s ease';
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 500);
        }

        var heroBadge = document.querySelector('.hero-badge');
        if (heroBadge) {
            heroBadge.style.opacity = '0';
            setTimeout(function() {
                heroBadge.style.transition = 'opacity 0.8s ease';
                heroBadge.style.opacity = '1';
            }, 300);
        }

        var heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) {
            heroSubtitle.style.opacity = '0';
            heroSubtitle.style.transform = 'translateY(15px)';
            setTimeout(function() {
                heroSubtitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                heroSubtitle.style.opacity = '1';
                heroSubtitle.style.transform = 'translateY(0)';
            }, 800);
        }

        var heroButtons = document.querySelector('.hero-buttons');
        if (heroButtons) {
            heroButtons.style.opacity = '0';
            heroButtons.style.transform = 'translateY(15px)';
            setTimeout(function() {
                heroButtons.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                heroButtons.style.opacity = '1';
                heroButtons.style.transform = 'translateY(0)';
            }, 1100);
        }

        var heroTrust = document.querySelector('.hero-trust');
        if (heroTrust) {
            heroTrust.style.opacity = '0';
            setTimeout(function() {
                heroTrust.style.transition = 'opacity 0.8s ease';
                heroTrust.style.opacity = '1';
            }, 1400);
        }
    });
})();
