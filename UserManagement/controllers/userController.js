// controllers/userController.js
// Controlador (Controller) — papel:
// 1) Receber a requisição (via Express: `req`, `res`).
// 2) Aplicar regras/validações mínimas.
// 3) Consultar/alterar o Model (aqui, o DB em memória).
// 4) Delegar a formatação da resposta para a View.
// Este arquivo é intencionalmente simples para facilitar a leitura dos alunos.

// Importa o 'model' do usuário. Neste exemplo o model é apenas um objeto
// que descreve como esperamos os campos do usuário; em uma aplicação real
// esse módulo poderia conter funções de acesso a banco de dados.
const userModel = require('../models/userModel');
// Importa o db em memória (SQLite) e a view
const db = require('../models/db');
const view = require('../views/userView');

// `createUser` representa uma ação típica de um controlador que processa
// a criação de um recurso (usuário). Em um servidor Express essa função
// receberia `req` e `res` vindos do framework.
const createUser = (req, res) => {
    // `req.body` é onde ficam os dados enviados pelo cliente (nome, email...)
    // Nota: express.json() no `server.js` já faz o parse do JSON do corpo.
    const newUser = req.body || {};

    // Observação para iniciantes:
    // - Ainda não estamos fazendo validação avançada aqui; esse é um bom
    //   exercício para os alunos.
    // - Em vez de enviar a senha de volta, vamos demonstrar manipulação
    //   dos dados: mascaramos a senha e extraímos o domínio do email.

    // Checa se já existe um usuário com o mesmo nome (campo UNIQUE)
    const name = newUser.name || '';
    if (!name) {
        return res.status(400).send(view.formatResponse('Nome é obrigatório', 'error'));
    }

    // db.get / db.run são operações assíncronas que usam callbacks.
    // Primeiro verificamos existência por `name` usando SELECT.
    db.get('SELECT * FROM users WHERE name = ?', [name], (err, row) => {
        // Erro ao consultar o banco -> retornamos 500 (Internal Server Error)
        if (err) {
            return res.status(500).send(view.formatResponse('Erro no banco de dados', 'error'));
        }

        // Se `row` existe, o nome já está cadastrado: retornamos 409 (Conflict).
        if (row) {
            return res.status(409).send(view.formatResponse('Nome já cadastrado', 'error'));
        }

        // Se não existe, inserimos o novo usuário.
        // Em produção, NUNCA salve senha em texto; aqui é apenas para demonstração.
        const email = newUser.email || '';
        const password = newUser.password || '';

        // db.run também é assíncrono. Note que usamos function() {} para acessar `this.lastID`.
        db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password], function(insertErr) {
            if (insertErr) {
                return res.status(500).send(view.formatResponse('Erro ao inserir usuário', 'error'));
            }

            // Manipulação didática dos dados a retornar:
            // - Mascaramos a senha (não retornar senha real).
            // - Extraímos o domínio do email para mostrar transformação de dados.
            const passwordMasked = '*'.repeat(Math.max(3, password.length));
            const emailDomain = email.includes('@') ? email.split('@')[1] : '';

            const processedUser = {
                // `this.lastID` é fornecido pelo sqlite na callback do run()
                id: this.lastID,
                name: name,
                email: email,
                emailDomain: emailDomain,
                passwordMasked: passwordMasked,
                note: 'Usuário salvo na sessão em memória. Senha mascarada.'
            };

            // Retornamos 201 (Created) com o objeto processado.
            return res.status(201).send(view.formatResponse(processedUser));
        });
    });
};

// Retorna a lista de usuários (id, name, email) armazenados na sessão em memória
const listUsers = (req, res) => {
    db.all('SELECT id, name, email FROM users', [], (err, rows) => {
        if (err) {
            return res.status(500).send(view.formatResponse('Erro ao listar usuários', 'error'));
        }
        return res.send(view.formatResponse(rows));
    });
};

// Exporta as funções do controlador para que rotas ou o demo possam chamá-las.
module.exports = {
    createUser,
    listUsers
};