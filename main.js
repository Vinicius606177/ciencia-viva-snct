/* ===== LISTA DE CIENTISTAS =====
   Para trocar nome, foto ou texto, edite apenas esta lista.
   - tema: "vida", "humanas", "tec" ou "exatas" (muda a cor da etiqueta da área).
   - fonte / nomeFonte: link e nome da fonte, mostrados no modal.
   - foto: caminho da imagem (ex.: "img/aldina.jpg"). Deixe "" para mostrar o espaço reservado.
   - historia: só escreva o que for confirmado em fontes confiáveis.
   - pendente: o que a equipe ainda precisa pesquisar. */
const cientistas = [
  {
    nome: "Aldina Maria Prado Barral",
    area: "Parasitologia e imunologia",
    tema: "vida",
    resumo: "Médica e pesquisadora, construiu uma trajetória importante na investigação de doenças infecciosas, com estudos sobre a leishmaniose.",
    historia: "Médica e pesquisadora, Aldina Maria Prado Barral construiu uma trajetória importante na investigação de doenças infecciosas. Seus estudos sobre a leishmaniose e a resposta imunológica contribuem para ampliar o conhecimento sobre a interação entre parasitas e o organismo humano.",
    fonte: "https://www.abc.org.br/membro/aldina-maria-prado-barral/",
    nomeFonte: "Academia Brasileira de Ciências",
    foto: "Aldina Maria Prado.jpg", foco: "50% 25%", altFoto: "Retrato de Aldina Maria Prado Barral",
    destaque: true
  },
  {
    nome: "Vívian Matias dos Santos",
    area: "Sociologia e estudos de gênero",
    tema: "humanas",
    resumo: "Professora e pesquisadora da UFPE, investiga as relações entre gênero, feminismo, ciência e tecnologia.",
    historia: "Professora e pesquisadora da Universidade Federal de Pernambuco, Vívian Matias dos Santos investiga as relações entre gênero, feminismo, ciência e tecnologia. Seu trabalho questiona desigualdades na produção do conhecimento e contribui para refletir sobre quem tem espaço e reconhecimento no universo científico.",
    fonte: "https://sigaa.ufpe.br/sigaa/public/docente/portal.jsf?siape=1963079",
    nomeFonte: "UFPE",
    foto: "Vivian.jpg", foco: "50% 30%", altFoto: "Retrato de Vívian Matias dos Santos"
  },
  {
    nome: "Maiara Bezerra Ramos",
    area: "Biologia, ecologia e Caatinga",
    tema: "vida",
    resumo: "Bióloga e pesquisadora, estuda a diversidade vegetal e as relações entre as pessoas e o ambiente, incluindo a Caatinga.",
    historia: "Bióloga e pesquisadora, Maiara Bezerra Ramos estuda a diversidade vegetal e as relações entre as pessoas e o ambiente. Sua pesquisa aborda ecossistemas de florestas secas, incluindo a Caatinga, contribuindo para compreender a biodiversidade e a importância de conservar os ambientes naturais do Nordeste.",
    fonte: "https://uepb.edu.br/pesquisadora-da-uepb-tem-artigos-sobre-a-caatinga-publicados-em-dois-periodicos-internacionais/",
    nomeFonte: "UEPB",
    foto: "Maiara Bezerra.jpg", foco: "50% 28%", altFoto: "Retrato de Maiara Bezerra Ramos"
  },
  {
    nome: "Thais Vasconcelos Batista",
    area: "Ciência da computação e tecnologia",
    tema: "tec",
    resumo: "Professora da UFRN, pesquisa arquitetura de software, computação em nuvem e sistemas distribuídos.",
    historia: "Professora da Universidade Federal do Rio Grande do Norte, Thais Vasconcelos Batista atua na área de computação, com pesquisas relacionadas à arquitetura de software, computação em nuvem e sistemas distribuídos. Sua trajetória também se destaca pela liderança na comunidade brasileira de computação.",
    fonte: "https://www.docente.ufrn.br/201900372852/perfil/",
    nomeFonte: "UFRN",
    foto: "Thais Vasconcelos.jpg", foco: "52% 20%", zoom: 2.1, altFoto: "Retrato de Thais Vasconcelos Batista"
  },
  {
    nome: "Flora Souza Bacelar",
    area: "Física e sistemas complexos",
    tema: "exatas",
    resumo: "Física e professora da UFBA, usa a física estatística para estudar fenômenos da biologia, da ecologia e da epidemiologia.",
    historia: "Física e professora da Universidade Federal da Bahia, Flora Souza Bacelar pesquisa sistemas complexos e utiliza ferramentas da física estatística para estudar fenômenos relacionados à biologia, à ecologia e à epidemiologia. Seu trabalho mostra como a física pode ajudar a compreender problemas que vão além dos limites tradicionais dessa área.",
    fonte: "https://www.cienciaecultura.ufba.br/agenciadenoticias/pesquisadores/flora-souza-bacelar/",
    nomeFonte: "UFBA / Agência Ciência e Cultura",
    foto: "Flora.jpg", foco: "50% 25%", altFoto: "Retrato de Flora Souza Bacelar"
  }
];

