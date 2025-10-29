# 🏅 Desafio: Cálculo da Média de Notas dos Atletas

## 🧩 Descrição

Este desafio consiste em criar uma função em JavaScript que receba uma matriz de objetos contendo o **nome do atleta** e suas **cinco notas**.  
A função deve calcular a **média das notas válidas**, desconsiderando a **maior** e a **menor** nota de cada atleta.

Por fim, deve exibir no console:

- O nome do atleta
- Todas as notas obtidas
- A média válida calculada

---

## 🧠 Regras

1. Cada atleta possui **cinco notas**.
2. A **maior** e a **menor** nota são **descartadas**.
3. A média é calculada com base nas **três notas restantes**.
4. As notas e médias devem ser exibidas no console com o formato especificado.

---

## 💻 Exemplo de Entrada

```js
let atletas = [
  { nome: "Cesar Abascal", notas: [10, 9.34, 8.42, 10, 7.88] },
  { nome: "Fernando Puntel", notas: [8, 10, 10, 7, 9.33] },
  { nome: "Daiane Jelinsky", notas: [7, 10, 9.5, 9.5, 8] },
  { nome: "Bruno Castro", notas: [10, 10, 10, 9, 9.5] },
];


⚙️ Lógica da Solução

As notas de cada atleta são ordenadas em ordem crescente com:

atleta.notas.sort((a, b) => a - b);

A função remove a menor e a maior nota com:

let notas = atleta.notas.slice(1, 4);

As notas restantes são somadas e divididas pela quantidade de notas validas para obter a média:

    let notas = atleta.notas.slice(1, 4);

    let qtdNotas = notas.length;

    let somaNotas = notas.reduce((atual, prox) => {
      return atual + prox;
    });

    let media = somaNotas / qtdNotas;

Por fim, o resultado é exibido no console formatado.

 return `Atleta: \n ${atleta.nome} \n Notas Obtidas: ${atleta.notas.join(",") } \n Média Válida: ${media} `;
```
