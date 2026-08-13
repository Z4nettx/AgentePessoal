import { useState } from 'react';
import { AnotacaoModel } from '../models/AnotacaoModel';

export function useAnotacoesController() {
  const [anotacoes] = useState(() => AnotacaoModel.listarExemplo());
  return { anotacoes };
}
