import { db } from '../config/database';

const CHAVE_MODO_ESCURO = 'modo_escuro';
const CHAVE_USUARIO_LOGADO = 'usuario_logado_id';

export const ConfiguracaoModel = {
  obter(chave) {
    return db.getFirstSync('SELECT valor FROM configuracoes WHERE chave = ?', [chave]);
  },

  salvar(chave, valor) {
    return db.runSync(
      'INSERT OR REPLACE INTO configuracoes (chave, valor) VALUES (?, ?)',
      [chave, valor]
    );
  },

  remover(chave) {
    return db.runSync('DELETE FROM configuracoes WHERE chave = ?', [chave]);
  },

  // --- Helpers específicos usados pelo AuthController ---
  obterModoEscuro() {
    const cfg = this.obter(CHAVE_MODO_ESCURO);
    return !!(cfg && cfg.valor === '1');
  },

  salvarModoEscuro(valorBooleano) {
    return this.salvar(CHAVE_MODO_ESCURO, valorBooleano ? '1' : '0');
  },

  obterUsuarioLogadoId() {
    const cfg = this.obter(CHAVE_USUARIO_LOGADO);
    return cfg && cfg.valor ? parseInt(cfg.valor, 10) : null;
  },

  salvarUsuarioLogadoId(id) {
    return this.salvar(CHAVE_USUARIO_LOGADO, String(id));
  },

  limparSessao() {
    return this.remover(CHAVE_USUARIO_LOGADO);
  },
};
