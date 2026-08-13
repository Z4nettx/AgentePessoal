import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import Cabecalho from '../components/Cabecalho';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useAnotacoesController } from '../controllers/useAnotacoesController';

export default function AnotacoesScreen() {
  const { colors } = useTheme();
  const { anotacoes } = useAnotacoesController();

  return (
    <AnimatedScreen keyId="anotacoes">
      <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
        <Cabecalho titulo="Anotações" cor={colors.anotacoes} />
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          <TouchableOpacity activeOpacity={0.85} style={[styles.btnAcao, { backgroundColor: colors.anotacoes, marginBottom: 20 }]}>
            <FontAwesome name="plus" size={16} color="#fff" />
            <Text style={styles.btnAcaoTexto}>Nova Anotação</Text>
          </TouchableOpacity>

          {anotacoes.map(item => (
            <View key={item.id} style={[styles.cardAnotacao, { backgroundColor: colors.bgCard, borderLeftColor: colors.anotacoes }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={[styles.anotacaoTitulo, { color: colors.textPrimary }]}>{item.titulo}</Text>
                <Text style={[styles.tagGrupo, { backgroundColor: colors.anotacoesBg, color: colors.anotacoes }]}>{item.tag}</Text>
              </View>
              <Text style={[styles.anotacaoTexto, { color: colors.textSecondary }]}>{item.texto}</Text>
              <Text style={[styles.anotacaoData, { color: colors.textSecondary }]}>{item.data}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </AnimatedScreen>
  );
}
