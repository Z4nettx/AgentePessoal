import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import Cabecalho from '../components/Cabecalho';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useTreinosController } from '../controllers/useTreinosController';

export default function TreinosScreen() {
  const { colors } = useTheme();
  const {
    treinoAtivo, setTreinoAtivo,
    tempoRestante, timerAtivo, tempoInicial,
    treinoAtualObj,
    iniciarTimer, alternarTimer, resetarTimer, formatarTempo,
    toggleSerie, atualizarCarga, finalizarTreino,
  } = useTreinosController();

  return (
    <AnimatedScreen keyId="treinos">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
        <Cabecalho titulo="Treinos" cor={colors.treinos} />

        {/* TIMER DE DESCANSO */}
        <View style={[styles.timerCard, { backgroundColor: colors.bgCard, borderLeftColor: colors.treinos, borderLeftWidth: 4 }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <FontAwesome name="clock-o" size={20} color={colors.treinos} />
              <Text style={[styles.timerTitle, { color: colors.textPrimary }]}>Timer de Descanso</Text>
            </View>
            <Text style={[styles.timerDisplay, { color: colors.treinos }]}>{formatarTempo(tempoRestante)}</Text>
          </View>

          <View style={styles.timerPresets}>
            {[30, 45, 60, 90, 120].map((seg) => (
              <TouchableOpacity
                key={seg}
                style={[styles.btnPreset, { backgroundColor: colors.bgCardSecondary }, tempoInicial === seg && { backgroundColor: colors.treinos }]}
                onPress={() => iniciarTimer(seg)}>
                <Text style={[styles.btnPresetText, { color: colors.textSecondary }, tempoInicial === seg && { color: '#fff' }]}>
                  {seg < 60 ? `${seg}s` : `${seg / 60}min`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <TouchableOpacity activeOpacity={0.8} style={[styles.btnControlTimer, { backgroundColor: timerAtivo ? colors.warning : colors.success }]} onPress={alternarTimer}>
              <FontAwesome name={timerAtivo ? "pause" : "play"} size={14} color="#fff" />
              <Text style={styles.btnControlTimerText}>{timerAtivo ? 'Pausar' : 'Iniciar'}</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.8} style={[styles.btnControlTimer, { backgroundColor: '#64748B' }]} onPress={resetarTimer}>
              <FontAwesome name="refresh" size={14} color="#fff" />
              <Text style={styles.btnControlTimerText}>Resetar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ABA TREINO ABC */}
        <View style={[styles.abcTabs, { backgroundColor: colors.bgCardSecondary }]}>
          {['A', 'B', 'C'].map((letra) => (
            <TouchableOpacity
              key={letra}
              style={[styles.abcTabBtn, treinoAtivo === letra && { backgroundColor: colors.treinos }]}
              onPress={() => setTreinoAtivo(letra)}>
              <Text style={[styles.abcTabText, { color: colors.textSecondary }, treinoAtivo === letra && { color: '#fff' }]}>
                Treino {letra}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.textPrimary }}>{treinoAtualObj.titulo}</Text>
            <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 2 }}>Foco: {treinoAtualObj.foco}</Text>
          </View>

          {treinoAtualObj.exercicios.map((ex, exIndex) => (
            <View key={ex.id} style={[styles.cardExercicio, { backgroundColor: colors.bgCard }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.exNome, { color: colors.textPrimary }]}>{exIndex + 1}. {ex.nome}</Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 4, alignItems: 'center' }}>
                    <Text style={[styles.tagGrupo, { backgroundColor: colors.treinosBg, color: colors.treinos }]}>{ex.grupo}</Text>
                    <Text style={{ fontSize: 12, color: colors.textSecondary }}>{ex.series} séries x {ex.reps}</Text>
                  </View>
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontSize: 10, color: colors.textSecondary }}>Carga</Text>
                  <TextInput
                    style={[styles.inputCarga, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]}
                    value={ex.carga}
                    onChangeText={(val) => atualizarCarga(treinoAtivo, ex.id, val)}
                    placeholder="kg"
                    placeholderTextColor={colors.textSecondary}
                  />
                </View>
              </View>

              <View style={[styles.seriesContainer, { borderColor: colors.borderColor }]}>
                {ex.concluidas.map((feita, idx) => (
                  <TouchableOpacity
                    key={idx}
                    activeOpacity={0.8}
                    style={[styles.chipSerie, { backgroundColor: colors.bgCardSecondary }, feita && { backgroundColor: colors.success }]}
                    onPress={() => toggleSerie(treinoAtivo, ex.id, idx)}>
                    <FontAwesome name={feita ? "check" : "circle-o"} size={12} color={feita ? "#fff" : colors.textSecondary} />
                    <Text style={[styles.chipSerieTexto, { color: colors.textSecondary }, feita && { color: '#fff' }]}>
                      Série {idx + 1}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          <TouchableOpacity activeOpacity={0.85} style={[styles.btnFinalizarTreino, { backgroundColor: colors.treinos }]} onPress={finalizarTreino}>
            <FontAwesome name="check-circle" size={20} color="#fff" />
            <Text style={styles.btnFinalizarTexto}>Concluir Treino {treinoAtivo}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      </KeyboardAvoidingView>
    </AnimatedScreen>
  );
}
