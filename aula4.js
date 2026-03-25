// const pessoa = {
//     nome: "Gabriel",
//     idade: 67,
//     falar: function() {
//         console.log(`Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos`)
//     }
// }

// pessoa.falar()

// pessoa.nome = "João"
// console.log(pessoa.nome)
// console.log(pessoa["nome"])

const prompt = require("prompt-sync")();

//1- carro
// const carro = {
//     marca: "Chevrolet",
//     modelo: "Hatch",
//     ano: 1983,
//     dizer: function() {
//         console.log(`O modelo do carro é ${this.modelo}`)
//     }
// }

// carro.dizer()

//2- aluno
// const aluno = {
//     nome: "Gabriel",
//     idade: 16,
//     falar: function() {
//         console.log(`Meu nome é ${this.nome} e tenho ${this.idade} anus`)
//     }
// }
// aluno.idade = 17;

// aluno.falar()

//3- produto
// const produto = {
//     nome: "Chocolate",
//     preco: 12.99,
//     contar: function() {
// console.log(`O produto ${this.nome} e custa ${this.preco}`)
//     }
// }

// produto.contar()

//4-pesso
// const pessoa = {
//     nome: "Gabriel",
//     idade: 35,
//     dizer: function() {
//         console.log(`${this.idade}`)
//     }
// }

// console.log(pessoa.nome)
// console.log(pessoa["nome"])

//5- pessoa
// const pessoa = {
//     nome: "Gabriel",
//     idade: 67,
//     falar: function() {
//         console.log(`Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos`)
//     }
// }

// pessoa.falar()

//6- Carro
// const carro = {
//     marca: "Chevrolet",
//     modelo: "Hatch",
//     ano: 1983,
//     dizer: function() {
//         console.log(`O modelo do carro é ${this.modelo} - ${this.ano}`)

// carro.dizer()

//7= preço
// const produto = {
//     nome: "Chocolate",
//     preco: 50,
//     contar: function() {
// console.log(`O produto ${this.nome} e custa ${this.preco}`)
//     }
// }
//produto.preco = 80;

// produto.contar()

//8-aluno
// const aluno = {
//     nome: "Fabio",
//     dizer: function() {
//         console.log(this.aluno)
//     }
// }

// aluno.nota = 8;

// console.log(aluno)

//9-not e col
// const pessoa = {
//     nome: "Gabriel",
//     idade: 35,
//     dizer: function() {
//         console.log(`${this.idade}`)
//     }
// }

// console.log(pessoa.nome)
// console.log(pessoa["nome"])

//10- saudaçao
// const pessoa = {
//     falar: function() {
//         console.log("Olá!")
//     }
// }

//11- meu nome é
// const cara = {
//     nome: "João",
//     dizer: function() {
//         console.log(`Meu nome é ${this.nome}`)
//     }
// }

// cara.dizer()

//12-produto
// const produto = {
//     nome: "33kg de batata doce",
//     preco: 100,
//     desconto: function() {
//         let desconto = 0.10
//         let total = this.preco - (this.preco * desconto)

//         console.log(`O total da sua compra deu: ${total}`)
//     }
// }

// produto.desconto()

//13- array de notas
// const aluno = {
//     nome: "João",
//     notas: [6, 6, 6],
//     mostrar: function() {
//         console.log(`Minhas notas são ${this.notas}`)
//     }
// }

// aluno.mostrar()

//14- for in
// const pessoa = {
//     nome: "Gabriel",
//     idade: 16,
//     altura: 1.71,
//     peso: 25,
//     mostrar: function() {
//         console.log(`${this.nome}, ${this.idade}, ${this.altura}, ${this.peso}`)
//     }
// }

//         for (propriedade in pessoa) {
// console.log(propriedade)
//         }

//15- notas
// const aluno = {
//     nome: "Gabriel",
//     notas: [6,6,6],
//     media: function() {
//         let soma = this.notas[0] + this.notas[1] + this.notas[2];
//         let media = soma / this.notas.length;

