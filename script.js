// ============================
// 💕 CONTADOR DE DIAS JUNTOS 💕
// ============================

function atualizarContador() {
    const dataInicio = new Date("2025-04-19");
    const hoje = new Date();

    const diffTime = Math.abs(hoje - dataInicio);
    const dias = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const contador = document.getElementById("contador");
    contador.innerHTML = `Estamos juntos há <span class="heart">❤</span> ${dias} dias <span class="heart">❤</span>`;
}

// ============================
// 🌸 ANIMAÇÃO DA TIMELINE 🌸
// ============================

function mostrarItens() {
    const items = document.querySelectorAll('.timeline-item');
    const windowHeight = window.innerHeight;

    items.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < windowHeight - 100) {
            item.classList.add('show');
        }
    });
}

window.addEventListener('scroll', mostrarItens);
window.addEventListener('load', () => {
    atualizarContador();
    mostrarItens();
});

// ============================
// 🎶 CONTROLE DA MÚSICA 🎶
// ============================

const playButton = document.getElementById("playButton");
const musica = document.getElementById("musica");

if (playButton && musica) {
    musica.volume = 0.3;
    playButton.addEventListener("click", () => {
        if (musica.paused) {
            musica.play();
            playButton.textContent = "⏸️ Pausar música 💕";
        } else {
            musica.pause();
            playButton.textContent = "🎶 Tocar nossa música 💖";
        }
    });
}
