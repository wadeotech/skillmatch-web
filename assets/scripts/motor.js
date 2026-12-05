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
      const achou = habilidades.find(
        habilidade => habilidade.trim().toLowerCase() === requisito.trim().toLowerCase()
      );
    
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

  classificar(habilidades) {
    const percentual = this.calcularPercentual(habilidades);

    if (percentual >= 80) {
        return "Alta";
    }
    else if (percentual >= 50) {
        return "Média";
    }
    else {
        return "Baixa";
    }
  }

  //Não recebe parâmetros e retorna o nome do cargo (string) para exibição.
  rotuloCargo() {
    return this.cargo;
  }

  // O método recebe o tempo de experiência do candidato e verifica se atende os requisitos da vaga.
  atendeExperiencia(experienciaMeses) {
    return experienciaMeses >= this.experienciaMinimaMeses;
  }
}

// A vaga de estágio usa a mesma regra de compatibilidade de Vaga.
// No card, ela também mostra a carga horária semanal.

export class VagaEstagio extends Vaga {
  constructor(dados) {
    super(dados);
    this.cargaHorariaSemanal = dados.cargaHorariaSemanal;
  }

  rotuloCargo() {
    return `${super.rotuloCargo()} · ${this.cargaHorariaSemanal} h/semana`;
  }
}

// Escolhe a vaga com maior compatibilidade. Em caso de empate, prioriza a vaga que atende à experiência do candidato (ou mantém a primeira se ambas atenderem ou não).

export function encontrarMelhorVaga(vagas, habilidades, experienciaMeses) {
  return vagas.reduce((melhor, atual) => {
    if (melhor === null) {
      return atual;
    }

    const percentualAtual = atual.calcularPercentual(habilidades);
    const percentualMelhor = melhor.calcularPercentual(habilidades);

    if (percentualAtual > percentualMelhor) {
      return atual;
    }

        if (percentualAtual === percentualMelhor && atual.atendeExperiencia(experienciaMeses) && !melhor.atendeExperiencia(experienciaMeses)) {
      return atual;
    }

    return melhor;
  }, null);
}

const teste = new Vaga({ id: 1, empresa: "SENAI SC", cargo: "Desenvolvedor Front-End Júnior", requisitos: ["HTML", "CSS"], experienciaMinimaMeses: 0, salario: 2500, modalidade: "Presencial", senioridade: "Júnior" });

const estagio = new VagaEstagio({ id: 4, empresa: "Floripa Digital", cargo: "Estágio", requisitos: ["HTML", "CSS", "JavaScript", "Git", "GitHub"], experienciaMinimaMeses: 0, salario: 1400, modalidade: "Presencial", senioridade: "Estágio", cargaHorariaSemanal: 30});

const exigente = new Vaga({ id: 9, empresa: "Teste", cargo: "Teste", requisitos: ["HTML"], experienciaMinimaMeses: 12, salario: 0, modalidade: "Remota", senioridade: "Júnior" });

const melhorVaga = encontrarMelhorVaga(
  [estagio, teste],
  ["html", "css", "javascript"]
);

// Percorre a lista de vagas, compara as habilidades do candidato com a vaga e devolve a contagem de em quantas vagas cada habilidade falta.

export const contarFaltantes = (listaVagas, habilidades) => {
  const contagem = {};

  for (let i = 0; i < listaVagas.length; i++) {
    const faltantes = listaVagas[i].compararHabilidades(habilidades).faltantes;

    for (let j = 0; j < faltantes.length; j++) {
      const habilidade = faltantes[j];

      if (contagem[habilidade] === undefined) {
        contagem[habilidade] = 1;
      } else {
        contagem[habilidade] = contagem[habilidade] + 1;
      }
    }
  }

  return contagem;
};

// Recebe o objeto com a contagem de habilidades faltantes, percorre a lista e devolve a habilidade que falta em mais vagas como prioridade (ou null se não houver nenhuma).

export const escolherPrioridade = (contagem) => {
  const habilidades = Object.keys(contagem);

  if (habilidades.length === 0) {
    return null;
  }

  let prioritaria = habilidades[0];

  for (let i = 1; i < habilidades.length; i++) {
    if (contagem[habilidades[i]] > contagem[prioritaria]) {
      prioritaria = habilidades[i];
    }
  }

  return prioritaria;
};

// Recebe uma lista de vagas e uma função de critério (regra de filtro), e devolve uma nova lista apenas com as vagas que atendem a esse critério.

export const filtrarVagas = (listaVagas, criterio) => {
  return listaVagas.filter(criterio);
};

// Cria um contador para registrar quantas análises o candidato realizou.
export const criarContadorDeAnalises = () => {
  let total = 0;

  return () => {
    total += 1;
    return total;
  };
};

const contarAnalise = criarContadorDeAnalises();
console.log(contarAnalise());
console.log(contarAnalise());