const orcamento = {
  alimentacao: {
    planejado: 800,
    gasto: 750
  },
  transporte: {
    planejado: 300,
    gasto: 350
  },
  lazer: {
    planejado: 400,
    gasto: 450
  },
  saude: {
    planejado: 200,
    gasto: 150
  }
};

let totalPlanejado = 0;
let totalGasto = 0;

console.log("=== Controle de Orçamento Mensal ===");

for (let categoria in orcamento) {
  let planejado = orcamento[categoria].planejado;
  let gasto = orcamento[categoria].gasto;

  totalPlanejado += planejado;
  totalGasto += gasto;

  if (gasto <= planejado) {
    console.log(
      `${categoria}: Dentro do orçamento (Planejado: R$${planejado}, Gasto: R$${gasto})`
    );
  } else {
    console.log(
      `${categoria}: Acima do orçamento (Planejado: R$${planejado}, Gasto: R$${gasto})`
    );
  }
}

// Calculando saldo geral
let saldo = totalPlanejado - totalGasto;

console.log("\n=== Resumo do Mês ===");
console.log(`Total planejado: R$${totalPlanejado}`);
console.log(`Total gasto: R$${totalGasto}`);
console.log(`Saldo final: R$${saldo}`);

if (saldo > 0) {
  console.log("Você economizou neste mês!");
} else if (saldo < 0) {
  console.log("Você gastou mais do que o planejado.");
} else {
  console.log("Você gastou exatamente o valor planejado.");
}