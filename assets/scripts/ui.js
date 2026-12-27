// criarLista recebe um array de habilidades e devolve um <ul> com um <li> para cada item.
export const criarLista = (itens) => {
  const lista = document.createElement("ul");

  itens.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = ____;
    lista.appendChild(li);
  });

  return lista;
};