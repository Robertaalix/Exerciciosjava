// Exercício 10: Função para Exibir um Objeto
let estudante = {
  nome: "Lucas",
  idade: 22,
  curso: "Ciência da Computação"
};

function exibirEstudante(est) {
  console.log(`O estudante ${est.nome} tem ${est.idade} anos e está cursando ${est.curso}.`);
}

exibirEstudante(estudante);