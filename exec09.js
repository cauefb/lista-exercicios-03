const contatos = [
  {
    nome: "Ana Silva",
    telefone: "(11) 99999-1111",
    email: "ana@email.com"
  },
  {
    nome: "Bruno Souza",
    telefone: "(11) 99999-2222",
    email: "bruno@email.com"
  },
  {
    nome: "Carla Santos",
    telefone: "(11) 99999-3333",
    email: "carla@email.com"
  }
];

console.log("=== Lista de Contatos ===");

contatos.forEach((contato) => {
  console.log(
    `${contato.nome} | ${contato.telefone} | ${contato.email}`
  );
});

const nomeBusca = "Carla Santos";

let encontrado = false;

for (const contato of contatos) {
  if (contato.nome === nomeBusca) {
    console.log("\n=== Contato Encontrado ===");
    console.log(`Nome: ${contato.nome}`);
    console.log(`Telefone: ${contato.telefone}`);
    console.log(`E-mail: ${contato.email}`);

    encontrado = true;
    break;
  }
}

if (!encontrado) {
  console.log("Contato não encontrado.");
}