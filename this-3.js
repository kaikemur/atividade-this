/*Exercício 3: O Erro da Arrow Function no Objeto
Um iniciante tentou criar um objeto carro usando Arrow Function para economizar código, mas o this.marca não funciona.
O que fazer: Explique por que o código abaixo falha (comente no código) e altere para o formato de função tradicional (ou método encurtado do ES6) para que ele funcione.*/

const carro = {
    marca: "Toyota",
    exibirMarca: function () {
        console.log("A marca do carro é: " + this.marca);
    }
};

carro.exibirMarca(); // Exibe: "A marca do carro é: undefined"

/* O codigo nao lendo uma função pois o "=>" não e function */