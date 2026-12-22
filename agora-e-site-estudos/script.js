const imagem = document.querySelector('.imagem-3d');

window.addEventListener('scroll', () => {
    // Pega o quanto a página já rolou para baixo (em pixels)
    const scrollAtual = window.scrollY;

    // Calcula os ângulos (dividir por um número maior deixa o giro mais lento)
    const giroY = scrollAtual * 0.15; 
    const giroX = scrollAtual * 0.05;

    // Aplica o efeito 3D na imagem
    imagem.style.transform = `rotateY(${giroY}deg) rotateX(${giroX}deg)`;
});
