// Seleciona os elementos da página
const btnLer = document.getElementById('btn-ler');
const btnPausar = document.getElementById('btn-pausar');
const btnParar = document.getElementById('btn-parar');
const conteudo = document.getElementById('conteudo-principal');

// Inicializa a API de síntese de voz do navegador
const sintese = window.speechSynthesis;
let falaAtual = null;

// Função para atualizar o estado dos botões
function atualizarBotoes(lendo, pausado = false) {
    btnLer.disabled = lendo && !pausado;
    btnPausar.disabled = !lendo || pausado;
    btnParar.disabled = !lendo;
}

// Evento: Iniciar ou Retomar Leitura
btnLer.addEventListener('click', () => {
    // Se estiver pausado, apenas retoma
    if (sintese.paused) {
        sintese.resume();
        atualizarBotoes(true, false);
        return;
    }

    // Cancela qualquer leitura anterior para evitar sobreposição
    sintese.cancel();

    // Captura todo o texto dentro da tag <main>
    const textoParaLer = conteudo.innerText;
    falaAtual = new SpeechSynthesisUtterance(textoParaLer);

    // Configura o idioma para Português do Brasil
    falaAtual.lang = 'pt-BR';
    falaAtual.rate = 1.0; // Velocidade normal (pode variar de 0.5 a 2.0)
    falaAtual.pitch = 1.0; // Tom de voz normal

    // Quando a leitura terminar naturalmente
    falaAtual.onend = () => {
        atualizarBotoes(false);
    };

    // Inicia a fala
    sintese.speak(falaAtual);
    atualizarBotoes(true, false);
});

// Evento: Pausar Leitura
btnPausar.addEventListener('click', () => {
    if (sintese.speaking && !sintese.paused) {
        sintese.pause();
        atualizarBotoes(true, true);
    }
});

// Evento: Parar Leitura completamente
btnParar.addEventListener('click', () => {
    sintese.cancel();
    atualizarBotoes(false);
});

// Garante que o áudio pare se o usuário fechar ou recarregar a página
window.addEventListener('beforeunload', () => {
    sintese.cancel();
});