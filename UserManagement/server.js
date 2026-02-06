// server.js
// Servidor Express mínimo para demonstrar uso do controller MVC criado.

const express = require('express');
const controller = require('./controllers/userController');

const app = express();
const PORT = process.env.PORT || 3000;

// Permite receber JSON no body (como em `req.body` no demo)
app.use(express.json());

// Rota para criar usuário; usa o controller que já aceita (req, res)
app.post('/users', (req, res) => {
  // Aqui delegamos totalmente ao controller. Ele usa a `view`
  // para formatar a resposta.
  controller.createUser(req, res);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
