/* eslint-disable */
// Tupla: array com tamanho e tipos FIXOS por posição

const dadosCliente1: [number, string] = [1, 'Luiz'];
dadosCliente1[0] = 100; // ✅ continua number
dadosCliente1[1] = 'Carlos'; // ✅ continua string
// dadosCliente1[1] = 200; // ❌ number não é string
// dadosCliente1[2] = 'Otávio'; // ❌ a tupla não tem índice 2

// Elemento opcional
const dadosCliente2: [number, string, string?] = [1, 'Luiz'];

// Rest: depois das duas primeiras posições, quantas strings quiser
const dadosCliente3: [number, string, ...string[]] = [1, 'Luiz', 'Otávio', 'Miranda'];

// ⚠️ O furo: pop (e push) passam despercebidos
dadosCliente1.pop();
console.log(dadosCliente1); // a tupla "quebrou" e o TS não percebeu

// readonly: tupla imutável
const dadosCliente4: readonly [number, string] = [1, 'Luiz'];
// dadosCliente4[0] = 2; // ❌ readonly
// dadosCliente4.pop(); // ❌ pop não existe em readonly

// Arrays readonly (duas formas iguais)
const array1: readonly string[] = ['Luiz', 'Otávio'];
const array2: ReadonlyArray<string> = ['Luiz', 'Otávio'];
// array1.push('Miranda'); // ❌

console.log(dadosCliente2);
console.log(dadosCliente3);
console.log(dadosCliente4);
console.log(array1, array2);
