import { db } from '../config/database';

export const UsuarioModel = {
  criar({ nome, email, senha }) {
    return db.runSync(
      'INSERT INTO usuarios (nome, email, senha, foto) VALUES (?, ?, ?, ?)',
      [nome, email.toLowerCase(), senha, null]
    );
  },

  autenticar(email, senha) {
    return db.getFirstSync(
      'SELECT * FROM usuarios WHERE email = ? AND senha = ?',
      [email.toLowerCase(), senha]
    );
  },

  buscarPorId(id) {
    return db.getFirstSync('SELECT * FROM usuarios WHERE id = ?', [id]);
  },

  atualizarPerfil(id, { nome, foto }) {
    return db.runSync(
      'UPDATE usuarios SET nome = ?, foto = ? WHERE id = ?',
      [nome, foto, id]
    );
  },
};
