// Paleta Base de Cores do App
export const THEME_BASE = {
  financas: '#059669',    // Verde Esmeralda
  treinos: '#EA580C',     // Laranja Vibrante
  anotacoes: '#7C3AED',   // Roxo Violeta
  agenda: '#0284C7',      // Azul Oceano
  chatbot: '#9333EA',     // Púrpura Elétrico
  primary: '#4F46E5',     // Índigo
  danger: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B'
};

// Gerador de Tema Dinâmico (Claro / Escuro)
export const getColors = (isDark) => ({
  ...THEME_BASE,
  isDark,
  bgMain: isDark ? '#0F172A' : '#F8FAFC',
  bgCard: isDark ? '#1E293B' : '#FFFFFF',
  bgCardSecondary: isDark ? '#334155' : '#F1F5F9',
  textPrimary: isDark ? '#F8FAFC' : '#0F172A',
  textSecondary: isDark ? '#94A3B8' : '#64748B',
  borderColor: isDark ? '#334155' : '#CBD5E1',
  inputBg: isDark ? '#1E293B' : '#FFFFFF',
  statusBar: isDark ? 'light' : 'dark',
  financasBg: isDark ? '#064E3B' : '#ECFDF5',
  treinosBg: isDark ? '#7C2D12' : '#FFF7ED',
  anotacoesBg: isDark ? '#4C1D95' : '#F5F3FF',
  agendaBg: isDark ? '#0C4A6E' : '#F0F9FF',
  chatbotBg: isDark ? '#581C87' : '#FAF5FF',
  primaryBg: isDark ? '#312E81' : '#EEF2FF',
});
