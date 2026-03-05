// Outro tipo de dado é o number
// você não precisa definir o tipo de dado ao criar a variável,
// pois o JavaScript tem "tipagem dinâmica", ou seja,
// ele assume o tipo de dado automático

console.log("--------- operador de SOMA ---------")

let x = 8
let y = 9

let resultado = x + y // operador de SOMA

console.log(resultado)

console.log("\n")

console.log("--------- operador de CONCATENAÇÃO ---------")

let a = "8"
let b ="9"
let outroResultado = a + b // operador de CONCATENAÇÃO

console.log(outroResultado)

console.log("\n")

console.log("--------- Tipagem ---------")


console.log(typeof(resultado)) //"typeof" para verificar a tipagem

console.log("--------- .. ---------")

console.log(typeof(outroResultado))

// Conversão de tipos
// Usando "parseInt" para transformar um string em um number

a = parseInt(a)
b = parseInt(b)
novoResultado = a + b 

console.log("--------- .. ---------")

console.log(typeof(novoResultado))

console.log("\n")

console.log("--------- Operações Matemática ---------")

console.log(b + a) // Soma
console.log(b - a) // Subtração
console.log(b * a) // Multiplicação
console.log(b / a) // Divisão
console.log(b % a) // Resto da divisão
console.log(b ** a) // Potencia

console.log("\n")

console.log("--------- parseInt na divisão ---------")

console.log(parseInt(b / a)) // parseInt Divisão