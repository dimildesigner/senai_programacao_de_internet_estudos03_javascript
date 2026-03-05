const prompt = require('prompt-sync')();

const nome = prompt("Qual e o seu nome? ");
// string literals - Crase: string literal, insere a variável dentro da string. Ex.: (`Olá, ${nome}!`)
// console.log(`Olá, ${nome}!`);

// concatenação - Aspas : string simples. Ex.: ("Olá, " + nome + "!")
console.log("Olá, " + nome + "!");

// NPM - Node Package Manager - Gerenciador de Pacotes do Node. npm install <nome do pacote>
