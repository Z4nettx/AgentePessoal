import { db } from '../config/database';
import { hashSenha, verificarSenha } from '../utils/hash';

export const UsuarioModel = {
  async criar({ nome, email, senha }) {
    const senhaHash = await hashSenha(senha);
    return db.runSync(
      'INSERT INTO usuarios (nome, email, senha, foto) VALUES (?, ?, ?, ?)',
      [nome, email.toLowerCase(), senhaHash, null]
    );
  },

  async autenticar(email, senha) {
    const user = db.getFirstSync('SELECT * FROM usuarios WHERE email = ?', [email.toLowerCase()]);
    if (!user) return null;
    const senhaValida = await verificarSenha(senha, user.senha);
    return senhaValida ? user : null;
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
