import { db } from '../config/database';

export const TransacaoModel = {
  listarPorUsuario(usuarioId) {
    return db.getAllSync(
      'SELECT * FROM transacoes WHERE usuario_id = ? ORDER BY data DESC, id DESC',
      [usuarioId]
    ) || [];
  },

  inserir(usuarioId, transacao) {
    const { descricao, valor, tipo, categoria, data, origem } = transacao;
    return db.runSync(
      'INSERT INTO transacoes (usuario_id, descricao, valor, tipo, categoria, data, origem) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [usuarioId, descricao, valor, tipo, categoria, data, origem]
    );
  },

  inserirLote(usuarioId, listaTransacoes) {
    listaTransacoes.forEach((t) => this.inserir(usuarioId, t));
  },

  remover(id) {
    return db.runSync('DELETE FROM transacoes WHERE id = ?', [id]);
  },

  obterSaldoTotal(usuarioId) {
    const result = db.getFirstSync(
      `SELECT
         SUM(CASE WHEN tipo = 'RECEITA' THEN valor ELSE 0 END) -
         SUM(CASE WHEN tipo = 'DESPESA' THEN valor ELSE 0 END) AS saldo
       FROM transacoes WHERE usuario_id = ?`,
      [usuarioId]
    );
    return result?.saldo || 0;
  },
};
