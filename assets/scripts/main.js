import {criarLista} from "./ui.js";

//document.querySelector("#lista-vaga").appendChild(criarlista(["HTML", "CSS"]));


const formulario = document.querySelector("#form-perfil");
const erroPerfil = document.querySelector("#erro-perfil");

formulario.addEventListener("submit", (evento) => {
  // Evita que a página recarregue ao enviar o formulário.
  evento.preventDefault();

  const habilidades = document
    .querySelector("#habilidades")
    .value.split(",")
    .map((habilidade) => habilidade.trim())
    .filter((habilidade) => habilidade !== "");

  const perfil = {
    nome: document.querySelector("#nome").value.trim(),
    area: document.querySelector("#area").value.trim(),
    habilidades: habilidades,
    experienciaMeses: document.querySelector("#experiencia").valueAsNumber,
  };
  formulario.querySelectorAll('[aria-invalid="true"]').forEach((campo) => {
    campo.removeAttribute("aria-invalid");
  });
  erroPerfil.textContent = "";

  let campoInvalido;
  let mensagem;

  if (perfil.nome === "") {
    campoInvalido = document.querySelector("#nome");
    mensagem = "Informe seu nome.";
  } else if (perfil.area === "") {
    campoInvalido = document.querySelector("#area");
    mensagem = "Informe sua área de interesse.";
  } else if (perfil.habilidades.length === 0) {
    campoInvalido = document.querySelector("#habilidades");
    mensagem = "Informe pelo menos uma habilidade.";
  } else if (
    !Number.isInteger(perfil.experienciaMeses) ||
    perfil.experienciaMeses < 0
  ) {
    campoInvalido = document.querySelector("#experiencia");
    mensagem = "Informe a experiência em meses inteiros, a partir de zero.";
  }

  if (campoInvalido) {
    campoInvalido.setAttribute("aria-invalid", "true");
    erroPerfil.textContent = mensagem;
    campoInvalido.focus();
    return;
  }
});
