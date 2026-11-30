// Configurações principais do jogo MateGiz
const META_PONTOS = 100;
const TOTAL_RODADAS = 10;

// Estado atual da partida
let rodadaAtual = 1;
let pontosJogador = 0;
let pontosOponente = 0;
let contaSelecionadaId = null;
let paresResolvidosNaRodada = 0;
let jogoEncerrado = false;
let pausadoParaLousa = false;
let tempoInicioPartida = Date.now();

// Controle do oponente automático e animação da lousa
let intervaloOponente = null;
let tempoDecorridoOponente = 0;
let tempoLimiteOponente = 16000;
let intervaloEscritaGiz = null;

// Lista com os pares de contas e resultados da rodada atual
let desafiosDaRodada = [];

// Elementos da tela
const elIndicadorRodada = document.getElementById("indicador-rodada");
const elPontosJogador = document.getElementById("pontos-jogador");
const elPontosOponente = document.getElementById("pontos-oponente");
const elStatusOponente = document.getElementById("status-oponente");
const elBarraTempoOponente = document.getElementById("barra-tempo-oponente");
const elGradeContas = document.getElementById("grade-contas");
const elGradeResultados = document.getElementById("grade-resultados");
const elPainelLousa = document.getElementById("painel-lousa");
const elTextoExplicacaoGiz = document.getElementById("texto-explicacao-giz");
const elFeedbackAcerto = document.getElementById("feedback-acerto");
const elTelaFinal = document.getElementById("tela-final");
const elTituloFinal = document.getElementById("titulo-final");
const elResumoFinal = document.getElementById("resumo-final");
const elFinalJogador = document.getElementById("final-jogador");
const elFinalOponente = document.getElementById("final-oponente");

// Botões
const btnTema = document.getElementById("btn-tema");
const btnTelaCheia = document.getElementById("btn-tela-cheia");
const btnEntendiGiz = document.getElementById("btn-entendi-giz");
const btnJogarNovamente = document.getElementById("btn-jogar-novamente");

// --- COMUNICAÇÃO COM O PORTAL (CONTRATO VRGAME) ---

function avisarPortalPronto() {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
}

function avisarPortalTamanho() {
  const alturaAtual = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: alturaAtual }, "*");
}

function avisarPortalFimDeJogo() {
  const tempoTotalMs = Date.now() - tempoInicioPartida;
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontosJogador,
      maxScore: META_PONTOS,
      timeMs: tempoTotalMs,
      detail: { jogo: "mategiz" }
    },
    "*"
  );
}

// Escuta comandos vindos do portal (tema e tela cheia)
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const temaRecebido = dados.theme === "light" || dados.theme === "claro" ? "claro" : "escuro";
    aplicarTema(temaRecebido);
  }

  if (dados.type === "vrgame:fullscreen") {
    alternarTelaCheia();
  }
});

window.addEventListener("resize", avisarPortalTamanho);

// --- TEMA CLARO / ESCURO E TELA CHEIA ---

function aplicarTema(novoTema) {
  document.documentElement.setAttribute("data-theme", novoTema);
  avisarPortalTamanho();
}