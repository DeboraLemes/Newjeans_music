// Função para scroll suave ao clicar nos links de navegação
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();  // Evitar o comportamento padrão do link
        const targetId = this.getAttribute('href').substring(1);  // Obtém o id do destino
        const targetElement = document.getElementById(targetId);
        
        // Realiza o scroll suave até a seção
        window.scrollTo({
            top: targetElement.offsetTop - 50,  // Ajusta a posição para não ficar embaixo do cabeçalho
            behavior: 'smooth'
        });
    });
});

// Função para mostrar o botão de "voltar ao topo" quando o usuário rola para baixo
const scrollToTopButton = document.createElement('button');
scrollToTopButton.innerHTML = '↑';
scrollToTopButton.id = 'scroll-to-top';
document.body.appendChild(scrollToTopButton);

// Mostrar/Esconder o botão de "voltar ao topo"
window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        scrollToTopButton.style.display = 'block';
    } else {
        scrollToTopButton.style.display = 'none';
    }
});

// Função para rolar suavemente até o topo da página ao clicar no botão
scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Controle de reprodução de música (simulação)
const musicLinks = document.querySelectorAll('#musicas ul li a');
let currentAudio = null;

musicLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const musicUrl = this.getAttribute('href');
        const musicTitle = this.innerText;

        // Se uma música já está tocando, pare ela antes de começar a nova
        if (currentAudio && !currentAudio.paused) {
            currentAudio.pause();
        }

        // Reproduzir a nova música
        currentAudio = new Audio(musicUrl);
        currentAudio.play();

        // Exibir uma mensagem de "tocando" com o nome da música
        alert(`Agora tocando: ${musicTitle}`);
    });
});

// Efeitos de animação ao rolar para a seção
const sections = document.querySelectorAll('section');

const revealSection = () => {
    const windowHeight = window.innerHeight;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < windowHeight * 0.8) {
            section.classList.add('reveal');
