const botaoTema = document.querySelector("#botao-tema");

botaoTema.addEventListener("click", () => {
  const modoEscuroAtivo = document.body.classList.toggle("modo-escuro");

  botaoTema.textContent = modoEscuroAtivo ? "☀" : "☾";
  botaoTema.setAttribute("aria-pressed", String(modoEscuroAtivo));
  botaoTema.setAttribute(
    "aria-label",
    modoEscuroAtivo ? "Ativar modo claro" : "Ativar modo escuro"
  );
  botaoTema.setAttribute(
    "title",
    modoEscuroAtivo ? "Ativar modo claro" : "Ativar modo escuro"
  );
});
