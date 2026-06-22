const produtos = [
  { nome: "Notebook", preco: 3500, quantidade: 5 },
  { nome: "Mouse", preco: 80, quantidade: 20 },
  { nome: "Teclado", preco: 150, quantidade: 15 },
  { nome: "Monitor", preco: 900, quantidade: 8 },
  { nome: "Headset", preco: 250, quantidade: 10 }
];

let valorTotalEstoque = 0;

console.log("=== Relatório de Estoque ===");

produtos.forEach((produto) => {
  const valorProduto = produto.preco * produto.quantidade;

  valorTotalEstoque += valorProduto;

  console.log(
    `${produto.nome} | Preço: R$ ${produto.preco.toFixed(2)} | ` +
    `Quantidade: ${produto.quantidade} | ` +
    `Valor em estoque: R$ ${valorProduto.toFixed(2)}`
  );
});

console.log("\n=== Resumo Geral ===");
console.log(
  `Valor total de todo o estoque: R$ ${valorTotalEstoque.toFixed(2)}`
);