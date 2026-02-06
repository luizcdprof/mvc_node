# MVC Node.js — Aula 1 (Guia didático)

Este repositório contém um exemplo mínimo didático do padrão MVC (Model-View-Controller) em Node.js. Ele foi preparado para uma primeira aula de backend, com código simples, comentários e uma página interativa para os alunos experimentarem.

Arquivos principais
- `public/index.html` — interface com formulário para criar usuários e botão para listar usuários.
- `public/style.css` — estilos para a página, tornando-a mais agradável.
- `server.js` — servidor Express que expõe as rotas e serve a pasta `public`.
- `controllers/userController.js` — controla a lógica de criação/listagem de usuários.
- `models/db.js` — banco SQLite em memória (`:memory:`) usado apenas durante a execução atual do servidor (sem persistência entre reinícios).
- `models/userModel.js` — modelo conceitual dos campos do usuário (apenas ilustrativo).
- `views/userView.js` — utilitário para formatar respostas JSON de forma consistente.
- `demo.js` — exemplo simples que simula uma requisição `req`/`res` sem usar Express (útil para explicar os conceitos inicialmente).

Objetivos desta leitura
- Entender o papel de cada camada (Model, View, Controller).
- Ver como o servidor Express recebe JSON, delega ao controlador e retorna respostas.
- Ver um exemplo de manipulação de dados no servidor (mascarar senha, extrair domínio de e-mail).
- Praticar com requisições via formulário (fetch) e via `curl`.

Como executar (passo a passo)
1. Abra o terminal na pasta do projeto `UserManagement`:

```bash
cd UserManagement
```

2. Instale dependências (uma vez):

```bash
npm install
```

3. Inicie o servidor:

```bash
node server.js
```

4. Abra no navegador:

```
http://localhost:3000
```

O que a interface faz
- O formulário envia um `POST /users` com JSON contendo `{ name, email, password }`.
- O servidor verifica se já existe um usuário com o mesmo `name` na tabela temporária em memória. Se já existir, retorna status 409 e mensagem de erro.
- Caso contrário, insere o usuário na tabela em memória e retorna um objeto processado que contém `emailDomain` e `passwordMasked` (a senha real NÃO é retornada).
- O botão "Listar usuários" envia uma requisição `GET /users` e exibe a lista (id, name, email).

Por que o banco é em memória?
- Para manter o exemplo simples e evitar configurações externas. O SQLite é inicializado em `:memory:` — os dados existem apenas enquanto o servidor estiver rodando. Isso facilita demonstrações em sala: reinicie o servidor para limpar os dados.

Pontos didáticos importantes (para discutir em aula)
- Responsabilidade única: cada pasta/arquivo tem um foco:
	- `models` = estrutura de dados / acesso a banco
	- `controllers` = lógica da aplicação (validação mínima, transformação de dados)
	- `views` = formatação da resposta (JSON)
	- `public` = interface cliente (HTML/CSS/JS)
- Fluxo de uma requisição `POST /users`:
	1. Express parseia o JSON e chama a rota ligada ao controlador.
	2. O controlador checa regras (campo `name` presente), consulta o DB para ver duplicidade.
	3. Se duplicado, retorna erro 409. Senão, insere e retorna 201 com os dados processados.
	4. A view formata as respostas sempre como `{ status, message }`, onde `message` pode ser string ou objeto.
- Boas práticas que ficam fora do escopo (mas são importantes):
	- Hash de senhas (use `bcrypt` em produção).
	- Validação robusta (ex.: `express-validator` ou schema validation).
	- Sanitização de entradas para evitar injeção.

Exemplos de uso via terminal

Criar usuário:
```bash
curl -i -X POST -H "Content-Type: application/json" \
	-d '{"name":"Aluno","email":"aluno@exemplo.com","password":"123"}' \
	http://localhost:3000/users
```

Listar usuários:
```bash
curl -s http://localhost:3000/users | jq
```

Resposta esperada (exemplo de sucesso):
```json
{
	"status": "success",
	"message": {
		"id": 1,
		"name": "Aluno",
		"email": "aluno@exemplo.com",
		"emailDomain": "exemplo.com",
		"passwordMasked": "***",
		"note": "Usuário salvo na sessão em memória. Senha mascarada."
	}
}
```

Resposta de duplicidade (quando o `name` já existe):
```json
{
	"status": "error",
	"message": "Nome já cadastrado"
}
```

Atividades sugeridas para sala de aula
- Adicionar validação no servidor (tamanho mínimo de senha, formato de email).
- Implementar hashing com `bcrypt` e salvar apenas o hash no DB.
- Modificar a UI para permitir remoção de usuários e atualizar a lista dinamicamente.
- Implementar paginação no endpoint `GET /users`.
- Trocar o DB em memória por um ficheiro SQLite (persistente) ou outro SGBD.

Depuração e troubleshooting
- Se `curl` retorna `Connection refused`, verifique se o `server.js` está rodando e na porta 3000.
- Se o navegador não carrega `index.html`, confirme que `public/index.html` existe e que `server.js` está servindo arquivos estáticos (o servidor já faz isso).

Arquivos para revisar no código (onde encontrar a lógica)
- `UserManagement/server.js` — configuração do Express e rotas.
- `UserManagement/controllers/userController.js` — lógica de criação e listagem, manipulação de dados e códigos HTTP.
- `UserManagement/models/db.js` — inicialização do SQLite em memória.
- `UserManagement/public/index.html` — formulário, botão "Listar usuários" e cliente JS (`fetch`).

Se quiser, eu posso também:
- Comitar as mudanças no git e criar uma tag para a aula.
- Implementar hashing com `bcrypt` como exercício avançado.
- Gerar um pequeno PDF com instruções passo-a-passo para os alunos.

---
Arquivo atualizado: `README.md` — pronto para uso em sala de aula.
