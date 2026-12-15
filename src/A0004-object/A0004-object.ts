// 1) Deixe o TS inferir a forma (melhor opção na maioria dos casos)
const objetoA = {
  chaveA: 'Valor A',
  chaveB: 'Valor B',
};
objetoA.chaveA = 'Outro valor'; // ✅ chave existe e continua string
// objetoA.chaveC = 'Nova chave'; // ❌ chaveC não existe no tipo inferido

// 2) Evite: Object perde a forma do objeto
// const objetoRuim: Object = { chaveA: 'A' };
// console.log(objetoRuim.chaveA); // ❌ o TS não sabe mais que chaveA existe

// 3) Objeto "aberto": Record<string, unknown>
const objetoAberto: Record<string, unknown> = {
  chaveA: 'Valor A',
};
objetoAberto.chaveC = 'Posso criar';
objetoAberto.qualquerCoisa = 123;

// 4) readonly + obrigatória + opcional + index signature
const objetoB: {
  readonly chaveA: string;
  chaveB: string;
  chaveC?: string;
  [key: string]: unknown;
} = {
  chaveA: 'Valor A',
  chaveB: 'Valor B',
};

objetoB.chaveB = 'Outro valor B'; // ✅
objetoB.chaveC = 'Agora existe'; // ✅ opcional
objetoB.chaveD = 'Qualquer chave nova'; // ✅ index signature
// objetoB.chaveA = 'Não pode'; // ❌ readonly

console.log(objetoA);
console.log(objetoAberto);
console.log(objetoB);
