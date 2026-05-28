const prompt = require("prompt-sync")();

let opcao = 0;

function triangulo() {
    const base = Number(prompt("Digite o valor da base (CM): "))
    const altura = Number(prompt("Digite o valor da altura (CM): "))
    console.log("A área do triangulo é:", (base * altura) / 2)
}

function retangulo() {
    const base = Number(prompt("Digite o valor da base (CM): "))
    const altura = Number(prompt("Digite o valor da altura (CM): "))
    console.log("A área do retangulo é:", base * altura)
}

function quadrado() {
    const lado = Number(prompt("Digite o valor de um lado (CM): "))
    console.log("A área do quadrado é:", lado**2)
}

function trapezio() {
    const baseMaior = Number(prompt("Digite o valor da base maior (CM): "))
    const baseMenor = Number(prompt("Digite o valor da base menor (CM): "))
    const altura = Number(prompt("Digite o valor da altura (CM): "))
    console.log("A área do trapezio é:", ((baseMaior + baseMenor) * altura) / 2)
}

function circulo() {
    const raio = Number(prompt("Digite o valor do raio (CM): "))
    console.log("A área do circulo é:", (3.14 * raio**2))
}

while (opcao !== 6) {

    console.log(
    "---------CALCULADORA GEOMÉTRICA---------" + "\n" +
    "1. Área do Triângulo" + "\n" +
    "2. Área do Retângulo" + "\n" +
    "3. Área do Quadrado" + "\n" +
    "4. Área do Trapézio" + "\n" +
    "5. Área do Círculo" + "\n" +
    "6. Sair"
    );

    opcao = Number(prompt("Selecione o que você quer calcular: "))

    if (opcao === 1) {
        triangulo()
    } else if (opcao === 2) {
        retangulo()
    } else if (opcao === 3) {
        quadrado()
    } else if (opcao === 4) {
        trapezio()
    } else if (opcao === 5) {
        circulo()
    } else if (opcao === 6) {
        console.log("Encerrando calculadora!")
    }

}