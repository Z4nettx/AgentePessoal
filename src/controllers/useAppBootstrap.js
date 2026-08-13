import { useEffect, useState } from 'react';
import { inicializarBancoDeDados } from '../config/database';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

// Roda uma única vez na raiz do app: cria as tabelas do SQLite e restaura
// a preferência de tema + sessão salva (auto-login).
export function useAppBootstrap() {
  const [pronto, setPronto] = useState(false);
  const { restaurarSessao } = useAuth();
  const { restaurarPreferencia } = useTheme();

  useEffect(() => {
    try {
      inicializarBancoDeDados();
      restaurarPreferencia();
      restaurarSessao();
    } catch (error) {
      console.error('Erro ao inicializar banco de dados:', error);
    } finally {
      setPronto(true);
    }
  }, []);

  return { pronto };
}
