// OBS: O schema SQLite original não possui tabela de anotações — a tela usava
// dados de exemplo fixos. Mantido aqui como Model para já deixar o ponto único
// de "fonte de dados" pronto para, futuramente, criar a tabela e trocar por
// chamadas ao SQLite (mesmo padrão do TransacaoModel/TreinoModel).
export const AnotacaoModel = {
  listarExemplo() {
    return [
      { id: '1', titulo: 'Metas do Mês', tag: 'Pessoal', data: 'Hoje', texto: 'Beber 2L de água/dia e ler 15min antes de dormir.' },
      { id: '2', titulo: 'Ideias de Projeto', tag: 'Estudo', data: 'Ontem', texto: 'Aprender mais sobre React Native com SQLite.' },
      { id: '3', titulo: 'Lista de Compras', tag: 'Mercado', data: '05/08', texto: 'Ovos, Peito de Frango, Aveia e Maçãs.' }
    ];
  },
};
