import leia = require('readline-sync')
import { Queue } from './Queue'

const fila: Queue<string> = new Queue<string>()

let opcao: number

const usuario: string = leia.question("Digite o seu nome: ");

do {
  console.log('\n*******************************************');
  console.log(`       Bem vindo, ${usuario}.`);
  console.log('       1 - Adicionar Cliente na Fila');
  console.log('       2 - Listar todos os Clientes');
  console.log('       3 - Retirar Cliente da Fila');
  console.log('       0 - Sair');
  console.log('*******************************************');

  opcao = leia.questionInt('Entre com a opção desejada: ')

  switch (opcao) {
    case 1:
      const nome = leia.question("\nDigite o nome: ");
      fila.enqueue(nome);

      console.log("\nFila:");
      fila.printQueue();

      console.log("\nCliente Adicionado!");
      break;

    case 2:
      console.log("\nLista de Clientes na Fila:");
      fila.printQueue();
      break;

    case 3:
      if (fila.isEmpty()) {
        console.log("\nA Fila está vazia!");
      } else {
        const clienteChamado = fila.dequeue();

        console.log("\nFila:");
        fila.printQueue();

        console.log(`\nO Cliente ${clienteChamado} foi chamado!`);
      }
      break;

    case 0:
      console.log(`\n${usuario}, obrigado por utilizar o programa! Programa Finalizado!`);
      break;

    default:
      console.log('\nOpção inválida!');
  }

} while (opcao !== 0)