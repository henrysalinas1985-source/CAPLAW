/* ===== MAIN.JS ===== */
document.addEventListener('DOMContentLoaded', function() {

    /* --- Loader --- */
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', function() {
            setTimeout(function() { loader.classList.add('hidden'); }, 1600);
        });
        setTimeout(function() { loader.classList.add('hidden'); }, 3000);
    }

    /* --- Navbar Scroll --- */
    const navbar = document.getElementById('navbar');
    function handleNavScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleNavScroll);
    handleNavScroll();

    /* --- Mobile Nav Toggle --- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        navMenu.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* --- Active Nav Link on Scroll --- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    function updateActiveNav() {
        var scrollPos = window.scrollY + 150;
        sections.forEach(function(section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    /* --- Stats Counter Animation --- */
    var statsCounted = false;
    function animateCounters() {
        if (statsCounted) return;
        var statsSection = document.getElementById('stats');
        if (!statsSection) return;
        var rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            statsCounted = true;
            document.querySelectorAll('.stat-number').forEach(function(counter) {
                var target = parseInt(counter.getAttribute('data-target'));
                var duration = 2000;
                var start = 0;
                var startTime = null;
                function step(timestamp) {
                    if (!startTime) startTime = timestamp;
                    var progress = Math.min((timestamp - startTime) / duration, 1);
                    var eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.floor(eased * target);
                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        counter.textContent = target;
                    }
                }
                requestAnimationFrame(step);
            });
        }
    }
    window.addEventListener('scroll', animateCounters);
    animateCounters();

    /* --- Testimonials Slider --- */
    var currentSlide = 0;
    var track = document.getElementById('testimonialTrack');
    var dotsContainer = document.getElementById('testimonialDots');
    var prevBtn = document.getElementById('testPrev');
    var nextBtn = document.getElementById('testNext');
    if (track && dotsContainer) {
        var slides = track.querySelectorAll('.testimonial-card');
        var totalSlides = slides.length;
        for (var i = 0; i < totalSlides; i++) {
            var dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            (function(index) {
                dot.addEventListener('click', function() { goToSlide(index); });
            })(i);
            dotsContainer.appendChild(dot);
        }
        function goToSlide(index) {
            currentSlide = index;
            track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
            var dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach(function(d, idx) {
                d.classList.toggle('active', idx === currentSlide);
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                goToSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
            });
        }
        setInterval(function() {
            goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
        }, 6000);
    }

    /* --- FAQ Accordion --- */
    document.querySelectorAll('.faq-question').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var item = this.closest('.faq-item');
            var isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(function(faq) {
                faq.classList.remove('active');
            });
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* --- Contact Form --- */
    var contactForm = document.getElementById('contactForm');
    var formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var btn = contactForm.querySelector('button[type="submit"]');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            btn.disabled = true;
            setTimeout(function() {
                contactForm.style.display = 'none';
                formSuccess.classList.add('show');
            }, 1500);
        });
    }

    /* --- Smooth Scroll for anchor links --- */
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* --- Card Glow Effect --- */
    document.querySelectorAll('.service-card').forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var rect = card.getBoundingClientRect();
            var x = ((e.clientX - rect.left) / rect.width) * 100;
            var y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', x + '%');
            card.style.setProperty('--mouse-y', y + '%');
        });
    });

});