//         console.log(media);
//     }
// }

// aluno.media();

//16 - aprovados

// const turma = {
//   alunos: [
//     { nome: "Gabriel", notas: 8 },
//     { nome: "João", notas: 6 },
//     { nome: "Fábio", notas: 7}
//   ],
// };

// const aprovados = turma.alunos.filter(alunos => alunos.notas >= 7);


// console.log(aprovados);


//17-banco
// const contaBancaria = {
//     saldo: 1000,
    
//     depositar(valor) {
//         if (valor > 0) {
//             this.saldo += valor;
//             console.log(`Depósito de R$${valor} realizado. Saldo atual: R$${this.saldo}`);
//         } else {
//             console.log("O valor do depósito deve ser maior que 0.");
//         }
//     },

    
//     sacar(valor) {
//         if (valor > 0 && valor <= this.saldo) {
//             this.saldo -= valor;
//             console.log(`Saque de R$${valor} realizado. Saldo atual: R$${this.saldo}`);
//         } else if (valor > this.saldo) {
//             console.log("Saldo insuficiente para saque.");
//         } else {
//             console.log("O valor do saque deve ser maior que 0.");
//         }
//     }
// };

// contaBancaria.depositar(500); 
// contaBancaria.sacar(300);     

//18-log
// const usuario = {
//     nome: "João",
//     logado: false,

//     login() {
//         if (!this.logado) {
//             this.logado = true;
//             console.log(`${this.nome} fez login com sucesso!`);
//         } else {
//             console.log(`${this.nome} já está logado.`);
//         }
//     },

    
//     logout() {
//         if (this.logado) {
//             this.logado = false;
//             console.log(`${this.nome} fez logout com sucesso!`);
//         } else {
//             console.log(`${this.nome} não está logado.`);
//         }
//     }
// };

// usuario.login();   
// usuario.login();   
// usuario.logout();  
// usuario.logout();  

//19-cidade

// const pessoa = {
//     endereco: {
//         cidade: "Caxias do sul",
//         estado: "RS"
//     }
// }

// console.log(pessoa.endereco.cidade)

//20- produtos
// const produtos = [
//   { nome: "Camiseta", preco: 50 },
//   { nome: "Tênis", preco: 150 },
//   { nome: "Relógio", preco: 200 },
//   { nome: "Boné", preco: 80 }
// ];

// const produtosCaros = produtos.filter(produto => produto.preco > 100);

// console.log(produtosCaros);

//21,22,23- usuaeios
// const sistema = {
//   usuarios: [],

//   adicionarUsuario: function(nome) {
//     if (this.usuarios.includes(nome)) {
//       console.log(`O usuário "${nome}" já existe!`);
//       return false; 
//     }
//     this.usuarios.push(nome);
//     console.log(`Usuário "${nome}" adicionado com sucesso!`);
//     return true; 
//   },


//   listarUsuarios: function() {
//     if (this.usuarios.length === 0) {
//       console.log("Nenhum usuário cadastrado.");
//     } else {
//       console.log("Usuários cadastrados:");
//       this.usuarios.forEach((usuario, index) => {
//         console.log(`${index + 1}. ${usuario}`);
//       });
//     }
//   }
// };

// sistema.adicionarUsuario("Alice");
// sistema.adicionarUsuario("Bob");
// sistema.adicionarUsuario("Alice");
// sistema.listarUsuarios();

//24- carrinho
// const carrinho = {
//   produtos: [],


//   adicionar: function(produto) {
//     this.produtos.push(produto);
//     console.log(`Produto "${produto.nome}" adicionado!`);
//   },


//   remover: function(nome) {
//     const index = this.produtos.findIndex(p => p.nome === nome);
//     if (index !== -1) {
//       this.produtos.splice(index, 1);
//       console.log(`Produto "${nome}" removido!`);
//     } else {
//       console.log(`Produto "${nome}" não encontrado no carrinho.`);
//     }
//   },


