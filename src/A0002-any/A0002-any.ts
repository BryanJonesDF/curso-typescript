/* eslint-disable */
// any: "qualquer coisa". Desliga a checagem do TS. Use só em último caso.

// ❌ any IMPLÍCITO: com strict: true, dá erro
// function showMessageImplicit(msg) {
//   return msg;
// }

// any EXPLÍCITO: o TS aceita tudo e não te protege de nada
function showMessageAny(msg: any) {
  return msg;
}

console.log(showMessageAny([1, 2, 3]));
console.log(showMessageAny('Olá'));
console.log(showMessageAny(1));

// O any CONTAMINA: o retorno também é any
const resultado = showMessageAny('texto');
// resultado.metodoQueNaoExiste(); // TS não reclama... e quebra ao executar!

// ✅ Tipado: o TS protege
function showMessage(msg: string) {
  return msg;
}

console.log(showMessage('Olá, tipado!'));
// console.log(showMessage([1, 2, 3])); // ❌ erro: number[] não é string
