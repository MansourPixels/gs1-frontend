const TEMAS = ["claro", "escuro", "dracula"];

const STORAGE_KEY = "vaultum-tema";

function getTemaSalvo() {
  const salvo = localStorage.getItem(STORAGE_KEY);
  return TEMAS.includes(salvo) ? salvo : "escuro";
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-tema", tema);
  localStorage.setItem(STORAGE_KEY, tema);

  if (typeof Starfield !== "undefined" && Starfield.config) {
    const styles = getComputedStyle(document.documentElement);
    Starfield.config.starColor =
      styles.getPropertyValue("--star-color").trim() || "rgb(255, 255, 255)";
    Starfield.config.canvasColor =
      styles.getPropertyValue("--starfield-background").trim() ||
      "rgb(5, 6, 13)";
  }

  document.querySelectorAll(".tema-opcao").forEach((button) => {
    const estaAtivo = button.dataset.novotema === tema;
    button.classList.toggle("ativo", estaAtivo);
    button.setAttribute("aria-pressed", String(estaAtivo));
  });

  document.dispatchEvent(
    new CustomEvent("mudatema", { detail: { tema } }),
  );
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarTema(getTemaSalvo());

  document.querySelectorAll(".tema-opcao").forEach((button) => {
    button.addEventListener("click", () => {
      const tema = button.dataset.novotema;
      if (TEMAS.includes(tema)) {
        aplicarTema(tema);
      }
    });
  });
});
