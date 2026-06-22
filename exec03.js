let funcionario = {
    nome: "João",
    cargo: "gerente",
    salario: 10000.00,
    anosExpeciencia: 1
}

for( let key in funcionario){
    console.log(`${key}: ${funcionario[key]}`)
}

let bonus = 0
if (funcionario.anosExpeciencia <= 2) {
    bonus = 0.05
} else if (funcionario.anosExpeciencia > 2 && funcionario.anosExpeciencia <= 5) {
    bonus = 0.10
}else {
    bonus = 0.15
}

const salario = funcionario.salario;
const anos = funcionario.anosExpeciencia;
let salarioBonus = salario * bonus


console.log("CÁLCULO DE BÔNUS")
console.log(`Tempo de casa: ${anos} anos`);
console.log(`Percentual aplicado: ${bonus * 100}%`);
console.log(`Valor do bônus: R$ ${salarioBonus.toFixed(2)}`);
console.log("------------------------------");