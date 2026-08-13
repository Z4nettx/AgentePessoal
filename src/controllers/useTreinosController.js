import { useState, useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import { TreinoModel, TREINOS_PADRAO } from '../models/TreinoModel';
import { useAuth } from '../contexts/AuthContext';

export function useTreinosController() {
  const { usuarioLogado } = useAuth();
  const [treinoAtivo, setTreinoAtivo] = useState('A');

  // Timer State
  const [tempoRestante, setTempoRestante] = useState(0);
  const [timerAtivo, setTimerAtivo] = useState(false);
  const [tempoInicial, setTempoInicial] = useState(60);
  const timerRef = useRef(null);

  // Estrutura do Treino ABC
  const [treinosData, setTreinosData] = useState(TREINOS_PADRAO);

  // Lógica do Timer
  useEffect(() => {
    if (timerAtivo && tempoRestante > 0) {
      timerRef.current = setInterval(() => {
        setTempoRestante((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setTimerAtivo(false);
            Alert.alert('⏱️ Descanso Concluído!', 'Bora para a próxima série!');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timerAtivo, tempoRestante]);

  const iniciarTimer = (segundos) => {
    setTempoInicial(segundos);
    setTempoRestante(segundos);
    setTimerAtivo(true);
  };

  const alternarTimer = () => {
    if (tempoRestante === 0) setTempoRestante(tempoInicial);
    setTimerAtivo(!timerAtivo);
  };

  const resetarTimer = () => {
    setTimerAtivo(false);
    setTempoRestante(0);
  };

  const formatarTempo = (totalSegundos) => {
    const mins = Math.floor(totalSegundos / 60);
    const segs = totalSegundos % 60;
    return `${mins.toString().padStart(2, '0')}:${segs.toString().padStart(2, '0')}`;
  };

  const toggleSerie = (treinoKey, exId, idxSerie) => {
    setTreinosData((prev) => {
      const novosexc = prev[treinoKey].exercicios.map((ex) => {
        if (ex.id === exId) {
          const novasSeries = [...ex.concluidas];
          novasSeries[idxSerie] = !novasSeries[idxSerie];
          return { ...ex, concluidas: novasSeries };
        }
        return ex;
      });

      return {
        ...prev,
        [treinoKey]: { ...prev[treinoKey], exercicios: novosexc }
      };
    });

    iniciarTimer(60);
  };

  const atualizarCarga = (treinoKey, exId, novaCarga) => {
    setTreinosData((prev) => ({
      ...prev,
      [treinoKey]: {
        ...prev[treinoKey],
        exercicios: prev[treinoKey].exercicios.map(ex => ex.id === exId ? { ...ex, carga: novaCarga } : ex)
      }
    }));
  };

  const finalizarTreino = () => {
    const treinoObj = treinosData[treinoAtivo];
    const dataHoje = new Date().toISOString().split('T')[0];

    try {
      TreinoModel.registrarTreinoCompleto(usuarioLogado.id, treinoAtivo, treinoObj, dataHoje);
      Alert.alert('💪 Excelente!', `Treino ${treinoAtivo} salvo com sucesso no seu histórico!`);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível registrar o treino.');
    }
  };

  const treinoAtualObj = treinosData[treinoAtivo];

  return {
    treinoAtivo, setTreinoAtivo,
    tempoRestante, timerAtivo, tempoInicial,
    treinoAtualObj,
    iniciarTimer, alternarTimer, resetarTimer, formatarTempo,
    toggleSerie, atualizarCarga, finalizarTreino,
  };
}
