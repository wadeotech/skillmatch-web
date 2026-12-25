const formulario = document.querySelector("#form-perfil");
const erroPerfil = document.querySelector("#erro-perfil");

formulario.addEventListener("submit", (evento) => {
    // Evita que a página recarregue ao enviar o formulário.
    evento.preventDefault();

const habilidades = document.querySelector("#habilidades").value
  .split(",")
  .map((habilidade) => habilidade.trim())
  .filter((habilidade) => habilidade !== "");

const perfil = {
  nome: document.querySelector("#nome").value.trim(),
  area: document.querySelector("#area").value.trim(),
  habilidades: habilidades,
  experienciaMeses: Number(document.querySelector("#experiencia").value)
};

if (
    nome === "" ||
    area === "" ||
    habilidades.length === 0 ||
    experienciaTexto === "" ||
    Number(experienciaTexto) < 0
  ) {
    erroPerfil.textContent = "Por favor, preencha todos os campos corretamente.";
    return;
  }

  // Limpa a mensagem de erro caso estivesse visível antes
  erroPerfil.textContent = "";
});