import { db } from '../config/database';

// Estrutura padrão do Treino ABC (poderia futuramente vir do banco também)
export const TREINOS_PADRAO = {
  A: {
    titulo: 'Treino A - Peito, Ombro e Tríceps',
    foco: 'Empurrar (Push)',
    exercicios: [
      { id: 'a1', nome: 'Supino Reto com Barra', grupo: 'Peito', series: 4, reps: '10 - 12', carga: '20kg', concluidas: [false, false, false, false] },
      { id: 'a2', nome: 'Supino Inclinado com Halteres', grupo: 'Peito', series: 3, reps: '10 - 12', carga: '16kg', concluidas: [false, false, false] },
      { id: 'a3', nome: 'Crossover na Polia', grupo: 'Peito', series: 3, reps: '12 - 15', carga: '15kg', concluidas: [false, false, false] },
      { id: 'a4', nome: 'Desenvolvimento com Halteres', grupo: 'Ombro', series: 4, reps: '10 - 12', carga: '14kg', concluidas: [false, false, false, false] },
      { id: 'a5', nome: 'Elevação Lateral', grupo: 'Ombro', series: 3, reps: '12 - 15', carga: '8kg', concluidas: [false, false, false] },
      { id: 'a6', nome: 'Tríceps Corda na Polia', grupo: 'Tríceps', series: 4, reps: '10 - 12', carga: '25kg', concluidas: [false, false, false, false] },
      { id: 'a7', nome: 'Tríceps Testa', grupo: 'Tríceps', series: 3, reps: '10 - 12', carga: '12kg', concluidas: [false, false, false] },
    ]
  },
  B: {
    titulo: 'Treino B - Costas e Bíceps',
    foco: 'Puxar (Pull)',
    exercicios: [
      { id: 'b1', nome: 'Puxada Alta Aberta', grupo: 'Costas', series: 4, reps: '10 - 12', carga: '45kg', concluidas: [false, false, false, false] },
      { id: 'b2', nome: 'Remada Curvada com Barra', grupo: 'Costas', series: 4, reps: '10 - 12', carga: '30kg', concluidas: [false, false, false, false] },
      { id: 'b3', nome: 'Remada Baixa Triângulo', grupo: 'Costas', series: 3, reps: '12', carga: '40kg', concluidas: [false, false, false] },
      { id: 'b4', nome: 'Rosca Direta com Barra', grupo: 'Bíceps', series: 4, reps: '10 - 12', carga: '10kg', concluidas: [false, false, false, false] },
      { id: 'b5', nome: 'Rosca Alternada no Banco Inclinado', grupo: 'Bíceps', series: 3, reps: '10 - 12', carga: '12kg', concluidas: [false, false, false] },
      { id: 'b6', nome: 'Rosca Martelo com Halteres', grupo: 'Bíceps', series: 3, reps: '12', carga: '12kg', concluidas: [false, false, false] },
    ]
  },
  C: {
    titulo: 'Treino C - Pernas, Panturrilha e Abdômen',
    foco: 'Membros Inferiores (Legs)',
    exercicios: [
      { id: 'c1', nome: 'Agachamento Livre com Barra', grupo: 'Pernas', series: 4, reps: '10 - 12', carga: '40kg', concluidas: [false, false, false, false] },
      { id: 'c2', nome: 'Leg Press 45º', grupo: 'Pernas', series: 4, reps: '10 - 12', carga: '120kg', concluidas: [false, false, false, false] },
      { id: 'c3', nome: 'Cadeira Extensora', grupo: 'Pernas', series: 4, reps: '12 - 15', carga: '35kg', concluidas: [false, false, false, false] },
      { id: 'c4', nome: 'Mesa Flexora', grupo: 'Pernas', series: 4, reps: '10 - 12', carga: '30kg', concluidas: [false, false, false, false] },
      { id: 'c5', nome: 'Stiff com Halteres', grupo: 'Pernas', series: 3, reps: '10 - 12', carga: '16kg', concluidas: [false, false, false] },
      { id: 'c6', nome: 'Gêmeos em Pé (Panturrilha)', grupo: 'Panturrilha', series: 4, reps: '15 - 20', carga: '50kg', concluidas: [false, false, false, false] },
      { id: 'c7', nome: 'Abdominal Supra na Prancha', grupo: 'Abdômen', series: 3, reps: '15 - 20', carga: 'Corpo', concluidas: [false, false, false] },
    ]
  }
};

export const TreinoModel = {
  registrarHistorico(usuarioId, tipoTreino, exercicio, seriesConcluidas, carga, data) {
    return db.runSync(
      'INSERT INTO historico_treinos (usuario_id, tipo_treino, exercicio, series_concluidas, carga, data) VALUES (?, ?, ?, ?, ?, ?)',
      [usuarioId, tipoTreino, exercicio, seriesConcluidas, carga, data]
    );
  },

  registrarTreinoCompleto(usuarioId, treinoKey, treinoObj, dataHoje) {
    treinoObj.exercicios.forEach((ex) => {
      const seriesFeitas = ex.concluidas.filter(Boolean).length;
      if (seriesFeitas > 0) {
        this.registrarHistorico(usuarioId, `Treino ${treinoKey}`, ex.nome, seriesFeitas, ex.carga, dataHoje);
      }
    });
  },

  listarHistoricoPorUsuario(usuarioId) {
    return db.getAllSync(
      'SELECT * FROM historico_treinos WHERE usuario_id = ? ORDER BY data DESC, id DESC',
      [usuarioId]
    ) || [];
  },
};
