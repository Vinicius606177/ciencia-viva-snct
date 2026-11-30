/* ===================================================================
   LABORATÓRIO DE DESCOBERTAS — quiz.js
   Este arquivo tem 3 partes:
     1. DADOS      -> perguntas, áreas, fotos e cientistas (é aqui que você edita)
     2. PONTUAÇÃO  -> funções que só calculam (não mexem na tela nem nas cores)
     3. TELAS      -> perguntas, identidade visual, som e resultado (só lê a pontuação)
   =================================================================== */

/* ============ 1. DADOS ============ */

// As três áreas. As chaves ("humanas", "exatas", "bio") são usadas em todo o arquivo.
const AREAS = {
  humanas: {
    nome: "Ciências Humanas",
    texto: "As ciências humanas investigam pessoas, culturas e sociedades: como vivemos juntos, como as histórias se constroem e por que grupos agem como agem."
  },
  exatas: {
    nome: "Ciências Exatas",
    texto: "As ciências exatas e da tecnologia buscam padrões, regras e soluções: matemática, física e computação ajudam a explicar o mundo e a criar inovações."
  },
  bio: {
    nome: "Ciências Biológicas",
    texto: "As ciências biológicas estudam a vida e o ambiente: organismos, saúde, ecossistemas e as relações entre os seres vivos e a natureza."
  }
};
const LISTA_AREAS = ["humanas", "exatas", "bio"];

// Se a diferença entre duas áreas for de até 5 pontos percentuais, o resultado é "afinidade compartilhada".
const MARGEM_EMPATE = 5;

