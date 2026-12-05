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