//   total: function() {
//     const soma = this.produtos.reduce((acc, produto) => acc + produto.preco, 0);
//     console.log(`Total do carrinho: R$ ${soma.toFixed(2)}`);
//     return soma;
//   }
// };


// carrinho.adicionar({ nome: "Camisa", preco: 59.90 });
// carrinho.adicionar({ nome: "Calça", preco: 120.00 });
// carrinho.total();          
// carrinho.remover("Camisa");
// carrinho.total();          

//25- alunos
// const sistemaNotas = {
//   alunos: [],
//   cadastrarAluno: function(nome, notas) {

//     if (this.alunos.some(a => a.nome === nome)) {
//       console.log(`O aluno "${nome}" já está cadastrado!`);
//       return;
//     }
//     this.alunos.push({ nome, notas });
//     console.log(`Aluno "${nome}" cadastrado com sucesso!`);
//   },

//   calcularMedia: function(aluno) {
//     const soma = aluno.notas.reduce((acc, nota) => acc + nota, 0);
//     return soma / aluno.notas.length;
//   },

//   mostrarAprovados: function() {
//     console.log("Alunos aprovados:");
//     this.alunos.forEach(aluno => {
//       const media = this.calcularMedia(aluno);
//       if (media >= 7) {
//         console.log(`${aluno.nome} - Média: ${media.toFixed(2)}`);
//       }
//     });
//   }
// };


// sistemaNotas.cadastrarAluno("Alice", [8, 7.5, 9]);
// sistemaNotas.cadastrarAluno("Bob", [6, 5.5, 7]);
// sistemaNotas.cadastrarAluno("Carlos", [7, 8, 7.5]);

// sistemaNotas.mostrarAprovados();

//26-banco
// const banco = {
//   contas: [],

//   criarConta: function(nome, saldoInicial = 0) {
//     if (this.contas.some(c => c.nome === nome)) {
//       console.log(`Conta "${nome}" já existe!`);
//       return;
//     }
//     this.contas.push({ nome, saldo: saldoInicial });
//     console.log(`Conta de "${nome}" criada com saldo R$ ${saldoInicial.toFixed(2)}`);
//   },

//   consultarSaldo: function(nome) {
//     const conta = this.contas.find(c => c.nome === nome);
//     if (!conta) {
//       console.log(`Conta "${nome}" não encontrada.`);
//       return null;
//     }
//     console.log(`Saldo de "${nome}": R$ ${conta.saldo.toFixed(2)}`);
//     return conta.saldo;
//   },

  
//   transferir: function(de, para, valor) {
//     const contaDe = this.contas.find(c => c.nome === de);
//     const contaPara = this.contas.find(c => c.nome === para);

//     if (!contaDe) {
//       console.log(`Conta de origem "${de}" não encontrada.`);
//       return;
//     }
//     if (!contaPara) {
//       console.log(`Conta de destino "${para}" não encontrada.`);
//       return;
//     }
//     if (valor <= 0) {
//       console.log("O valor da transferência deve ser maior que zero.");
//       return;
//     }
//     if (contaDe.saldo < valor) {
//       console.log(`Saldo insuficiente em "${de}".`);
//       return;
//     }

//     contaDe.saldo -= valor;
//     contaPara.saldo += valor;
//     console.log(`Transferência de R$ ${valor.toFixed(2)} de "${de}" para "${para}" realizada com sucesso!`);
//   }
// };

// banco.criarConta("Alice", 500);
// banco.criarConta("Bob", 300);

// banco.consultarSaldo("Alice");
// banco.consultarSaldo("Bob");  

// banco.transferir("Alice", "Bob", 200);

// banco.consultarSaldo("Alice"); 
// banco.consultarSaldo("Bob");  