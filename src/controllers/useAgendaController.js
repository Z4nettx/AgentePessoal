import { useState } from 'react';
import { AgendaModel } from '../models/AgendaModel';

export function useAgendaController() {
  const [eventos] = useState(() => AgendaModel.listarExemplo());
  return { eventos };
}
