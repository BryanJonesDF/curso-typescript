/* eslint-disable */
// O comentário acima desliga o ESLint neste arquivo (variáveis de estudo não usadas).
// As anotações abaixo são redundantes de propósito: é só para aprender a sintaxe.

// Tipos básicos (primitivos)
let nome: string = 'Luiz';
let idade: number = 30;
let adulto: boolean = true;
let simbolo: symbol = Symbol('qualquer-symbol');
let big: bigint = 10n;

// Todos são number
let decimal: number = 10;
let hexadecimal: number = 0xf00d;
let binario: number = 0b1010;
let octal: number = 0o744;

// Arrays
let arrayDeNumeros: Array<number> = [1, 2, 3];
let arrayDeNumeros2: number[] = [1, 2, 3];
let arrayDeStrings: string[] = ['a', 'b'];

// Objetos (adulto é opcional)
let pessoa: { nome: string; idade: number; adulto?: boolean } = {
  nome: 'Luiz',
  idade: 30,
};

// Funções
function soma(x: number, y: number): number {
  return x + y;
}
const resultado = soma(2, 2);

const soma2: (x: number, y: number) => number = (x, y) => x + y;

console.log(nome, idade, adulto, simbolo, big);
console.log(decimal, hexadecimal, binario, octal);
console.log(arrayDeNumeros, arrayDeNumeros2, arrayDeStrings);
console.log(pessoa, resultado, soma2(3, 4));
