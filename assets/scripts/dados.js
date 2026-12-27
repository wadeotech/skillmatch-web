// Busca os dados das vagas no arquivo vagas.json de forma assíncrona e devolve a lista de vagas convertida em objetos JavaScript (ou lança um erro caso falhe).

export const carregarVagas = async () => {
  try {
    const resposta = await fetch("./assets/data/vagas.json");

    if (!resposta.ok) {
      throw new Error("Resposta inválida do servidor.");
    }

    return await resposta.json();
  } catch (erro) {
    throw new Error("Não foi possível carregar as vagas. Tente novamente mais tarde.");
  }
};

const CHAVE_PERFIL = "skillmatch-perfil";

// Recebe os dados do perfil do usuário, transforma tudo em texto e guarda no navegador usando a etiqueta "skillmatch-perfil".

export const salvarPerfil = (perfil) => {
  localStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
};

// Procura o perfil salvo no navegador e devolve os dados organizados para o sistema usar (ou devolve null se não encontrar nada salvo).

export const lerPerfil = () => {
  const texto = localStorage.getItem(CHAVE_PERFIL);

  if (texto === null) {
    return null;
  }

  try {
    return JSON.parse(texto);
  } catch (erro) {
    return null;
  }
};