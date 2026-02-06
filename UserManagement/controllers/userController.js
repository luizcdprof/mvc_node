// controllers/userController.js
// Controlador: responsável por receber dados da "camada de rota/entrada"
// (aqui simulada por `demo.js`), aplicar lógica de negócio mínima e usar
// o `model` e a `view` conforme necessário.

// Importa o 'model' do usuário. Neste exemplo o model é apenas um objeto
// que descreve como esperamos os campos do usuário; em uma aplicação real
// esse módulo poderia conter funções de acesso a banco de dados.
const userModel = require('../models/userModel');
// Importa a view para formatar respostas (será usada quando o controller
// enviar a resposta ao cliente via Express). Isso garante que a saída
// terá um formato consistente (por exemplo, JSON com `status` + `message`).
const view = require('../views/userView');

// `createUser` representa uma ação típica de um controlador que processa
// a criação de um recurso (usuário). Em um servidor Express essa função
// receberia `req` e `res` vindos do framework.
const createUser = (req, res) => {
    // `req.body` é onde ficam os dados enviados pelo cliente (nome, email...)
    const newUser = req.body;

    // Observação para iniciantes:
    // - Aqui não estamos validando os dados (ex.: formato do email, senha
    //   com tamanho mínimo). Em um sistema real você deve validar antes de
    //   salvar.
    // - Também não estamos salvando em lugar algum; para persistência seria
    //   necessário conectar a um banco de dados e usar o `userModel`/ORM.

    // Simples resposta indicando sucesso. Usamos a `view` para formatar a
    // resposta como um objeto (JSON). Em aplicações reais você pode querer
    // retornar o objeto criado (sem a senha) e um status HTTP 201.
    res.send(view.formatResponse(`User ${newUser.name} created successfully!`));
};

// Exporta as funções do controlador para que rotas ou o demo possam chamá-las.
module.exports = {
    createUser
};