/* ===== MENU NO CELULAR ===== */
function iniciarMenu() {
  const botao = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto);
  });
}

/* ===== CARTÕES ===== */
// Espaço reservado da foto: silhueta simples, claramente identificada
const silhueta = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="22" r="11" fill="#174E4A"/><path d="M10 60c2-16 12-22 22-22s20 6 22 22z" fill="#174E4A"/></svg>';

function criarFoto(c) {
  if (c.foto) {
    // foco / zoom (opcionais): enquadram o rosto no recorte do cartão
    const estilo = c.foco ? ` style="object-position:${c.foco};${c.zoom ? `transform:scale(${c.zoom});transform-origin:${c.foco};` : ""}"` : "";
    return `<div class="card-foto com-foto"><img src="${encodeURI(c.foto)}" alt="${c.altFoto}" loading="lazy"${estilo}></div>`;
  }
  return `<div class="card-foto" role="img" aria-label="Espaço reservado para a foto de ${c.nome}">${silhueta}<span>Foto a inserir</span></div>`;
}

function criarCartao(c, indice) {
  return `
    <article class="card tema-${c.tema || "vida"} ${c.destaque ? "card-destaque" : ""}">
      ${criarFoto(c)}
      <div class="card-corpo">
        <span class="card-area">${c.area}</span>
        <h3>${c.nome}</h3>
        <p>${c.resumo}</p>
        <button class="btn" data-indice="${indice}" aria-label="Conheça a história de ${c.nome}">Conheça sua história</button>
      </div>
    </article>`;
}

// Mostra uma lista de cientistas dentro da grade com o id informado.
// Usada pela index (lista "cientistas") e pela página de Floriano (js/floriano.js).
function mostrarCartoes(lista, idGrade) {
  const grade = document.getElementById(idGrade);
  if (!grade) return;
  grade.innerHTML = lista.map(criarCartao).join("");
  grade.addEventListener("click", (e) => {
    const botao = e.target.closest("button[data-indice]");
    if (botao) abrirModal(lista[botao.dataset.indice]);
  });
}

/* ===== MODAL (usa o elemento <dialog>, que já trata o foco e a tecla Esc) ===== */
function abrirModal(c) {
  const corpo = document.getElementById("modal-corpo");
  corpo.innerHTML = `
    <h2 id="modal-titulo">${c.nome}</h2>
    <p><strong>${c.area}</strong></p>
    ${c.historia ? `<p>${c.historia}</p>` : ""}
    ${c.fonte ? `<p>Fonte: <a href="${c.fonte}" target="_blank" rel="noopener">${c.nomeFonte} (abre em nova aba)</a></p>` : ""}
    <p class="pendente"><strong>${c.pendente ? "A pesquisar:" : "Foto:"}</strong> ${c.pendente || "inserir a foto e o crédito da imagem."}</p>`;
  document.getElementById("modal").showModal();
}

function iniciarModal() {
  const modal = document.getElementById("modal");
  if (!modal) return;
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  // Clicar fora da janela também fecha
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
}

iniciarMenu();
iniciarModal();
// Só a index tem a grade "grade-cientistas"; nas outras páginas esta linha não faz nada.
mostrarCartoes(cientistas, "grade-cientistas");