// COMO EDITAR AS PERGUNTAS:
// Cada alternativa tem: texto (o que aparece), tag (frase curta usada no resultado) e
// pontos (quantos pontos dá para cada área). Cada alternativa pontua só na área a que pertence (3 pontos).
// Evite pontos "cruzados" (ex.: uma resposta de tecnologia dando ponto para Biológicas): eles
// faziam a identidade visual de outra área aparecer sem que o visitante tivesse escolhido nada dela.
// Exemplo: { texto: "...", tag: "...", pontos: { bio: 3 } }
const PERGUNTAS = [
  { estilo: "Imaginação e investigação", texto: "Você ganhou um dia livre dentro de um museu de ciências. Por onde começa?", alternativas: [
    { texto: "Pelo jardim e pelos aquários, para ver a vida de perto", tag: "observar a natureza", pontos: { bio: 3 } },
    { texto: "Pelo arquivo de cartas, fotos e histórias de pessoas", tag: "ouvir histórias e contextos", pontos: { humanas: 3 } },
    { texto: "Pela sala de máquinas, relógios e experimentos", tag: "entender como as coisas funcionam", pontos: { exatas: 3 } } ] },
  { estilo: "Imaginação e investigação", texto: "Um mistério apareceu no seu bairro. Qual deles despertaria mais a sua curiosidade?", alternativas: [
    { texto: "Por que os vizinhos deixaram de se encontrar na praça?", tag: "compreender comportamentos", pontos: { humanas: 3 } },
    { texto: "Por que as plantas da praça estão murchando?", tag: "investigar seres vivos", pontos: { bio: 3 } },
    { texto: "Existe um padrão escondido nos horários dos ônibus?", tag: "buscar padrões", pontos: { exatas: 3 } } ] },
  { estilo: "Preferências e interesses", texto: "Qual destes assuntos você teria mais vontade de estudar por conta própria?", alternativas: [
    { texto: "Como os computadores e a matemática por trás deles funcionam", tag: "tecnologia e lógica", pontos: { exatas: 3 } },
    { texto: "Como os seres vivos se adaptam aos lugares onde vivem", tag: "vida e adaptação", pontos: { bio: 3 } },
    { texto: "Como as sociedades mudam ao longo do tempo", tag: "mudanças na sociedade", pontos: { humanas: 3 } } ] },
  { estilo: "Desafios e escolhas", texto: "Você recebeu um problema interessante para resolver. Qual seria sua primeira atitude?", alternativas: [
    { texto: "Observar o ambiente e coletar exemplos", tag: "observar e coletar exemplos", pontos: { bio: 3 } },
    { texto: "Perguntar a quem vive o problema todos os dias", tag: "ouvir quem vive o problema", pontos: { humanas: 3 } },
    { texto: "Dividir em partes e procurar a regra que se repete", tag: "resolver com lógica", pontos: { exatas: 3 } } ] },
  { estilo: "Preferências e interesses", texto: "Qual manchete faria você parar tudo para ler?", alternativas: [
    { texto: "Pesquisa mostra como uma comunidade preserva sua história", tag: "memória e comunidade", pontos: { humanas: 3 } },
    { texto: "Cientistas descobrem uma nova espécie", tag: "descobertas sobre a vida", pontos: { bio: 3 } },
    { texto: "Novo método deixa os cálculos de um computador muito mais rápidos", tag: "inovação e tecnologia", pontos: { exatas: 3 } } ] },
  { estilo: "Imaginação e investigação", texto: "Você ganhou um superpoder científico por um dia. Qual escolheria?", alternativas: [
    { texto: "Enxergar o padrão escondido em qualquer coisa", tag: "enxergar padrões", pontos: { exatas: 3 } },
    { texto: "Entender a linguagem de plantas e animais", tag: "entender a natureza", pontos: { bio: 3 } },
    { texto: "Saber por que cada pessoa pensa como pensa", tag: "entender as pessoas", pontos: { humanas: 3 } } ] },
  { estilo: "Preferências e interesses", texto: "É um dia de chuva e você pode escolher só uma atividade. Qual?", alternativas: [
    { texto: "Assistir a um documentário sobre oceanos e florestas", tag: "curiosidade pela natureza", pontos: { bio: 3 } },
    { texto: "Montar um quebra-cabeça ou jogar um jogo de estratégia", tag: "gosto por desafios lógicos", pontos: { exatas: 3 } },
    { texto: "Ler uma boa história ou ouvir relatos de família", tag: "gosto por histórias", pontos: { humanas: 3 } } ] },
  { estilo: "Desafios e escolhas", texto: "Em um trabalho em grupo, qual papel você assume com mais naturalidade?", alternativas: [
    { texto: "Escuto todo mundo e conecto as ideias", tag: "conectar pessoas e ideias", pontos: { humanas: 3 } },
    { texto: "Organizo o passo a passo e resolvo o que trava", tag: "organizar e resolver", pontos: { exatas: 3 } },
    { texto: "Sugiro sair da teoria e observar de perto", tag: "ir a campo", pontos: { bio: 3 } } ] },
  { estilo: "Imaginação e investigação", texto: "Você chega sozinha(o) a uma ilha desconhecida. O que faz primeiro?", alternativas: [
    { texto: "Mapeio o terreno e meço distâncias", tag: "mapear e medir", pontos: { exatas: 3 } },
    { texto: "Procuro sinais de quem já viveu ali e suas histórias", tag: "investigar histórias", pontos: { humanas: 3 } },
    { texto: "Exploro a fauna e a flora para entender o lugar", tag: "explorar a vida", pontos: { bio: 3 } } ] },
  { estilo: "Desafios e escolhas", texto: "Sua escola vai apresentar um projeto na SNCT. Qual você proporia?", alternativas: [
    { texto: "Um documentário com as histórias da comunidade", tag: "contar histórias da comunidade", pontos: { humanas: 3 } },
    { texto: "Um aplicativo ou robô que resolve um problema real", tag: "criar soluções tecnológicas", pontos: { exatas: 3 } },
    { texto: "Uma horta para observar plantas e pequenos animais do bairro", tag: "cuidar e observar a vida", pontos: { bio: 3 } } ] }
];

// CIENTISTAS DO NORDESTE: vêm sozinhas da lista "cientistas" do main.js.
// O campo "tema" de lá vira uma das áreas do quiz assim:
const TEMA_PARA_AREA = { vida: "bio", humanas: "humanas", exatas: "exatas", tec: "exatas" };

