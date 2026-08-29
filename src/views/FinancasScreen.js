import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import Cabecalho from '../components/Cabecalho';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useFinancasController, MESES_NOMES } from '../controllers/useFinancasController';

export default function FinancasScreen() {
  const { colors } = useTheme();
  const {
    mesAno, mudarMes,
    transacoesDoMes,
    estatisticas,
    modalImportar, setModalImportar,
    modalManual, setModalManual,
    textoExtrato, setTextoExtrato,
    fDesc, setFDesc,
    fValor, setFValor,
    fTipo, setFTipo,
    fCategoria, setFCategoria,
    escolherArquivo,
    processarTextoColado,
    adicionarManual,
    apagarTransacao,
  } = useFinancasController();

  return (
    <AnimatedScreen keyId="financas">
      <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
        <Cabecalho titulo="Finanças" cor={colors.financas} />

        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
          <View style={[styles.mesSelector, { backgroundColor: colors.bgCard, borderLeftColor: colors.financas, borderLeftWidth: 4 }]}>
            <TouchableOpacity onPress={() => mudarMes(-1)} style={styles.mesBtn}>
              <FontAwesome name="chevron-left" size={16} color={colors.financas} />
            </TouchableOpacity>
            <Text style={[styles.mesTexto, { color: colors.textPrimary }]}>{MESES_NOMES[mesAno.mes]} de {mesAno.ano}</Text>
            <TouchableOpacity onPress={() => mudarMes(1)} style={styles.mesBtn}>
              <FontAwesome name="chevron-right" size={16} color={colors.financas} />
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 15 }}>
            <TouchableOpacity activeOpacity={0.8} style={[styles.btnAcao, { backgroundColor: colors.agenda }]} onPress={() => setModalImportar(true)}>
              <FontAwesome name="file-text-o" size={16} color="#fff" />
              <Text style={styles.btnAcaoTexto}>Importar Extrato</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.8} style={[styles.btnAcao, { backgroundColor: colors.financas }]} onPress={() => setModalManual(true)}>
              <FontAwesome name="plus" size={16} color="#fff" />
              <Text style={styles.btnAcaoTexto}>Novo Lançamento</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cardsResumoContainer}>
            <View style={[styles.cardResumo, { backgroundColor: colors.bgCard, borderLeftColor: colors.success }]}>
              <Text style={[styles.resumoLabel, { color: colors.textSecondary }]}>Receitas</Text>
              <Text style={[styles.resumoValor, { color: colors.success }]}>+ R$ {estatisticas.totalReceita.toFixed(2).replace('.', ',')}</Text>
            </View>

            <View style={[styles.cardResumo, { backgroundColor: colors.bgCard, borderLeftColor: colors.danger }]}>
              <Text style={[styles.resumoLabel, { color: colors.textSecondary }]}>Despesas</Text>
              <Text style={[styles.resumoValor, { color: colors.danger }]}>- R$ {estatisticas.totalDespesa.toFixed(2).replace('.', ',')}</Text>
            </View>
          </View>

          <View style={styles.cardsResumoContainer}>
            <View style={[styles.cardResumo, { backgroundColor: colors.bgCard, borderLeftColor: estatisticas.saldo >= 0 ? colors.financas : colors.danger }]}>
              <Text style={[styles.resumoLabel, { color: colors.textSecondary }]}>Saldo do Mês</Text>
              <Text style={[styles.resumoValor, { color: estatisticas.saldo >= 0 ? colors.financas : colors.danger }]}>
                R$ {estatisticas.saldo.toFixed(2).replace('.', ',')}
              </Text>
            </View>

            <View style={[styles.cardResumo, { backgroundColor: colors.bgCard, borderLeftColor: colors.warning }]}>
              <Text style={[styles.resumoLabel, { color: colors.textSecondary }]}>Média / Dia (Gastos)</Text>
              <Text style={[styles.resumoValor, { color: colors.warning }]}>R$ {estatisticas.mediaDiaria.toFixed(2).replace('.', ',')}</Text>
            </View>
          </View>

          {(estatisticas.totalReceita > 0 || estatisticas.totalDespesa > 0) && (
            <View style={[styles.secaoGrafico, { backgroundColor: colors.bgCard }]}>
              <Text style={[styles.graficoTitulo, { color: colors.textPrimary }]}>Proporção Receita vs Despesa</Text>
              <View style={styles.barraProporcaoBg}>
                <View style={{ flex: estatisticas.totalReceita || 0.001, backgroundColor: colors.success, borderTopLeftRadius: 6, borderBottomLeftRadius: 6 }} />
                <View style={{ flex: estatisticas.totalDespesa || 0.001, backgroundColor: colors.danger, borderTopRightRadius: 6, borderBottomRightRadius: 6 }} />
              </View>
            </View>
          )}

          {Object.keys(estatisticas.porCategoria).length > 0 && (
            <View style={[styles.secaoGrafico, { backgroundColor: colors.bgCard }]}>
              <Text style={[styles.graficoTitulo, { color: colors.textPrimary }]}>Gastos por Categoria</Text>
              {Object.entries(estatisticas.porCategoria).map(([cat, val]) => {
                const perc = (val / (estatisticas.totalDespesa || 1)) * 100;
                return (
                  <View key={cat} style={{ marginBottom: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
                      <Text style={{ fontSize: 13, fontWeight: '500', color: colors.textPrimary }}>{cat}</Text>
                      <Text style={{ fontSize: 13, fontWeight: 'bold', color: colors.danger }}>R$ {val.toFixed(2).replace('.', ',')} ({perc.toFixed(0)}%)</Text>
                    </View>
                    <View style={[styles.barraCatBg, { backgroundColor: colors.bgCardSecondary }]}>
                      <View style={{ width: `${Math.min(perc, 100)}%`, backgroundColor: colors.financas, height: '100%', borderRadius: 4 }} />
                    </View>
                  </View>
                );
              })}
            </View>
          )}

          <Text style={[styles.graficoTitulo, { color: colors.textPrimary, marginTop: 15 }]}>Extrato do Mês ({transacoesDoMes.length})</Text>
          {transacoesDoMes.length === 0 ? (
            <Text style={{ textAlign: 'center', color: colors.textSecondary, marginTop: 20 }}>Nenhum lançamento neste mês.</Text>
          ) : (
            transacoesDoMes.map(item => (
              <View key={item.id} style={[styles.itemExtrato, { backgroundColor: colors.bgCard }]}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.itemDesc, { color: colors.textPrimary }]}>{item.descricao}</Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                    <Text style={[styles.itemTag, { backgroundColor: colors.financasBg, color: colors.financas }]}>{item.categoria}</Text>
                    <Text style={[styles.itemData, { color: colors.textSecondary }]}>{item.data.split('-').reverse().join('/')}</Text>
                    <Text style={[styles.itemTag, { backgroundColor: colors.bgCardSecondary, color: colors.textSecondary }]}>{item.origem}</Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  <Text style={[styles.itemValor, { color: item.tipo === 'RECEITA' ? colors.success : colors.danger }]}>
                    {item.tipo === 'RECEITA' ? '+' : '-'} R$ {item.valor.toFixed(2).replace('.', ',')}
                  </Text>
                  <TouchableOpacity onPress={() => apagarTransacao(item.id)}>
                    <FontAwesome name="trash-o" size={16} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

        </ScrollView>

        {/* MODAIS */}
        <Modal visible={modalImportar} animationType="slide" transparent>
          <KeyboardAvoidingView style={styles.modalBg} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} keyboardShouldPersistTaps="handled">
              <View style={[styles.modalCard, { backgroundColor: colors.bgCard }]}>
                <Text style={[styles.modalTitulo, { color: colors.textPrimary }]}>Importar Extrato (.OFX ou .CSV)</Text>
                <TouchableOpacity style={[styles.btnFilePicker, { borderColor: colors.financas, backgroundColor: colors.financasBg }]} onPress={escolherArquivo}>
                  <FontAwesome name="folder-open-o" size={24} color={colors.financas} />
                  <Text style={[styles.btnFilePickerTexto, { color: colors.financas }]}>Selecionar Arquivo do Celular</Text>
                </TouchableOpacity>
                <Text style={{ textAlign: 'center', color: colors.textSecondary, marginVertical: 10 }}>— OU COLE O TEXTO ABAIXO —</Text>
                <TextInput style={[styles.textArea, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Cole o conteúdo OFX ou CSV aqui..." multiline value={textoExtrato} onChangeText={setTextoExtrato} placeholderTextColor={colors.textSecondary} />
                <TouchableOpacity style={[styles.button, { backgroundColor: colors.financas }]} onPress={processarTextoColado}><Text style={styles.buttonText}>Processar Texto</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.button, { backgroundColor: '#64748B', marginTop: 10 }]} onPress={() => setModalImportar(false)}><Text style={styles.buttonText}>Cancelar</Text></TouchableOpacity>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </Modal>

        <Modal visible={modalManual} animationType="slide" transparent>
          <KeyboardAvoidingView style={styles.modalBg} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} keyboardShouldPersistTaps="handled">
              <View style={[styles.modalCard, { backgroundColor: colors.bgCard }]}>
                <Text style={[styles.modalTitulo, { color: colors.textPrimary }]}>Novo Lançamento Manual</Text>
                <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Descrição" value={fDesc} onChangeText={setFDesc} placeholderTextColor={colors.textSecondary} />
                <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Valor (R$)" keyboardType="numeric" value={fValor} onChangeText={setFValor} placeholderTextColor={colors.textSecondary} />
                <View style={{ flexDirection: 'row', gap: 10, marginBottom: 15 }}>
                  <TouchableOpacity style={[styles.tipoBtn, fTipo === 'RECEITA' && { backgroundColor: colors.success, borderColor: colors.success }]} onPress={() => setFTipo('RECEITA')}>
                    <Text style={[styles.tipoBtnTexto, fTipo === 'RECEITA' && { color: '#fff' }]}>Receita</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.tipoBtn, fTipo === 'DESPESA' && { backgroundColor: colors.danger, borderColor: colors.danger }]} onPress={() => setFTipo('DESPESA')}>
                    <Text style={[styles.tipoBtnTexto, fTipo === 'DESPESA' && { color: '#fff' }]}>Despesa</Text>
                  </TouchableOpacity>
                </View>
                <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Categoria" value={fCategoria} onChangeText={setFCategoria} placeholderTextColor={colors.textSecondary} />
                <TouchableOpacity style={[styles.button, { backgroundColor: colors.financas }]} onPress={adicionarManual}><Text style={styles.buttonText}>Salvar Lançamento</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.button, { backgroundColor: '#64748B', marginTop: 10 }]} onPress={() => setModalManual(false)}><Text style={styles.buttonText}>Cancelar</Text></TouchableOpacity>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </Modal>
      </View>
    </AnimatedScreen>
  );
}
