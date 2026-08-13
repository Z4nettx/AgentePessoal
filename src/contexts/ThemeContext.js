import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { getColors } from '../config/theme';
import { ConfiguracaoModel } from '../models/ConfiguracaoModel';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [modoEscuro, setModoEscuro] = useState(false);

  const colors = useMemo(() => getColors(modoEscuro), [modoEscuro]);

  // Restaura a preferência salva no SQLite (chamado pelo useAuthController na inicialização)
  const restaurarPreferencia = useCallback(() => {
    const salvo = ConfiguracaoModel.obterModoEscuro();
    if (salvo) setModoEscuro(true);
  }, []);

  const toggleModoEscuro = useCallback((valor) => {
    setModoEscuro(valor);
    try {
      ConfiguracaoModel.salvarModoEscuro(valor);
    } catch (e) {
      console.error('Erro ao salvar modo escuro:', e);
    }
  }, []);

  const value = { modoEscuro, colors, toggleModoEscuro, restaurarPreferencia };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  return ctx;
}
