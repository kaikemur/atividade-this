/*Exercício 1: O Método Básico
Crie um objeto chamado calculadora. Ele deve ter uma propriedade valor iniciando em 0 e um método chamado adicionar. Esse método deve receber um número e somar ao valor do objeto usando a palavra-chave this.
O que fazer: Complete o código abaixo.*/

const calculadora = {
    valor: 0,
    adicionar: function() {
                console.log(`O  Valor ${this.valor + 10} `);
    }
};

calculadora.adicionar(10);
console.log(`${calculadora.valor = 10}`); // Deve exibir: 10

