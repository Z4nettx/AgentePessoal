// OBS: mesmo caso do AnotacaoModel — sem tabela própria no schema original.
export const AgendaModel = {
  listarExemplo() {
    return [
      { id: '1', hora: '09:00', titulo: 'Reunião de Alinhamento', tipo: 'Trabalho' },
      { id: '2', hora: '15:00', titulo: 'Consulta Médica de Rotina', tipo: 'Saúde' },
      { id: '3', hora: '18:30', titulo: 'Treino A (Empurrar)', tipo: 'Exercício' }
    ];
  },
};
