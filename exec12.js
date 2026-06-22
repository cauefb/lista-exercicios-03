class No {
  constructor(valor) {
    this.valor = valor;
    this.proximo = null;
  }
}

class ListaLigada {
  constructor() {
    this.inicio = null;
  }

  // adicionar no final
  adicionar(tarefa) {
    const novoNo = new No(tarefa);

    if (!this.inicio) {
      this.inicio = novoNo;
      return;
    }

    let atual = this.inicio;
    while (atual.proximo) {
      atual = atual.proximo;
    }

    atual.proximo = novoNo;
  }

  // remover por valor
  remover(tarefa) {
    if (!this.inicio) return;

    // se for o primeiro
    if (this.inicio.valor === tarefa) {
      this.inicio = this.inicio.proximo;
      return;
    }

    let atual = this.inicio;

    while (atual.proximo && atual.proximo.valor !== tarefa) {
      atual = atual.proximo;
    }

    if (atual.proximo) {
      atual.proximo = atual.proximo.proximo;
    }
  }

  // exibir lista
  exibir() {
    let atual = this.inicio;
    let resultado = "";

    while (atual) {
      resultado += atual.valor + " -> ";
      atual = atual.proximo;
    }

    resultado += "null";
    console.log(resultado);
  }
}


const lista = new ListaLigada();

// Adicionando tarefas
lista.adicionar("Estudar JavaScript");
lista.adicionar("Fazer exercícios");
lista.adicionar("Responder e-mails");
lista.adicionar("Treinar corrida");

console.log("=== Lista Inicial ===");
lista.exibir();

// Removendo uma tarefa
lista.remover("Responder e-mails");

console.log("\n=== Lista Após Remoção ===");
lista.exibir();