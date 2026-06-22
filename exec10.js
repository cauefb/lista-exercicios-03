const historico = [];

// Push
function visitar(pagina) {
  historico.push(pagina);
  console.log(`Visitando: ${pagina}`);
  paginaAtual();
}

// Pop
function voltar() {
  if (historico.length > 1) {
    const paginaRemovida = historico.pop();
    console.log(`Voltando da página: ${paginaRemovida}`);
  } else {
    console.log("Não é possível voltar mais.");
  }

  paginaAtual();
}

// Peek
function paginaAtual() {
  const atual = historico[historico.length - 1];
  console.log(`Página atual: ${atual}`);
  console.log("-------------------");
}

// Simulação

visitar("Google");
visitar("YouTube");
visitar("GitHub");
visitar("Stack Overflow");

voltar();
voltar();