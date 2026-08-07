console.log("BÁSICO");

console.log("Exercício 1");
function dobrar(numero) {
  return numero * 2;
}
console.log(dobrar(5));

// ---------- Exercício 2 ----------
console.log("Exercício 2");
function saudacao(nome) {
  return "Olá, " + nome + "!";
}
console.log(saudacao("Maria"));

// ---------- Exercício 3 ----------
console.log("Exercício 3");
function ehMaiorDeIdade(idade) {
  if (idade >= 18) {
    return true;
  } else {
    return false;
  }
}
console.log(ehMaiorDeIdade(20));
console.log(ehMaiorDeIdade(15));

// ---------- Exercício 4 ----------
console.log("Exercício 4");
function mediaDuasNotas(nota1, nota2) {
  return (nota1 + nota2) / 2;
}
console.log(mediaDuasNotas(7, 9));

// ---------- Exercício 5 ----------
console.log("Exercício 5");
function quadrado(numero) {
  return numero * numero;
}
console.log(quadrado(4));

// Reescrita como arrow function
const quadradoArrow = (numero) => numero * numero;
console.log(quadradoArrow(4));


console.log("INTERMEDIÁRIO");

// ---------- Exercício 1 ----------
console.log("Exercício 1");
function calcularPreco(preco, quantidade = 1) {
  return preco * quantidade;
}
console.log(calcularPreco(10));
console.log(calcularPreco(10, 3));

// ---------- Exercício 2 ----------
console.log("Exercício 2");
function apresentar(nome, idade) {
  return `Meu nome é ${nome} e tenho ${idade} anos.`;
}
console.log(apresentar("Ana", 28));

// ---------- Exercício 3 ----------
console.log("Exercício 3");
function maiorEntreTres(a, b, c) {
  let maior = a;
  if (b > maior) {
    maior = b;
  }
  if (c > maior) {
    maior = c;
  }
  return maior;
}
console.log(maiorEntreTres(4, 9, 7));

// ---------- Exercício 4 ----------
console.log("Exercício 4");
function contarVogais(palavra) {
  const vogais = "aeiouAEIOU";
  let contador = 0;
  for (let i = 0; i < palavra.length; i++) {
    if (vogais.includes(palavra[i])) {
      contador++;
    }
  }
  return contador;
}
console.log(contarVogais("Javascript"));

// ---------- Exercício 5 ----------
console.log("Exercício 5");
function somarTudo(...numeros) {
  return numeros.reduce((soma, atual) => soma + atual, 0);
}
console.log(somarTudo(1, 2, 3, 4, 5));

// ---------- Exercício 6 ----------
console.log("Exercício 6");
let total = 100;

function adicionar(valor) {
  let total = 0;
  total = total + valor;
  console.log("total local = ", total);
}

adicionar(50);
console.log("total global = ", total);


console.log("DESAFIO");

// ---------- Exercício 1 ----------
console.log("Exercício 1");
function executarOperacao(a, b, operacao) {
  return operacao(a, b);
}

const soma = (a, b) => a + b;
const subtracao = (a, b) => a - b;
const multiplicacao = (a, b) => a * b;

console.log("5 + 3 = ", executarOperacao(5, 3, soma));
console.log("5 - 3 = ", executarOperacao(5, 3, subtracao));
console.log("5 * 3 =", executarOperacao(5, 3, multiplicacao));

// ---------- Exercício 2 ----------
console.log("Exercício 2");
function filtrarPares(numeros) {
  return numeros.filter((numero) => numero % 2 === 0);
}
console.log(filtrarPares([1, 2, 3, 4, 5, 6]));

// ---------- Exercício 3 ----------
console.log("Exercício 3");
function criarSaudacao(saudacaoBase) {
  return function (nome) {
    return `${saudacaoBase}, ${nome}!`;
  };
}
console.log(criarSaudacao("Bom dia")("Carlos"));

// ---------- Exercício 4 ----------
console.log("Exercício 4");
function criarContador() {
  let contador = 0;
  return function () {
    contador++;
    return contador;
  };
}

const contador1 = criarContador();
console.log(contador1());
console.log(contador1());
console.log(contador1());