const alunos = [
  { nome: "Ana", nota: 8.5 },
  { nome: "Bruno", nota: 6.2 },
  { nome: "Carla", nota: 4.8 },
  { nome: "Diego", nota: 7.3 },
  { nome: "Eduarda", nota: 3.9 },
  { nome: "Felipe", nota: 5.5 }
];

let somaAprovados = 0;
let qtdAprovados = 0;

let somaReprovados = 0;
let qtdReprovados = 0;

console.log("=== Resultado dos Alunos ===");

// Classificação com for...of
for (const aluno of alunos) {
  let situacao;

  if (aluno.nota >= 7) {
    situacao = "Aprovado";
  } else if (aluno.nota >= 5) {
    situacao = "Recuperação";
  } else {
    situacao = "Reprovado";
  }

  console.log(
    `${aluno.nome} - Nota: ${aluno.nota} - ${situacao}`
  );
}

// Cálculo das médias com forEach
alunos.forEach((aluno) => {
  if (aluno.nota >= 7) {
    somaAprovados += aluno.nota;
    qtdAprovados++;
  }

  if (aluno.nota < 5) {
    somaReprovados += aluno.nota;
    qtdReprovados++;
  }
});

const mediaAprovados =
  qtdAprovados > 0 ? somaAprovados / qtdAprovados : 0;

const mediaReprovados =
  qtdReprovados > 0 ? somaReprovados / qtdReprovados : 0;

console.log("\n=== Médias ===");
console.log(`Média dos aprovados: ${mediaAprovados.toFixed(2)}`);
console.log(`Média dos reprovados: ${mediaReprovados.toFixed(2)}`);