# Introdução (Primeira aula de Backend)

Este pequeno projeto é um exemplo didático do padrão MVC em Node.js. Ele foi criado para uma primeira aula, mostrando como separar responsabilidades entre `Model`, `View` e `Controller`.

Arquivos principais
- [UserManagement/demo.js](UserManagement/demo.js) — ponto de entrada que simula uma requisição e chama o controlador.
- [UserManagement/controllers/userController.js](UserManagement/controllers/userController.js) — lógica mínima de criação de usuário (controlador).
- [UserManagement/models/userModel.js](UserManagement/models/userModel.js) — descrição simples dos campos do usuário (modelo conceitual).
- [UserManagement/views/userView.js](UserManagement/views/userView.js) — formata a resposta enviada ao cliente (view).

Como executar
1. Abra o terminal na pasta `UserManagement`:

```bash
cd UserManagement
```

2. Execute o demo:

```bash
node demo.js
```

Saída esperada:

```text
{ status: 'success', message: 'User Aluno created successfully!' }
```

O que observar (para alunos)
- MVC: cada pasta tem uma responsabilidade clara — `models` descreve dados, `controllers` faz a lógica, `views` formata a saída.
- `demo.js` simula `req` e `res` do Express para manter o exemplo simples.
- Não há persistência: os dados não são salvos em banco; o controller apenas lê `req.body`.
- Segurança importante: nunca armazene senhas em texto puro. Em produção, sempre aplique hashing (ex.: bcrypt) antes de salvar.
- Validação: o exemplo não valida email, senha ou presença de campos. Em aplicações reais, valide tudo antes de processar.

Exercícios sugeridos (próximos passos para os alunos)
- Adicionar validação simples no `createUser` (verificar nome/email/senha).
- Remover a senha do objeto retornado na resposta (não enviar senhas ao cliente).
- Implementar hashing com `bcrypt` e simular o salvamento em um array em memória.
- Substituir a simulação por um servidor Express mínimo com rota `POST /users`.

Sugestões de leitura
- Documentação do Node.js: https://nodejs.org/
- Express (para criar rotas e receber `req`/`res`): https://expressjs.com/
- bcrypt (para proteger senhas): https://www.npmjs.com/package/bcrypt