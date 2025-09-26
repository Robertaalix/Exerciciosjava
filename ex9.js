// Exercício 9: Iterar sobre as Propriedades de um Objeto
let produto = {
  nome: "Notebook",
  preco: 3500,
  quantidade: 5
};

for (let chave in produto) {
  console.log(chave + ": " + produto[chave]);
}