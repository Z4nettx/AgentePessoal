import * as SQLite from 'expo-sqlite';

// Inicializa a instância do banco de dados SQLite (Singleton)
export const db = SQLite.openDatabaseSync('agentePessoal.db');

// Cria as tabelas caso ainda não existam. Deve ser chamado uma única vez,
// na inicialização do App (ver src/controllers/useAuthController.js).
export function inicializarBancoDeDados() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      email TEXT UNIQUE,
      senha TEXT,
      foto TEXT
    );

    CREATE TABLE IF NOT EXISTS transacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      descricao TEXT,
      valor REAL,
      tipo TEXT,
      categoria TEXT,
      data TEXT,
      origem TEXT,
      FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
    );

    CREATE TABLE IF NOT EXISTS historico_treinos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      tipo_treino TEXT,
      exercicio TEXT,
      series_concluidas INTEGER,
      carga TEXT,
      data TEXT,
      FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
    );

    CREATE TABLE IF NOT EXISTS configuracoes (
      chave TEXT PRIMARY KEY,
      valor TEXT
    );
  `);
}
