// Exercício 12: Atualizar Valores de Objetos em um Array
let carros = [
  { marca: "Ford", modelo: "Fiesta", ano: 2015 },
  { marca: "Chevrolet", modelo: "Onix", ano: 2017 },
  { marca: "Honda", modelo: "Civic", ano: 2019 }
];

carros.forEach(carro => carro.ano = 2025);

console.log(carros);