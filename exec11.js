const fila = [];

// enqueue
function chegarPaciente(nome) {
  fila.push(nome);
  console.log(`Paciente chegou: ${nome}`);
  exibirFila();
}

// dequeue
function chamarProximo() {
  if (fila.length === 0) {
    console.log("Não há pacientes na fila.");
    return;
  }

  const pacienteChamado = fila.shift();
  console.log(`Chamando paciente: ${pacienteChamado}`);
  exibirFila();
}

// exibir fila
function exibirFila() {
  console.log("Fila atual:", fila.join(" -> ") || "vazia");
  console.log("----------------------");
}

// Simulação

chegarPaciente("Ana");
chegarPaciente("Bruno");
chegarPaciente("Carla");
chegarPaciente("Diego");
chegarPaciente("Eduarda");

chamarProximo();
chamarProximo();
chamarProximo();