// PESQUISADORAS DE FLORIANO
// Modelo para cada uma:
//   { nome: "", area: "humanas",   // "humanas", "exatas" ou "bio". Com área, ela aparece no resultado dessa área;
//     atuacao: "", resumo: "",     // deixe area "" enquanto a área não for confirmada: ela aparece no bloco "Pesquisadoras de Floriano".
//     foto: "arquivo.jpg", link: "floriano.html" }
// ATENÇÃO: os nomes abaixo vieram só dos nomes dos arquivos de foto (Ana Valeria.jpg e Idalina.jpg).
// Falta confirmar grafia completa, área de atuação, instituição e texto, e não foi escrito nada além disso.
const PESQUISADORAS_FLORIANO = [
  { nome: "Ana Valeria", area: "", atuacao: "", resumo: "", foto: "Ana Valeria.jpg", link: "floriano.html" },
  { nome: "Idalina",     area: "", atuacao: "", resumo: "", foto: "Idalina.jpg",     link: "floriano.html" }
];

// FOTOS DAS CIENTISTAS DO NORDESTE: a lista "cientistas" (main.js) ainda tem foto vazia,
// então o quiz liga cada nome ao arquivo da foto aqui. Chave = nome exato em main.js.
//   foco: parte da foto que fica visível no recorte (x% y%); zoom: aproxima o rosto (opcional).
const FOTOS_CIENTISTAS = {
  "Aldina Maria Prado Barral": { arquivo: "Aldina Maria Prado.jpg", foco: "50% 25%" },
  "Vívian Matias dos Santos":  { arquivo: "Vivian.jpg",             foco: "50% 30%" },
  "Maiara Bezerra Ramos":      { arquivo: "Maiara Bezerra.jpg",     foco: "50% 28%" },
  "Thais Vasconcelos Batista": { arquivo: "Thais Vasconcelos.jpg",  foco: "52% 20%", zoom: 2.1 },
  "Flora Souza Bacelar":       { arquivo: "Flora.jpg",              foco: "50% 25%" }
};

// Cores do gráfico (as mesmas das identidades visuais em quiz.css).
const COR_AREAS = { humanas: "#8E2740", exatas: "#3A34A8", bio: "#0E7360" };

// ÁUDIO: trilha = "musica ambiente.wav" (loop) e efeito = "acerto.wav" (toca ao confirmar cada resposta e na revelação do resultado).
// Os arquivos originais não são alterados: o volume é ajustado aqui.
const VOLUME_INICIAL_MUSICA = 40;   // 0 a 100 (posição inicial do controle)
const VOLUME_EFEITO = 0.6;          // 0 a 1


/* ============ 2. PONTUAÇÃO (só cálculo) ============ */

// Soma os pontos de todas as respostas dadas.
// "respostas" é uma lista: respostas[0] = alternativa escolhida na pergunta 1 (0, 1 ou 2), e assim por diante.
// Ao mudar uma resposta, basta chamar de novo: o total é sempre recalculado do zero.
function somarPontos(respostas) {
  const pontos = { humanas: 0, exatas: 0, bio: 0 };
  respostas.forEach((escolha, i) => {
    if (escolha === undefined) return;                       // pergunta ainda sem resposta
    const dados = PERGUNTAS[i].alternativas[escolha].pontos;
    LISTA_AREAS.forEach((area) => { pontos[area] += dados[area] || 0; });
  });
  return pontos;
}

// Transforma pontos em porcentagens inteiras que somam exatamente 100.
// (Arredondar cada uma separadamente poderia dar 99 ou 101, então distribuímos o que sobra
// para as áreas com maior parte decimal.)
function calcularPorcentagens(pontos) {
  const total = pontos.humanas + pontos.exatas + pontos.bio;
  const pct = { humanas: 0, exatas: 0, bio: 0 };
  if (total === 0) return pct;
  const decimais = [];
  let somaInteiros = 0;
  LISTA_AREAS.forEach((area) => {
    const valor = (pontos[area] / total) * 100;
    pct[area] = Math.floor(valor);
    somaInteiros += pct[area];
    decimais.push({ area, resto: valor - pct[area] });
  });
  decimais.sort((a, b) => b.resto - a.resto);
  for (let k = 0; k < 100 - somaInteiros; k++) pct[decimais[k].area]++;
  return pct;
}

