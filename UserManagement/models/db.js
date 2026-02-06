// models/db.js
// Inicializa um banco SQLite em memória para esta sessão.
// Uso didático: o DB vive apenas enquanto o processo Node estiver em execução.
// - Vantagem: sem configuração externa; fácil de resetar (reinicie o servidor).
// - Desvantagem: sem persistência entre reinícios.
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

// `serialize()` garante que as execuções dentro do bloco rodem em ordem.
db.serialize(() => {
  // Criamos uma tabela simples de usuários. A coluna `name` é UNIQUE para
  // demonstrar a verificação de duplicidade (constraint aplicada pelo DB).
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE,
      email TEXT,
      password TEXT
    )
  `);
});

// Exporta a instância do DB para uso por outros módulos (controllers).
module.exports = db;
