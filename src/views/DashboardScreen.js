import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useDashboardController } from '../controllers/useDashboardController';

export default function DashboardScreen({ navigation }) {
  const { colors } = useTheme();
  const { usuarioLogado, saldoTotal } = useDashboardController();

  return (
    <AnimatedScreen keyId="dashboard">
      <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
        <View style={styles.headerDashboard}>
          <View>
            <Text style={[styles.headerSaudacao, { color: colors.textPrimary }]}>Olá, {usuarioLogado?.nome || 'Usuário'} 👋</Text>
            <Text style={[styles.headerSubsaudacao, { color: colors.textSecondary }]}>Como está seu dia hoje?</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Perfil')}>
            <Image source={{ uri: usuarioLogado?.foto || 'https://via.placeholder.com/150' }} style={styles.headerAvatar} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}>
          <Text style={[styles.secaoTitulo, { color: colors.textPrimary }]}>Seus Módulos</Text>

          <View style={styles.gridContainer}>
            {/* Finanças */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.cardSquare, { backgroundColor: colors.bgCard, borderTopColor: colors.financas, borderTopWidth: 4 }]}
              onPress={() => navigation.navigate('Financas')}
            >
              <View style={[styles.cardIconBox, { backgroundColor: colors.financasBg }]}>
                <FontAwesome name="dollar" size={24} color={colors.financas} />
              </View>
              <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Finanças</Text>
              <Text style={[styles.cardSubtitle, { color: saldoTotal >= 0 ? colors.financas : colors.danger, fontWeight: '700' }]}>
                R$ {saldoTotal.toFixed(2).replace('.', ',')}
              </Text>
            </TouchableOpacity>

            {/* Treinos */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.cardSquare, { backgroundColor: colors.bgCard, borderTopColor: colors.treinos, borderTopWidth: 4 }]}
              onPress={() => navigation.navigate('Treinos')}
            >
              <View style={[styles.cardIconBox, { backgroundColor: colors.treinosBg }]}>
                <FontAwesome name="heartbeat" size={24} color={colors.treinos} />
              </View>
              <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Treinos</Text>
              <Text style={[styles.cardSubtitle, { color: colors.treinos, fontWeight: '600' }]}>Treino ABC</Text>
            </TouchableOpacity>

            {/* Anotações */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.cardSquare, { backgroundColor: colors.bgCard, borderTopColor: colors.anotacoes, borderTopWidth: 4 }]}
              onPress={() => navigation.navigate('Anotacoes')}
            >
              <View style={[styles.cardIconBox, { backgroundColor: colors.anotacoesBg }]}>
                <FontAwesome name="pencil-square-o" size={24} color={colors.anotacoes} />
              </View>
              <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Anotações</Text>
              <Text style={[styles.cardSubtitle, { color: colors.anotacoes, fontWeight: '600' }]}>3 recentes</Text>
            </TouchableOpacity>

            {/* Agenda */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.cardSquare, { backgroundColor: colors.bgCard, borderTopColor: colors.agenda, borderTopWidth: 4 }]}
              onPress={() => navigation.navigate('Agenda')}
            >
              <View style={[styles.cardIconBox, { backgroundColor: colors.agendaBg }]}>
                <FontAwesome name="calendar" size={24} color={colors.agenda} />
              </View>
              <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Agenda</Text>
              <Text style={[styles.cardSubtitle, { color: colors.agenda, fontWeight: '600' }]}>Reunião 15h</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* FAB do Chatbot */}
        <TouchableOpacity activeOpacity={0.85} style={[styles.fab, { backgroundColor: colors.chatbot }]} onPress={() => navigation.navigate('Chatbot')}>
          <FontAwesome name="comments" size={26} color="#FFF" />
        </TouchableOpacity>
      </View>
    </AnimatedScreen>
  );
}
