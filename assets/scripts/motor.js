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

  // Percentual mínimo para a compatibilidade ser considerada Alta.
  limiteAlta() {
    return 80;
  }

  // O método recebe as habilidades do candidato, usa calcularPercentual para obter a nota e classifica a compatibilidade em Alta, Média ou Baixa.

  classificar(habilidade) {
    const percentual = this.calcularPercentual(habilidade);

    if (percentual >= this.limiteAlta()) {
        return "Alta";
    }
    else if (percentual >= 50) {
        return "Média";
    }
    else {
        return "Baixa";
    }
  }
}

// Esta classe representa uma vaga de estágio. Ela herda de Vaga porque tem os mesmos dados, mas exige uma porcentagem menor de requisitos para dar compatibilidade Alta.

export class VagaEstagio extends Vaga {
  limiteAlta() {
    return 60;
  }
}

const teste = new Vaga({ id: 1, empresa: "SENAI SC", cargo: "Desenvolvedor Front-End Júnior", requisitos: ["HTML", "CSS"], experienciaMinimaMeses: 0, salario: 2500, modalidade: "Presencial", senioridade: "Júnior" });

const estagio = new VagaEstagio({ id: 4, empresa: "Floripa Digital", cargo: "Estágio", requisitos: ["HTML", "CSS", "JavaScript", "Git", "GitHub"], experienciaMinimaMeses: 0, salario: 1400, modalidade: "Presencial", senioridade: "Estágio" });

console.log(teste.classificar(["html"]));
console.log(estagio.classificar(["html", "css", "javascript"]));