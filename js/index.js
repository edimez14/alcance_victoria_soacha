// JavaScript específico para index.html - index.js

document.addEventListener('DOMContentLoaded', function () {
    // Slider del Hero
    const sliderContainer = document.querySelector('.slider-container');
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevButton = document.querySelector('.slider-prev');
    const nextButton = document.querySelector('.slider-next');

    let currentSlide = 0;
    let slideInterval;

    // Crear dots para el slider
    function createDots() {
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
    }

    // Ir a un slide específico
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        document.querySelectorAll('.dot')[currentSlide].classList.remove('active');

        currentSlide = index;
        if (currentSlide < 0) currentSlide = slides.length - 1;
        if (currentSlide >= slides.length) currentSlide = 0;

        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.dot')[currentSlide].classList.add('active');

        // Reiniciar el intervalo
        clearInterval(slideInterval);
        startSlideInterval();
    }

    // Slide siguiente
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // Slide anterior
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // Iniciar intervalo automático
    function startSlideInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // Inicializar el slider
    function initSlider() {
        if (slides.length > 0) {
            createDots();

            // Event listeners para los botones
            if (nextButton) nextButton.addEventListener('click', nextSlide);
            if (prevButton) prevButton.addEventListener('click', prevSlide);

            // Iniciar intervalo automático
            startSlideInterval();

            // Pausar el slider al pasar el mouse
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });

            // Reanudar el slider al quitar el mouse
            sliderContainer.addEventListener('mouseleave', startSlideInterval);
        }
    }

    initSlider();

    // Animación de contadores de estadísticas
    const counters = document.querySelectorAll('.stat h3');
    const speed = 200;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const count = +counter.innerText;
            const increment = Math.ceil(target / speed);

            if (count < target) {
                counter.innerText = Math.min(count + increment, target);
                setTimeout(() => animateCounters(), 1);
            }
        });
    }

    // Iniciar animación cuando los contadores son visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Animación de elementos al hacer scroll
    const animatedElements = document.querySelectorAll('.fade-in');

    function checkScroll() {
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition) {
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Inicializar elementos animados
    animatedElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Verificar scroll al cargar y al hacer scroll
    window.addEventListener('load', checkScroll);
    window.addEventListener('scroll', checkScroll);

    // Efecto de parallax en el hero
    function parallaxEffect() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.slide-content');

        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }

    window.addEventListener('scroll', parallaxEffect);
});