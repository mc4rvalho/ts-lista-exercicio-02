import leia = require('readline-sync')
import { Stack } from './Stack'

const pilha: Stack<string> = new Stack<string>()

let opcao: number

const usuario: string = leia.question("Digite o seu nome: ");

do {
  console.log('*******************************************');
  console.log(`       Bem vindo, ${usuario}.`);
  console.log('       1 - Adicionar Livro na Pilha');
  console.log('       2 - Listar todos os Livros');
  console.log('       3 - Mostrar livro da vez');
  console.log('       4 - Retirar Livro da Pilha');
  console.log('       0 - Sair');
  console.log('*******************************************');

  opcao = leia.questionInt('Entre com a opcao desejada: ')

  switch (opcao) {
    case 1:
      const livro = leia.question("\nDigite o nome: ");
      pilha.push(livro)

      console.log('\nPilha:');
      pilha.printStack();
      
      console.log(`Livro adicionado!`);
      break;

    case 2:
      console.log("\nLista de Livros na Pilha:");
      pilha.printStack()
      break;

    case 3:
      console.log("\nMostrar livro da vez:");
      console.log(pilha.peek());
      break;

    case 4:
      if (pilha.isEmpty()) {
        console.log('A pilha está vazia!');
      } else {
        const livrosNaPilha = pilha.pop()
        pilha.printStack()

        console.log(`O livro ${livrosNaPilha} foi retirado da pilha!`);
      }
      break;

    case 0:
      console.log(`\n${usuario}, obrigado por utilizar o programa! Programa Finalizado!`);
      break;

    default:
      console.log('\nOpção inválida!');
  }

} while (opcao !== 0)