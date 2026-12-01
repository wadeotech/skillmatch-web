// Motor do SkillMatch: regras de compatibilidade

// Representa o molde de uma vaga e guarda os dados dela.
export class Vaga {
  constructor(dados) {
    this.id = dados.id;
    this.empresa = dados.empresa;
    this.cargo = dados.cargo;
    this.requisitos = dados.requisitos;
    this.experienciaMinimaMeses = dados.experienciaMinimaMeses;
    this.salario = dados.salario;
    this.modalidade = dados.modalidade;
    this.senioridade = dados.senioridade;
  }

  // O método recebe as habilidades, compara com os requisitos da vaga e devolve um objeto com duas listas: encontradas e faltantes.

  compararHabilidades(habilidades) {
    const encontradas = [];
    const faltantes = [];

    this.requisitos.forEach(requisito => {
      const achou = habilidades.find(habilidade => habilidade.toLowerCase() === requisito.toLowerCase());

      if (achou) {
        encontradas.push(requisito);
      } else {
        faltantes.push(requisito);
      }
    });

    return { encontradas, faltantes };
  }
  
  // O método recebe as habilidades, calcula a proporção de requisitos atendidos e devolve o percentual de compatibilidade.
  
  calcularPercentual(habilidades) {
    const resultado = this.compararHabilidades(habilidades);
    return (resultado.encontradas.length / this.requisitos.length) * 100;
  }

  // O método recebe as habilidades do candidato, usa calcularPercentual para obter a nota e classifica a compatibilidade em Alta, Média ou Baixa.

  classificar(habilidade) {
    const percentual = this.calcularPercentual(habilidade);

    if (percentual >= 80) {
        return "Alta"
    }
    else if (percentual >= 50) {
        return "Média"
    }
    else {
        return "Baixa"
    }
  }
}

const teste = new Vaga({ id: 1, empresa: "SENAI SC", cargo: "Desenvolvedor Front-End Júnior", requisitos: ["HTML", "CSS"], experienciaMinimaMeses: 0, salario: 2500, modalidade: "Presencial", senioridade: "Júnior" });

console.log(teste.classificar(["html", "css"]));
console.log(teste.classificar(["html"]));
console.log(teste.classificar([]));