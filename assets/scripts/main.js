const formulario = document.querySelector("#form-perfil");

formulario.addEventListener("submit", (evento) => {
    // Evita que a página recarregue ao enviar o formulário.
    evento.preventDefault();

  const campos = formulario.elements;

const habilidades = campos.namedItem("habilidades").value
  .split(",")
  .map((habilidade) => habilidade.trim())
  .filter((habilidade) => habilidade !== "");

const perfil = {
  nome: campos.namedItem("nome").value.trim(),
  area: campos.namedItem("area").value.trim(),
  habilidades: habilidades,
  experienciaMeses: Number(campos.namedItem("experienciaMeses").value)
};
});