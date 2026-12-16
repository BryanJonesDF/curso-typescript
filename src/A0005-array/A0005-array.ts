// Duas formas iguais de tipar arrays: Array<T> e T[]

function multiplicaArgs(...args: Array<number>): number {
  return args.reduce((ac, valor) => ac * valor, 1);
}

function concatenaStrings(...args: string[]): string {
  return args.reduce((ac, valor) => ac + valor, '');
}

function toUpperCase(...args: string[]): string[] {
  return args.map((valor) => valor.toUpperCase());
}

const resultado = multiplicaArgs(1, 2, 3);
const concatenacao = concatenaStrings('a', 'b', 'c');
const maiusculas = toUpperCase('a', 'b', 'c');

console.log(resultado);
console.log(concatenacao);
console.log(maiusculas);
