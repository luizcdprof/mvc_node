// demo.js
// Arquivo de demonstração para executar este pequeno exemplo MVC em Node.js.
// Objetivo: arquivo de entrada (simula uma requisição) para que alunos vejam
// como o `controller`, `model` e `view` interagem.

// Importa o controlador responsável pela lógica de usuário
const controller = require('./controllers/userController');
// Importa a 'view' que formatará a resposta antes de imprimir
const view = require('./views/userView');

// --- Simulação de uma requisição HTTP ---
// Em aplicações reais com Express, `req` e `res` são objetos fornecidos pelo
// framework. Aqui os criamos manualmente para manter o exemplo simples.
// `req.body` contém os dados enviados pelo cliente (por exemplo, via POST).
const req = { body: { name: 'Aluno', email: 'aluno@exemplo.com', password: '123' } };

// `res` é um objeto que o controlador usa para enviar a resposta ao cliente.
// Em Express o `res` também permite definir status HTTP: `res.status(201).send(...)`.
// Aqui simulamos esse comportamento mínimo para que `controller.createUser`
// possa usar `res.status(...).send(...)` sem erro.
const res = {
	status(code) {
		this._status = code;
		return this;
	},
	send(msg) {
		// Mostramos no console o código HTTP simulado e a resposta formatada.
		console.log({ httpStatus: this._status || 200, body: view.formatResponse(msg) });
	}
};

// Chama a ação do controlador que cria o usuário. Em Express isso seria
// chamado quando uma rota recebe uma requisição (por exemplo, POST /users).
controller.createUser(req, res);

// Para executar este arquivo no terminal use:
//    node demo.js