// Resultado final. "destaque" é a lista de áreas em destaque:
//  - 1 área  -> afinidade predominante;
//  - 2 ou 3  -> afinidade compartilhada (diferença de até MARGEM_EMPATE pontos percentuais da líder).
// Nenhuma área é escolhida por sorteio nem pela ordem das respostas.
function analisar(respostas) {
  const pontos = somarPontos(respostas);
  const total = pontos.humanas + pontos.exatas + pontos.bio;
  const maior = Math.max(pontos.humanas, pontos.exatas, pontos.bio);
  const destaque = LISTA_AREAS.filter((a) => total > 0 && ((maior - pontos[a]) / total) * 100 <= MARGEM_EMPATE);
  return { pontos, porcentagens: calcularPorcentagens(pontos), destaque, compartilhado: destaque.length > 1 };
}

// Frases curtas (tags) das alternativas escolhidas que pertencem às áreas em destaque.
function tagsDoResultado(respostas, areas) {
  const tags = [];
  respostas.forEach((escolha, i) => {
    if (escolha === undefined) return;
    const alt = PERGUNTAS[i].alternativas[escolha];
    const principal = LISTA_AREAS.slice().sort((a, b) => (alt.pontos[b] || 0) - (alt.pontos[a] || 0))[0];
    if (areas.includes(principal) && !tags.includes(alt.tag)) tags.push(alt.tag);
  });
  return tags;
}

// Permite testar a pontuação no Node, sem navegador (não afeta o site).
if (typeof module !== "undefined") {
  module.exports = { PERGUNTAS, AREAS, LISTA_AREAS, somarPontos, calcularPorcentagens, analisar, tagsDoResultado };
}


