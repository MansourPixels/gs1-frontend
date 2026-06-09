let etapaAtual = 0;
let interval;

const etapas = document.querySelectorAll(".etapa");
const imagem = document.getElementById("imagem-tecnologia");

resetInterval();
etapas.forEach((etapa, index) => {
  etapa.addEventListener("click", () => {
    atualizarImagem(index);
    resetInterval();
  });
});

function atualizarImagem(index) {
  etapas.forEach((etapa) => {
    etapa.classList.remove("ativo");
  });

  etapas[index].classList.add("ativo");
  imagem.src = `./assets/images/etapas/${index}.png`;
  etapaAtual = index;
}

function resetInterval() {
  if (interval !== undefined) {
    clearInterval(interval);
  }

  interval = setInterval(() => {
    etapaAtual++;

    if (etapaAtual >= etapas.length) {
      etapaAtual = 0;
    }

    atualizarImagem(etapaAtual);
  }, 10000);
}
