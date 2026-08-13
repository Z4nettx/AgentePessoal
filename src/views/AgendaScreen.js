import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import Cabecalho from '../components/Cabecalho';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useAgendaController } from '../controllers/useAgendaController';

export default function AgendaScreen() {
  const { colors } = useTheme();
  const { eventos } = useAgendaController();

  return (
    <AnimatedScreen keyId="agenda">
      <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
        <Cabecalho titulo="Agenda" cor={colors.agenda} />
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          <TouchableOpacity activeOpacity={0.85} style={[styles.btnAcao, { backgroundColor: colors.agenda, marginBottom: 20 }]}>
            <FontAwesome name="calendar-plus-o" size={16} color="#fff" />
            <Text style={styles.btnAcaoTexto}>Adicionar Compromisso</Text>
          </TouchableOpacity>

          {eventos.map(item => (
            <View key={item.id} style={[styles.cardEvento, { backgroundColor: colors.bgCard }]}>
              <View style={[styles.badgeHora, { backgroundColor: colors.agendaBg }]}>
                <FontAwesome name="clock-o" size={14} color={colors.agenda} />
                <Text style={[styles.textoHora, { color: colors.agenda }]}>{item.hora}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.eventoTitulo, { color: colors.textPrimary }]}>{item.titulo}</Text>
                <Text style={{ fontSize: 11, color: colors.textSecondary, marginTop: 2 }}>{item.tipo}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </AnimatedScreen>
  );
}
