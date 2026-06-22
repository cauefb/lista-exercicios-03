let produto = {
    nome: "TV LED",
    preco: 3000.00,
    categoria: "eletronico",
    quantidadeEstoque: 12
}

for( let key in produto){
    console.log(`${key}: ${produto[key]}`)
}

produto.desconto = 10;

produto.preco = produto.preco - (produto.preco * produto.desconto /100)

console.log("===== Preço com desconto ====")
for( let key in produto){
    console.log(`${key}: ${produto[key]}`)
}
