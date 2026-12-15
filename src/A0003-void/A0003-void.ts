// Função sem retorno: void
function semRetorno(...args: string[]): void {
  console.log(args.join(' '));
}

semRetorno('Luiz', 'Otávio');

// Método sem retorno: void
const pessoa = {
  nome: 'Luiz',
  sobrenome: 'Otávio',

  exibirNome(): void {
    console.log(this.nome + ' ' + this.sobrenome);
  },
};

pessoa.exibirNome();

// Em execução, uma função void devolve undefined
const retorno = semRetorno('teste');
console.log(retorno);
