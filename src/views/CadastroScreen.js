import React from 'react';
import { KeyboardAvoidingView, ScrollView, TouchableWithoutFeedback, Keyboard, View, Text, TextInput, TouchableOpacity, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useCadastroController } from '../controllers/useCadastroController';

export default function CadastroScreen({ navigation }) {
  const { colors } = useTheme();
  const {
    nome, setNome,
    email, setEmail,
    senha, setSenha,
    confirmarSenha, setConfirmarSenha,
    handleCadastro,
  } = useCadastroController(navigation);

  return (
    <AnimatedScreen keyId="cadastro">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={[styles.containerCenter, { backgroundColor: colors.bgMain }]} keyboardShouldPersistTaps="handled">
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.innerForm}>
              <View style={[styles.appLogoBadge, { backgroundColor: colors.primaryBg }]}>
                <FontAwesome name="user-plus" size={32} color={colors.primary} />
              </View>
              <Text style={[styles.title, { color: colors.textPrimary }]}>Criar Conta</Text>
              <Text style={[styles.subtitleText, { color: colors.textSecondary }]}>Organize sua rotina pessoal com facilidade</Text>
              <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Nome completo" value={nome} onChangeText={setNome} placeholderTextColor={colors.textSecondary} />
              <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="E-mail" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} placeholderTextColor={colors.textSecondary} />
              <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} placeholderTextColor={colors.textSecondary} />
              <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Confirmar Senha" secureTextEntry value={confirmarSenha} onChangeText={setConfirmarSenha} placeholderTextColor={colors.textSecondary} />
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.85} onPress={handleCadastro}>
                <Text style={styles.buttonText}>Cadastrar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={[styles.linkText, { color: colors.primary }]}>Já tem uma conta? Faça Login</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedScreen>
  );
}
