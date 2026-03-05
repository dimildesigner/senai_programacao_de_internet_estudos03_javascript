let nome = 'Eddie'
let sobrenome = 'Teixeira'

// Mostrar o nome e o sobrenome concatenados

// console.log(nome + " " + sobrenome)


// Mostrar o nome e o sobrenome com virgula, cria uma separação naturalmente
// console.log(nome,sobrenome)

let cpf = '353535363636'

// Convencional:

let textoFinal = "Nome: " + nome + "\nSobrenome: " + sobrenome + "\nCPF: " + cpf

console.log(textoFinal)

console.log("--------- | ---------")

// Template Literals:
// Texto pré-formatado e "mescla" string com variável


textoFinal = 
`Nome: ${nome}
Sobrenome: ${sobrenome}
CPF: ${cpf}`

console.log(textoFinal)