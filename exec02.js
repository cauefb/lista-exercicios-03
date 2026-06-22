let personagens = [    
    {
    nome: "Luke",
    vida: 100,
    ataque: 80,
    defesa: 86
    },
    {
    nome: "Obiwan",
    vida: 90,
    ataque: 100,
    defesa: 90
    }
]

let cont = 0
for (const atributo in personagens[cont]) {
  console.log(
    atributo,
    personagens[0][atributo],
    personagens[1][atributo]
  )
  cont++
}

let poderPersonagem1 = personagens[0].ataque + personagens[0].vida + personagens[0].defesa
let poderPersonagem2 = personagens[1].ataque + personagens[1].vida + personagens[1].defesa

if(poderPersonagem1 > poderPersonagem2){
    console.log("o personagem" + personagens[0].nome + "porder tem o poder total maior.")
} else if (poderPersonagem1 < poderPersonagem2)
{
    console.log("o personagem " + personagens[1].nome + " porder tem o poder total maior.")
} else {
    console.log("Tivemos um empate no poder total dos personagens.")
}

