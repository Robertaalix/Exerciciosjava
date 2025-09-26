// Exercício 13: Encontrar um Objeto em um Array
let pessoas = [
  { nome: "João", idade: 25, cidade: "São Paulo" },
  { nome: "Maria", idade: 32, cidade: "Rio de Janeiro" },
  { nome: "Carlos", idade: 28, cidade: "Belo Horizonte" }
];

let pessoaEncontrada = pessoas.find(p => p.idade > 30);

if (pessoaEncontrada) {
  console.log("Pessoa encontrada:", pessoaEncontrada.nome);
} else {
  console.log("Nenhuma pessoa com idade > 30 encontrada.");
}