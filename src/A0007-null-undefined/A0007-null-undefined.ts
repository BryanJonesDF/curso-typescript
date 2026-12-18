// 1) undefined: "ainda não foi definido"
let x;
if (typeof x === 'undefined') x = 20;
console.log(x * 2); // aqui o TS já sabe que x é number

// 2) Parâmetro opcional => pode ser undefined
function criaPessoa(
  nome: string,
  sobrenome?: string,
): { nome: string; sobrenome?: string } {
  return { nome, sobrenome };
}

const pessoa = criaPessoa('Luiz');
// console.log(pessoa.sobrenome.toUpperCase()); // ❌ possibly 'undefined'

if (pessoa.sobrenome) {
  console.log(pessoa.sobrenome.toUpperCase()); // ✅ checado antes
}
console.log(pessoa.sobrenome?.toUpperCase() ?? 'Sem sobrenome');

// 3) null: o DESENVOLVEDOR decide que "não há valor"
function quadradoDe(x: unknown): number | null {
  if (typeof x === 'number') return x * x;
  return null;
}

const quadradoDeDois = quadradoDe(2);
const quadradoDeString = quadradoDe('2');

// console.log(quadradoDeDois * 100); // ❌ possibly 'null'

if (quadradoDeDois === null) {
  console.log('Conta inválida');
} else {
  console.log(quadradoDeDois * 100); // aqui é number
}

if (quadradoDeString === null) {
  console.log('Conta inválida');
} else {
  console.log(quadradoDeString * 100);
}
