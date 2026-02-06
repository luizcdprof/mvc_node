// models/userModel.js
// Modelo simples que descreve os campos esperados para um usuário.
// IMPORTANTE para iniciantes:
// - Este arquivo NÃO é um esquema de validação real, apenas um exemplo
//   ilustrativo. Em projetos reais você usaria bibliotecas como Mongoose
//   (MongoDB) ou Sequelize (SQL) para definir esquemas e validar dados.
// - Aqui usamos `String` apenas para indicar o tipo conceitualmente.
// - O `userModel` não é usado para validação automática neste projeto; é
//   apenas uma referência para os alunos entenderem os campos disponíveis.

const userModel = {
    // Nome do usuário (string)
    name: String,
    // Email do usuário (string) — normalmente único no banco
    email: String,
    // Senha (string) — nunca armazene senhas em texto puro em produção;
    // sempre aplique hashing (ex.: bcrypt) antes de salvar.
    password: String
};

// Exporta o 'modelo' para ser importado por controladores ou serviços.
module.exports = userModel;