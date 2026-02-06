// server.js
// Servidor Express mínimo para demonstrar uso do controller MVC criado.

const express = require('express');
const controller = require('./controllers/userController');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Permite receber JSON no body (como em `req.body` no demo)
// IMPORTANTE: este middleware deve ser registrado antes das rotas que
// dependem de `req.body` (por exemplo, POST /users).
app.use(express.json());

// Serve arquivos estáticos na pasta `public`.
// - O `index.html` será servido automaticamente na raiz `/`.
// - Arquivos como `/style.css` serão atendidos a partir de `public/style.css`.
app.use(express.static(path.join(__dirname, 'public')));

// Rota para criar usuário; usa o controller que já aceita (req, res)
app.post('/users', (req, res) => {
  // Aqui delegamos totalmente ao controller. Ele usa a `view`
  // para formatar a resposta.
  controller.createUser(req, res);
});

// Retorna lista de usuários (para o botão "Listar usuários" da UI)
app.get('/users', (req, res) => {
  controller.listUsers(req, res);
});

// A pasta `public` contém `index.html` e `style.css` — o Express já irá
// servir `index.html` automaticamente na raiz.

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
