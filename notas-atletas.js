let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88],
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33],
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8],
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5],
  },
];

// A saída deve ser:

// Atleta: Cesar Abascal
// Notas Obtidas: 10,10,7.88,8.42,9.34
// Média Válida: 9,253333

// Atleta: Fernando Puntel
// Notas Obtidas: 10,10,7,8,9.33
// Média Válida: 9.11

// Atleta: Daiane Jelinsky
// Notas Obtidas: 10,7,8,9.5,9.5
// Média Válida: 9

// Atleta: Bruno Castro
// Notas Obtidas: 10,10,10,9,9.5
// Média Válida: 9.83333333333

const resumoNotasDosAtletas = (atletas) => {
  let somaNotas = atletas.map((atleta) => {

    let ord = atleta.notas.sort((a, b) => a - b);

    // Elimina a maior e a menor nota
    let notas = atleta.notas.slice(1, 4);

    let qtdNotas = notas.length;

    let somaNotas = notas.reduce((atual, prox) => {
      return atual + prox;
    });

    let media = somaNotas / qtdNotas; //deve ser calculado com base na nota do meio, exclui a alta e mais baixa nota

    return `Atleta: \n ${atleta.nome} \n Notas Obtidas: ${atleta.notas.join(
      ","
    )} \n Média Válida: ${media} `;
  });

  console.log(somaNotas.join("\n"));
};

resumoNotasDosAtletas(atletas);
