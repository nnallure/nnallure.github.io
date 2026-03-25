document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

    const statNums = document.querySelectorAll('.hero-stat-num');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        statsAnimated = true;

        statNums.forEach(el => {
            const target = parseFloat(el.dataset.target);
            const isDecimal = el.dataset.decimal === 'true';
            const duration = 1200;
            const steps = 50;
            const inc = target / steps;
            let current = 0;
            let step = 0;

            const timer = setInterval(() => {
                step++;
                current += inc;
                if (step >= steps) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
            }, duration / steps);
        });
    }

    if (statNums.length > 0) {
        const statsContainer = statNums[0].closest('.hero-stats') || statNums[0].parentElement;
        const statsObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    statsObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsContainer);
    }

    document.querySelectorAll('.skill-cat, .cw-card, .interest-card, .award-card, .cert-card, .leadership-card, .edu-card, .project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    document.querySelectorAll('.section-title, .skills-section-title').forEach(title => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    title.style.animation = 'slideInLeft 0.6s ease forwards';
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        observer.observe(title);
    });

    document.querySelectorAll('.section-divider').forEach(divider => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    divider.style.animation = 'growWidth 0.8s ease forwards';
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        observer.observe(divider);
    });

    document.querySelectorAll('.skill-pill, .tag').forEach((pill, i) => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    pill.style.animation = `popIn 0.3s ease ${(i % 8) * 0.05}s forwards`;
                    pill.style.opacity = '0';
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });
        observer.observe(pill);
    });
});

function toggleExperiences() {
    const hiddenItems = document.querySelectorAll('.timeline-item.hidden-exp');
    const btn = document.getElementById('expToggle');
    const isShowing = hiddenItems[0] && hiddenItems[0].classList.contains('show');

    hiddenItems.forEach((item, i) => {
        if (isShowing) {
            item.classList.remove('show');
            item.classList.remove('visible');
        } else {
            item.classList.add('show');
            setTimeout(() => item.classList.add('visible'), i * 80);
        }
    });

    if (isShowing) {
        btn.innerHTML = '<i class="fas fa-chevron-down"></i> Show More Experiences';
        const timelineTop = document.querySelector('.timeline').getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: timelineTop, behavior: 'smooth' });
    } else {
        btn.innerHTML = '<i class="fas fa-chevron-up"></i> Show Less Experiences';
    }
}
