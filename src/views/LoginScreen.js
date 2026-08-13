import React from 'react';
import { KeyboardAvoidingView, ScrollView, TouchableWithoutFeedback, Keyboard, View, Text, TextInput, TouchableOpacity, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useLoginController } from '../controllers/useLoginController';

export default function LoginScreen({ navigation }) {
  const { colors } = useTheme();
  const { email, setEmail, senha, setSenha, handleLogin } = useLoginController(navigation);

  return (
    <AnimatedScreen keyId="login">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={[styles.containerCenter, { backgroundColor: colors.bgMain }]} keyboardShouldPersistTaps="handled">
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.innerForm}>
              <View style={[styles.appLogoBadge, { backgroundColor: colors.primaryBg }]}>
                <FontAwesome name="check-circle" size={36} color={colors.primary} />
              </View>
              <Text style={[styles.title, { color: colors.textPrimary }]}>Bem-vindo de volta!</Text>
              <Text style={[styles.subtitleText, { color: colors.textSecondary }]}>Acesse o seu assistente de rotina</Text>
              <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Seu e-mail" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} placeholderTextColor={colors.textSecondary} />
              <TextInput style={[styles.input, { backgroundColor: colors.inputBg, borderColor: colors.borderColor, color: colors.textPrimary }]} placeholder="Sua senha" secureTextEntry value={senha} onChangeText={setSenha} placeholderTextColor={colors.textSecondary} />
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.85} onPress={handleLogin}>
                <Text style={styles.buttonText}>Entrar no App</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
                <Text style={[styles.linkText, { color: colors.primary }]}>Não tem uma conta? Cadastre-se</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedScreen>
  );
}
