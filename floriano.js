/* ===== PESQUISADORAS DE FLORIANO =====
   Edite só esta lista. Mesmos campos da lista da index.
   Não escreva nada que não tenha sido confirmado com a própria pesquisadora ou em fonte confiável. */
const pesquisadoras = [
  {
    nome: "Ana Valéria",
    area: "Biologia",
    instituicao: "Instituto Federal do Piauí (IFPI), campus Floriano",
    tema: "vida",   // "vida", "humanas", "tec" ou "exatas"
    resumo: "Professora de Biologia do Instituto Federal do Piauí (IFPI), campus Floriano, Ana Valéria tem uma trajetória que começa dentro da própria instituição. Foi aluna do antigo CEFET, que depois passou a integrar o Instituto Federal do Piauí, e foi ali que escolheu cursar Ciências Biológicas. Anos depois, voltou como professora à mesma escola onde iniciou sua formação e hoje ensina Biologia no IFPI de Floriano.",
    foto: "Ana Valeria.jpg", foco: "50% 45%",
    altFoto: "Retrato de Ana Valéria"
  },
  {
    nome: "Bruna Mesquita",
    area: "Sociologia",
    instituicao: "Instituto Federal do Piauí (IFPI), campus Floriano",
    tema: "humanas",
    resumo: "Natural de Teresina, Piauí, Bruna Mesquita é professora de Sociologia no Instituto Federal do Piauí (IFPI), campus Floriano. Graduou-se pela Universidade Federal de Pernambuco (UFPE), fez mestrado na Universidade Federal do Piauí (UFPI) e, atualmente, cursa o doutorado novamente na UFPE. Em sua trajetória acadêmica, as questões culturais ocupam lugar de destaque, presentes em seus trabalhos de formação e pesquisa.",
    foto: "Bruna Mesquita.jpg", foco: "50% 40%",
    altFoto: "Retrato de Bruna Mesquita"
  },
  {
    nome: "Idalina",
    area: "Psicologia",
    instituicao: "Instituto Federal do Piauí (IFPI), campus Floriano",
    tema: "humanas",
    resumo: "Natural de Teresina, Piauí, Idalina é psicóloga institucional do Instituto Federal do Piauí (IFPI), campus Floriano. Desde cedo, demonstrava interesse em atuar na área em que trabalha hoje, e é nela que constrói sua trajetória profissional dentro da instituição.",
    foto: "Idalina.jpg", foco: "50% 30%",
    altFoto: "Retrato de Idalina"
  }
];

/* ===== ENTREVISTAS =====
   tipo: "local"  -> arquivo de vídeo na pasta do site (ex.: src: "entrevista.mp4")
   tipo: "embed"  -> link de incorporação de uma plataforma (ex.: src: "https://www.youtube.com/embed/CODIGO")
   A ordem desta lista acompanha a das pesquisadoras (a ficha abre a entrevista de mesmo número).
   transcricao: deixe vazio enquanto não houver texto; o bloco "Ler transcrição" só aparece quando houver. */
const entrevistas = [
  { titulo: "Entrevista com Ana Valéria", pesquisadora: "Ana Valéria", tipo: "local", src: "Entrevista_AnaValeria.mp4", transcricao: "" },
  { titulo: "Entrevista com Bruna Mesquita", pesquisadora: "Bruna Mesquita", tipo: "local", src: "entrevista_Bruna.mp4", transcricao: "" },
  { titulo: "Entrevista com Idalina", pesquisadora: "Idalina", tipo: "local", src: "entrevista_idalina.mp4", transcricao: "" }
];

function criarVideo(e) {
  let player;
  if (!e.src) {
    player = `<div class="video-box"><span class="play"></span>Vídeo ainda não disponível</div>`;
  } else if (e.tipo === "embed") {
    player = `<div class="video-box"><iframe src="${e.src}" title="${e.titulo}" allowfullscreen loading="lazy"></iframe></div>`;
  } else {
    player = `<div class="video-box"><video controls src="${e.src}">Seu navegador não abre este vídeo.</video></div>`;
  }
  const texto = e.transcricao || "Transcrição a preencher depois da gravação.";
  return `
    <article class="video-card">
      <h3>${e.titulo}</h3>
      <p>${e.pesquisadora}</p>
      ${player}
      <details><summary>Ler transcrição</summary><p>${texto}</p></details>
    </article>`;
}

mostrarCartoes(pesquisadoras, "grade-floriano");
document.getElementById("grade-videos").innerHTML = entrevistas.map(criarVideo).join("");
