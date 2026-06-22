const inventario = {
  espada: 1,
  pocao: 5,
  escudo: 2
};

// Listando o inventário
console.log("=== Inventário do Jogador ===");

for (let item in inventario) {
  console.log(`${item}: ${inventario[item]}`);
}

// Usuário escolhe um item para usar
let itemEscolhido = prompt("Qual item deseja usar?");

// Verifica se o item existe no inventário
if (itemEscolhido in inventario) {
  if (inventario[itemEscolhido] > 0) {
    inventario[itemEscolhido]--;
    console.log(
      `${itemEscolhido} utilizado! Quantidade restante: ${inventario[itemEscolhido]}`
    );
  } else {
    console.log("Item esgotado!");
  }
} else {
  console.log("Item não encontrado no inventário.");
}

// Inventário atualizado
console.log("\n=== Inventário Atualizado ===");

for (let item in inventario) {
  console.log(`${item}: ${inventario[item]}`);
}