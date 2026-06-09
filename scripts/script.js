const rootStyles = getComputedStyle(document.documentElement);

Starfield.setup({
  starColor:
    rootStyles.getPropertyValue("--star-color").trim() || "rgb(255, 255, 255)",
  canvasColor:
    rootStyles.getPropertyValue("--starfield-background").trim() ||
    "rgb(5, 6, 13)",
  hueJitter: 0,
  trailLength: 0.1,
  baseSpeed: 2,
  maxAcceleration: 2,
  accelerationRate: 0.05,
  decelerationRate: 0.05,
  minSpawnRadius: 80,
  maxSpawnRadius: 0,
  container: document.querySelector(".campo-estrelas"),
  originElement: document.querySelector(".campo-estrelas-origem"),
});

const modalVideoPitch = document.getElementById("modal-video-pitch");
const abrirVideoPitch = document.getElementById("abrir-video-pitch");
const iframeVideoPitch = document.getElementById("iframe-video-pitch");
const PITCH_VIDEO_EMBED =
  "https://www.youtube.com/embed/LE-CPq_Pwtw?autoplay=1";

if (modalVideoPitch && abrirVideoPitch && iframeVideoPitch) {
  const conteudoModalVideo = modalVideoPitch.querySelector(".modal-conteudo");

  const abrirModalVideo = () => {
    iframeVideoPitch.src = PITCH_VIDEO_EMBED;
    modalVideoPitch.hidden = false;
    requestAnimationFrame(() => {
      modalVideoPitch.classList.add("aberto");
    });
    document.body.style.overflow = "hidden";
  };

  const fecharModalVideo = () => {
    modalVideoPitch.classList.remove("aberto");
    iframeVideoPitch.src = "";
    document.body.style.overflow = "";

    if (!conteudoModalVideo) {
      modalVideoPitch.hidden = true;
      return;
    }

    conteudoModalVideo.addEventListener(
      "transitionend",
      () => {
        if (modalVideoPitch.classList.contains("aberto")) return;
        modalVideoPitch.hidden = true;
      },
      { once: true },
    );
  };

  abrirVideoPitch.addEventListener("click", abrirModalVideo);

  modalVideoPitch.querySelectorAll(".btn-fechar").forEach((element) => {
    element.addEventListener("click", fecharModalVideo);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalVideoPitch.hidden) {
      fecharModalVideo();
    }
  });
}

function iniciarIndicadorSecaoNav() {
  const navegacao = document.querySelector("header nav");
  if (!navegacao) return;

  const linksNavegacao = [...navegacao.querySelectorAll('a[href^="#"]')];
  const secoes = [...document.querySelectorAll("main section[id]")];
  const alturaCabecalho = 80;
  const secaoParaLink = { satelite: "hero", quiz: "aplicacao" };
  let atualizacaoPendente = false;

  function atualizarLinkAtivo() {
    let idSecaoAtual = secoes[0]?.id ?? "hero";

    for (const secao of secoes) {
      if (secao.getBoundingClientRect().top <= alturaCabecalho) {
        idSecaoAtual = secao.id;
      }
    }

    const idLinkAtivo = secaoParaLink[idSecaoAtual] ?? idSecaoAtual;

    linksNavegacao.forEach((link) => {
      const ancora = link.getAttribute("href")?.slice(1);
      const estaAtivo = ancora === idLinkAtivo;
      link.classList.toggle("ativo", estaAtivo);
    });

    atualizacaoPendente = false;
  }

  function aoRolar() {
    if (!atualizacaoPendente) {
      atualizacaoPendente = true;
      requestAnimationFrame(atualizarLinkAtivo);
    }
  }

  atualizarLinkAtivo();
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar, { passive: true });
}

iniciarIndicadorSecaoNav();
