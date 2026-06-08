document.addEventListener("DOMContentLoaded", function () {
    
    // Seleciona todas as seções que devem animar ao rolar
    const animatedElements = document.querySelectorAll('.scroll-animate');

    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.85; // Ponto da tela onde a animação ativa

        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            // Se o elemento chegou na linha de ativação, adiciona a classe 'active' do CSS
            if (elementTop < triggerBottom) {
                element.addClass;
                element.classList.add('active');
            }
        });
    }

    // Executa uma vez ao carregar para o caso de elementos já estarem visíveis
    checkScroll();

    // Ouve o evento de rolagem da página
    window.addEventListener('scroll', checkScroll);
});
