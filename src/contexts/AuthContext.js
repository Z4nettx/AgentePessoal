import React, { createContext, useContext, useState, useCallback } from 'react';
import { UsuarioModel } from '../models/UsuarioModel';
import { ConfiguracaoModel } from '../models/ConfiguracaoModel';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  // Verifica se existe sessão salva (auto-login). Retorna true se logou.
  const restaurarSessao = useCallback(() => {
    try {
      const usuarioId = ConfiguracaoModel.obterUsuarioLogadoId();
      if (usuarioId) {
        const user = UsuarioModel.buscarPorId(usuarioId);
        if (user) {
          setUsuarioLogado(user);
          return true;
        }
        // Sessão salva aponta para um usuário que não existe mais (ex: dado
        // de teste antigo) — limpa para não ficar preso tentando restaurar
        // uma sessão inválida em todo próximo início do app.
        ConfiguracaoModel.limparSessao();
      }
      return false;
    } finally {
      setCarregandoSessao(false);
    }
  }, []);

  const login = useCallback((usuario) => {
    ConfiguracaoModel.salvarUsuarioLogadoId(usuario.id);
    setUsuarioLogado(usuario);
  }, []);

  const logout = useCallback(() => {
    ConfiguracaoModel.limparSessao();
    setUsuarioLogado(null);
  }, []);

  const atualizarUsuario = useCallback((dadosParciais) => {
    setUsuarioLogado((prev) => ({ ...prev, ...dadosParciais }));
  }, []);

  const value = { usuarioLogado, carregandoSessao, restaurarSessao, login, logout, atualizarUsuario };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  return ctx;
}