/* ============ 3. TELAS ============ */
if (typeof document !== "undefined") {
  const el = (id) => document.getElementById(id);
  const raiz = document.querySelector(".quiz");
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let perguntaAtual = 0;   // número da pergunta na tela (começa em 0)
  let respostas = [];      // alternativa escolhida em cada pergunta
  let temporizador = null; // espera da tela de transição

  const LETRAS = ["A", "B", "C", "D"];
  const anunciar = (texto) => { el("aviso").textContent = texto; };

  // Mostra uma tela e esconde as outras. O foco vai para o título (ajuda teclado e leitores de tela).
  // "direcao" ("frente" ou "tras") só escolhe a animação de entrada.
  function mostrarTela(idTela, idFoco, direcao) {
    ["tela-inicio", "tela-pergunta", "tela-analise", "tela-resultado"].forEach((id) => {
      el(id).hidden = id !== idTela;
      el(id).classList.remove("entra-frente", "entra-tras");
    });
    if (direcao) { void el(idTela).offsetWidth; el(idTela).classList.add(direcao === "tras" ? "entra-tras" : "entra-frente"); }
    el(idFoco).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ----- Identidade visual (só LÊ a pontuação; nunca altera) ----- */
  // Começa neutra (antes de qualquer resposta). A partir da 1ª resposta a cor da área líder já entra,
  // mas aos poucos: a força da cor cresce com o número de respostas dadas (35% com 1 resposta, 100% com 8+),
  // então uma única resposta não decide tudo e as respostas seguintes podem mudar a tendência.
  function aplicarTema(final) {
    const dadas = respostas.filter((r) => r !== undefined).length;
    const r = analisar(respostas);
    const op = { humanas: 0, exatas: 0, bio: 0 };
    let area = "neutro";
    if (dadas >= 1 && r.destaque.length > 0) {
      const andamento = final ? 1 : Math.min(1, 0.35 + 0.65 * (dadas - 1) / 7);
      r.destaque.forEach((a) => {
        const vantagem = final ? 1 : Math.max(0, Math.min(1, (r.porcentagens[a] - 34) / 40));
        op[a] = r.compartilhado ? andamento * 0.65 : andamento * vantagem;
      });
      if (!r.compartilhado) area = r.destaque[0];
    }
    raiz.dataset.area = area;
    raiz.style.setProperty("--o-h", op.humanas.toFixed(2));
    raiz.style.setProperty("--o-e", op.exatas.toFixed(2));
    raiz.style.setProperty("--o-b", op.bio.toFixed(2));
  }

  /* ----- Perguntas ----- */
  // Uma pergunta só pode ser aberta pela barra se todas as anteriores já foram respondidas.
  const alcance = () => { const i = PERGUNTAS.findIndex((_, k) => respostas[k] === undefined); return i === -1 ? PERGUNTAS.length - 1 : i; };

  function desenharProgresso() {
    const max = alcance();
    el("progresso").innerHTML = PERGUNTAS.map((_, i) => {
      const feita = respostas[i] !== undefined;
      const rotulo = i > max ? `Pergunta ${i + 1}, bloqueada até responder as anteriores` : `Ir para a pergunta ${i + 1}${feita ? ", respondida" : ""}`;
      return `<li><button type="button" class="seg${feita ? " feita" : ""}" data-i="${i}" aria-label="${rotulo}"${i === perguntaAtual ? ' aria-current="step"' : ""}${i > max ? " disabled" : ""}></button></li>`;
    }).join("");
  }

  function mostrarPergunta(direcao) {
    const pergunta = PERGUNTAS[perguntaAtual];
    const total = PERGUNTAS.length;
    el("numero-pergunta").textContent = `Pergunta ${perguntaAtual + 1} de ${total} · ${pergunta.estilo}`;
    el("texto-pergunta").textContent = pergunta.texto;
    el("lista-alternativas").innerHTML = pergunta.alternativas.map((alt, j) =>
      `<label class="alternativa"><input type="radio" name="alternativa" value="${j}"${respostas[perguntaAtual] === j ? " checked" : ""}><span class="letra" aria-hidden="true">${LETRAS[j]}</span><span>${alt.texto}</span></label>`
    ).join("");
    el("btn-avancar").disabled = respostas[perguntaAtual] === undefined;
    el("btn-avancar").textContent = perguntaAtual === total - 1 ? "Ver resultado" : "Próxima";
    el("btn-voltar").textContent = perguntaAtual === 0 ? "Voltar ao início" : "Voltar";
    desenharProgresso();
    aplicarTema(false);
    mostrarTela("tela-pergunta", "texto-pergunta", direcao);
  }

  // Ao escolher uma alternativa, guarda a escolha (se já havia uma, ela é substituída).
  el("lista-alternativas").addEventListener("change", (evento) => {
    respostas[perguntaAtual] = Number(evento.target.value);
    el("btn-avancar").disabled = false;
    desenharProgresso();
    aplicarTema(false);
  });

  el("form-pergunta").addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (respostas[perguntaAtual] === undefined) return;
    if (perguntaAtual < PERGUNTAS.length - 1) { tocarEfeito(); perguntaAtual++; mostrarPergunta("frente"); }
    else irParaResultado();   // na última pergunta o som toca só na revelação do resultado (evita som duplicado)
  });

  el("btn-voltar").addEventListener("click", () => {
    if (perguntaAtual === 0) { mostrarTela("tela-inicio", "titulo-inicio", "tras"); return; }
    perguntaAtual--; mostrarPergunta("tras");
  });

  el("progresso").addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-i]");
    if (!botao || botao.disabled) return;
    const destino = Number(botao.dataset.i);
    if (destino === perguntaAtual) return;
    const direcao = destino < perguntaAtual ? "tras" : "frente";
    perguntaAtual = destino; mostrarPergunta(direcao);
  });

  el("btn-comecar").addEventListener("click", () => {
    perguntaAtual = 0; mostrarPergunta("frente");
    efeito.load();     // já carrega o efeito para o 1º clique em "Próxima" não atrasar
    iniciarMusica();   // primeira interação do visitante: a trilha só começa aqui
  });

  /* ----- Som ----- */
  const musica = el("audio-musica");
  const efeito = el("audio-efeito");
  const botaoMusica = el("btn-musica");
  const botaoMudo = el("btn-mudo");
  const controleVolume = el("volume");
  let musicaLigada = false;
  let mudo = false;
  let jaIniciou = false;
  let idFade = null;

  musica.volume = VOLUME_INICIAL_MUSICA / 100;
  controleVolume.value = VOLUME_INICIAL_MUSICA;

  // Sobe ou desce o volume suavemente (evita "cortes" bruscos ao pausar).
  function fade(alvo, ms, aoTerminar) {
    clearInterval(idFade);
    const inicio = musica.volume, t0 = performance.now();
    if (reduzMovimento || ms <= 0) { musica.volume = alvo; if (aoTerminar) aoTerminar(); return; }
    idFade = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      musica.volume = inicio + (alvo - inicio) * k;
      if (k >= 1) { clearInterval(idFade); if (aoTerminar) aoTerminar(); }
    }, 40);
  }

  function atualizarBotoesSom() {
    botaoMusica.setAttribute("aria-pressed", String(musicaLigada));
    botaoMusica.setAttribute("aria-label", musicaLigada ? "Pausar trilha sonora" : "Tocar trilha sonora");
    botaoMusica.querySelector(".som-txt").textContent = musicaLigada ? "Pausar" : "Tocar música";
    botaoMudo.setAttribute("aria-pressed", String(mudo));
    botaoMudo.setAttribute("aria-label", mudo ? "Reativar os sons" : "Silenciar todos os sons");
    botaoMudo.querySelector(".som-txt").textContent = mudo ? "Sem som" : "Silenciar";
  }

  function iniciarMusica() {
    if (jaIniciou) return;   // depois da primeira vez, quem decide é o visitante
    jaIniciou = true;
    tocarMusica();
  }

  function tocarMusica() {
    const alvo = controleVolume.value / 100;
    musica.volume = 0;
    const promessa = musica.play();
    (promessa || Promise.resolve()).then(() => {
      musicaLigada = true; atualizarBotoesSom(); fade(alvo, 1200);
    }).catch(() => {
      musicaLigada = false; atualizarBotoesSom();
      anunciar("Não foi possível tocar a trilha sonora. Use o botão de música para tentar de novo.");
    });
  }

  function pausarMusica() {
    musicaLigada = false; atualizarBotoesSom();
    fade(0, 500, () => musica.pause());
  }

  botaoMusica.addEventListener("click", () => { jaIniciou = true; musicaLigada ? pausarMusica() : tocarMusica(); });
  botaoMudo.addEventListener("click", () => {
    mudo = !mudo; musica.muted = mudo; efeito.muted = mudo; atualizarBotoesSom();
    anunciar(mudo ? "Sons silenciados" : "Sons reativados");
  });
  controleVolume.addEventListener("input", () => { clearInterval(idFade); musica.volume = controleVolume.value / 100; });
  [musica, efeito].forEach((a) => a.addEventListener("error", () => anunciar("Um arquivo de áudio não pôde ser carregado. O quiz continua funcionando sem som.")));
  atualizarBotoesSom();

  // Efeito sonoro: toca ao confirmar uma resposta (botão "Próxima") e na revelação do resultado.
  // Reinicia sempre do começo, então cliques rápidos não empilham sons.
  function tocarEfeito() {
    if (mudo) return;
    efeito.currentTime = 0; efeito.volume = VOLUME_EFEITO;
    const p = efeito.play(); if (p) p.catch(() => {});
  }

  /* ----- Resultado ----- */
  // Junta "A, B e C" a partir de uma lista de nomes.
  const juntarNomes = (nomes) => nomes.join(", ").replace(/, ([^,]*)$/, " e $1");

  function irParaResultado() {
    clearTimeout(temporizador);
    aplicarTema(true);
    mostrarTela("tela-analise", "titulo-analise", "frente");
    anunciar("Reunindo suas descobertas…");
    temporizador = setTimeout(mostrarResultado, reduzMovimento ? 400 : 2400);
  }

  // Selo da área: usa as logos pixel art (logo3 = plantas, recortes da logo1 = pessoas e átomo).
  function seloDaArea(area, menor) {
    const classe = "selo" + (menor ? " selo-menor" : "");
    if (area === "bio") return `<div class="${classe}"><img class="pixel" src="logo3_quiz.png" width="128" height="128" alt=""></div>`;
    return `<div class="${classe}"><span class="icone icone-${area}"></span></div>`;
  }

  // Gráfico de rosca (SVG) + barras com os percentuais.
  function desenharGrafico(r) {
    let acumulado = 0;
    const circulos = LISTA_AREAS.map((a) => {
      const c = `<circle class="seg-anel" cx="18" cy="18" r="15.9155" stroke="${COR_AREAS[a]}" stroke-dasharray="0 100" stroke-dashoffset="${-acumulado}" data-p="${r.porcentagens[a]}"></circle>`;
      acumulado += r.porcentagens[a];
      return c;
    }).join("");
    const resumo = LISTA_AREAS.map((a) => `${AREAS[a].nome} ${r.porcentagens[a]}%`).join(", ");
    const lider = r.compartilhado ? "" : `<b>${r.porcentagens[r.destaque[0]]}%</b><small>${AREAS[r.destaque[0]].nome.replace("Ciências ", "")}</small>`;
    el("grafico-anel").innerHTML = `<svg viewBox="-2 -2 40 40" role="img" aria-label="Gráfico de rosca com as afinidades: ${resumo}"><circle class="fundo-anel" cx="18" cy="18" r="15.9155"></circle>${circulos}</svg><div class="anel-centro" aria-hidden="true">${lider || "<small>Afinidades<br>equilibradas</small>"}</div>`;

    const ordem = LISTA_AREAS.slice().sort((a, b) => r.porcentagens[b] - r.porcentagens[a]);
    el("percentuais").innerHTML = ordem.map((a) =>
      `<li><span class="nome"><span class="cor" style="background:${COR_AREAS[a]}"></span>${AREAS[a].nome}</span><b>${r.porcentagens[a]}%</b><div class="trilho"><i style="background:${COR_AREAS[a]}" data-p="${r.porcentagens[a]}"></i></div></li>`
    ).join("");

    // Duas animações de entrada (a rosca e as barras crescem depois de aparecer na tela).
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelectorAll(".seg-anel").forEach((c) => { const p = Number(c.dataset.p); c.style.strokeDasharray = `${p > 3 ? p - 0.8 : p} 100`; });
      document.querySelectorAll(".trilho i").forEach((i) => { i.style.width = i.dataset.p + "%"; });
    }));
  }

  // Cartão de cientista (foto em moldura de arco, como no resto do site).
  function cartaoCientista(c) {
    // Foto: do mapa FOTOS_CIENTISTAS (Nordeste) ou do campo "foto" da pesquisadora (Floriano).
    const g = FOTOS_CIENTISTAS[c.nome] || (c.arquivoFoto ? { arquivo: c.arquivoFoto } : null);
    const foco = (g && g.foco) || "50% 30%";
    const estilo = `object-position:${foco};` + (g && g.zoom ? `transform:scale(${g.zoom});transform-origin:${foco};` : "");
    const foto = g
      ? `<div class="cientista-foto"><img src="${encodeURI(g.arquivo)}" alt="Foto de ${c.nome}" loading="lazy" style="${estilo}"></div>`
      : `<div class="cientista-foto" role="img" aria-label="Espaço reservado para a foto de ${c.nome}"></div>`;
    const corpo = c.pendente
      ? `<p class="pendente">${c.pendente}</p>`
      : `<p class="resumo">${c.resumo}</p>`;
    return `<li class="cientista">${foto}<div><h4>${c.nome}</h4><p class="origem">${c.origem}${c.detalhe ? " · " + c.detalhe : ""}</p>${corpo}<a href="${c.link}">Conhecer a trajetória<span class="sr-only"> de ${c.nome}</span></a></div></li>`;
  }

  // Cientistas da área: as do Nordeste (main.js) e as de Floriano com área definida (lista acima).
  function listarCientistas(areas) {
    const itens = [];
    areas.forEach((area) => {
      cientistas.filter((c) => TEMA_PARA_AREA[c.tema] === area).forEach((c) =>
        itens.push({ nome: c.nome, detalhe: c.area, resumo: c.resumo, origem: "Cientista do Nordeste", link: "index.html#cientistas" }));
      PESQUISADORAS_FLORIANO.filter((c) => c.area === area).forEach((c) =>
        itens.push({ nome: c.nome, detalhe: c.atuacao, resumo: c.resumo || "", arquivoFoto: c.foto, origem: "Pesquisadora de Floriano", link: c.link || "floriano.html",
          pendente: c.resumo ? "" : "Área de atuação e trajetória a confirmar. Conteúdo a inserir." }));
    });
    return itens;
  }

  function mostrarResultado() {
    const r = analisar(respostas);
    const nomes = r.destaque.map((a) => AREAS[a].nome);
    el("titulo-resultado").textContent = r.compartilhado ? "Afinidade compartilhada: " + juntarNomes(nomes) : nomes[0];
    el("selo-resultado").innerHTML = r.destaque.map((a) => seloDaArea(a, r.destaque.length > 2)).join("");

    // Explicação: usa o percentual real e as frases (tags) das respostas escolhidas.
    const tags = tagsDoResultado(respostas, r.destaque);
    el("explicacao").textContent = r.compartilhado
      ? `Suas respostas ficaram equilibradas entre ${juntarNomes(nomes)} (diferença de até ${MARGEM_EMPATE} pontos percentuais). Em vez de escolher uma só, o laboratório mostra que sua curiosidade circula entre essas áreas. ${r.destaque.map((a) => AREAS[a].texto).join(" ")}`
      : `Nas suas respostas, ${nomes[0]} reuniu ${r.porcentagens[r.destaque[0]]}% das afinidades, a maior fatia entre as três áreas. ${AREAS[r.destaque[0]].texto}`;
    el("tags-resultado").innerHTML = tags.slice(0, 6).map((t) => `<li>${t}</li>`).join("");
    el("tags-resultado").hidden = tags.length === 0;

    desenharGrafico(r);

    // Cientistas relacionadas ao resultado.
    el("cientistas-resultado").innerHTML = listarCientistas(r.destaque).map(cartaoCientista).join("");

    // Bloco de Floriano: pesquisadoras ainda sem área definida (aparecem sempre, sem inventar dados).
    const semArea = PESQUISADORAS_FLORIANO.filter((c) => !c.area).map((c) =>
      cartaoCientista({ nome: c.nome, detalhe: c.atuacao, resumo: c.resumo, arquivoFoto: c.foto, origem: "Pesquisadora de Floriano", link: c.link || "floriano.html", pendente: c.resumo ? "" : "Área de atuação e trajetória a confirmar. Conteúdo a inserir." }));
    el("titulo-floriano").hidden = semArea.length === 0;
    el("floriano-resultado").hidden = semArea.length === 0;
    el("floriano-resultado").innerHTML = semArea.join("");

    const tela = el("tela-resultado");
    tela.classList.remove("revelando");
    mostrarTela("tela-resultado", "titulo-resultado");
    void tela.offsetWidth; tela.classList.add("revelando");
    anunciar("Resultado: " + el("titulo-resultado").textContent);
    setTimeout(tocarEfeito, reduzMovimento ? 0 : 350);
  }

  /* ----- Refazer ----- */
  el("btn-refazer").addEventListener("click", () => {
    clearTimeout(temporizador);
    respostas = []; perguntaAtual = 0;
    aplicarTema(false);
    mostrarTela("tela-inicio", "titulo-inicio", "tras");
  });
}
