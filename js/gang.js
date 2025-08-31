// gang.js - JavaScript específico para la página G.A.N.G

document.addEventListener('DOMContentLoaded', function () {
    // Animación de escritura para el título G.A.N.G
    const gangTitle = document.querySelector('.gang-title');
    if (gangTitle) {
        const originalText = gangTitle.textContent;
        gangTitle.textContent = '';

        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                gangTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };

        typeWriter();
    }

    // Efecto parallax en el hero
    const hero = document.querySelector('.gang-hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.backgroundPosition = `0px ${rate}px`;
        });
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

    // Interacción para el formulario
    const joinForm = document.querySelector('.join-form form');
    if (joinForm) {
        joinForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Aquí iría la lógica para enviar el formulario
            alert('¡Gracias por tu interés! Nos pondremos en contacto contigo pronto.');
            joinForm.reset();
        });
    }
});