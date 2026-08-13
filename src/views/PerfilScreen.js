import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Image, KeyboardAvoidingView, Platform, Switch } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import Cabecalho from '../components/Cabecalho';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { usePerfilController } from '../controllers/usePerfilController';

export default function PerfilScreen({ navigation }) {
  const { colors } = useTheme();
  const {
    nome, setNome,
    foto, escolherFoto,
    salvarPerfil, handleLogoff,
    modoEscuro, toggleModoEscuro,
  } = usePerfilController(navigation);

  return (
    <AnimatedScreen keyId="perfil">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
          <Cabecalho titulo="Seu Perfil & Configurações" cor={colors.primary} />
          <ScrollView contentContainerStyle={styles.contentCentro} keyboardShouldPersistTaps="handled">
            <TouchableOpacity onPress={escolherFoto} style={{ alignItems: 'center' }}>
              <Image source={{ uri: foto || 'https://via.placeholder.com/150' }} style={[styles.profileAvatar, { borderColor: colors.primary }]} />
              <Text style={[styles.linkTextAvatar, { color: colors.primary }]}>Alterar Foto de Perfil</Text>
            </TouchableOpacity>

            <TextInput
              style={[styles.input, { marginTop: 25, backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]}
              placeholder="Seu Nome"
              value={nome}
              onChangeText={setNome}
              placeholderTextColor={colors.textSecondary}
            />

            {/* CARD DE SELEÇÃO DE MODO ESCURO */}
            <View style={[styles.cardSetting, { backgroundColor: colors.bgCard, borderColor: colors.borderColor }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <FontAwesome name={modoEscuro ? "moon-o" : "sun-o"} size={20} color={colors.primary} />
                <View>
                  <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>Modo Escuro</Text>
                  <Text style={{ fontSize: 11, color: colors.textSecondary }}>Ajusta a paleta visual do aplicativo</Text>
                </View>
              </View>
              <Switch
                value={modoEscuro}
                onValueChange={toggleModoEscuro}
                trackColor={{ false: '#CBD5E1', true: colors.primary }}
                thumbColor="#FFF"
              />
            </View>

            <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.85} onPress={salvarPerfil}>
              <Text style={styles.buttonText}>Salvar Alterações</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, { backgroundColor: colors.danger, marginTop: 15 }]} activeOpacity={0.85} onPress={handleLogoff}>
              <Text style={styles.buttonText}>Sair da Conta (Logoff)</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </AnimatedScreen>
  );
}
