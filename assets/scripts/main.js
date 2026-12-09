const formulario = document.querySelector("#form-perfil");

formulario.addEventListener("submit", (evento) => {
    // Evita que a página recarregue ao enviar o formulário.
    evento.preventDefault();

  const nome = formulario.elements.namedItem("nome").value;
  console.log(nome);
});