const musicas = [
  {
    titulo: "Shape of You",
    artista: "Ed Sheeran",
    duracao: 233
  },
  {
    titulo: "Blinding Lights",
    artista: "The Weeknd",
    duracao: 200
  },
  {
    titulo: "As It Was",
    artista: "Harry Styles",
    duracao: 167
  },
  {
    titulo: "Flowers",
    artista: "Miley Cyrus",
    duracao: 200
  }
];

// Função para converter segundos em mm:ss
function formatarTempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const segundosRestantes = segundos % 60;

  return `${minutos}:${String(segundosRestantes).padStart(2, "0")}`;
}

console.log("=== Playlist ===");

// Exibindo as músicas com for...of
for (const musica of musicas) {
  console.log(
    `${musica.artista} — ${musica.titulo} (${formatarTempo(musica.duracao)})`
  );
}

// Somando a duração total com forEach
let duracaoTotal = 0;

musicas.forEach((musica) => {
  duracaoTotal += musica.duracao;
});

console.log("\nDuração total da playlist:");
console.log(formatarTempo(duracaoTotal));