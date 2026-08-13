import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { TransacaoModel } from '../models/TransacaoModel';
import { useAuth } from '../contexts/AuthContext';

export function useDashboardController() {
  const { usuarioLogado } = useAuth();
  const [saldoTotal, setSaldoTotal] = useState(0);

  // Recarrega o saldo sempre que a tela volta a ficar em foco
  // (equivalente ao antigo useEffect com dependência em `telaAtual`)
  useFocusEffect(
    useCallback(() => {
      if (usuarioLogado) {
        setSaldoTotal(TransacaoModel.obterSaldoTotal(usuarioLogado.id));
      }
    }, [usuarioLogado])
  );

  return { usuarioLogado, saldoTotal };
}
