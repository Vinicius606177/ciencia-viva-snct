/* ===== PESQUISADORAS DE FLORIANO =====
   Edite só esta lista. Mesmos campos da lista da index.
   Não escreva nada que não tenha sido confirmado com a própria pesquisadora ou em fonte confiável. */
const pesquisadoras = [
  { nome: "Pesquisadora 1 (a definir)", area: "Área a definir (ex.: Biologia)" },
  { nome: "Pesquisadora 2 (a definir)", area: "Área a definir (ex.: Tecnologia)" },
  { nome: "Pesquisadora 3 (a definir)", area: "Área a definir (ex.: Meio ambiente)" },
  { nome: "Pesquisadora 4 (a definir)", area: "Área a definir (ex.: Ciências sociais)" },
  { nome: "Pesquisadora 5 (a definir)", area: "Área a definir (ex.: Ciências exatas)" }
].map((p) => ({
  ...p,
  tema: "vida",   // "vida", "humanas", "tec" ou "exatas"
  resumo: "Espaço reservado: escreva aqui de duas a quatro linhas sobre a pesquisadora, depois de confirmar com ela.",
  foto: "",            // ex.: "img/floriano-1.jpg"
  altFoto: "",         // descreva a foto quando inserir
  historia: "",
  pendente: "Confirmar nome, área de atuação, instituição, foto autorizada e texto de apresentação."
}));

/* ===== ENTREVISTAS =====
   tipo: "local"  -> arquivo na pasta videos/ (ex.: src: "videos/entrevista-1.mp4")
   tipo: "embed"  -> link de incorporação de uma plataforma (ex.: src: "https://www.youtube.com/embed/CODIGO")
   Deixe src vazio enquanto não houver vídeo: aparece um aviso de espaço reservado. */
const entrevistas = [
  { titulo: "Entrevista 1 (a gravar)", pesquisadora: "Pesquisadora 1", tipo: "local", src: "", transcricao: "" },
  { titulo: "Entrevista 2 (a gravar)", pesquisadora: "Pesquisadora 2", tipo: "local", src: "", transcricao: "" },
  { titulo: "Entrevista 3 (a gravar)", pesquisadora: "Pesquisadora 3", tipo: "local", src: "", transcricao: "" },
  { titulo: "Entrevista 4 (a gravar)", pesquisadora: "Pesquisadora 4", tipo: "local", src: "", transcricao: "" },
  { titulo: "Entrevista 5 (a gravar)", pesquisadora: "Pesquisadora 5", tipo: "local", src: "", transcricao: "" }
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
