import React from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import AnimatedScreen from '../components/AnimatedScreen';
import Cabecalho from '../components/Cabecalho';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';
import { useChatbotController } from '../controllers/useChatbotController';

export default function ChatbotScreen() {
  const { colors } = useTheme();
  const { mensagens, input, setInput, enviarMensagem } = useChatbotController();

  return (
    <AnimatedScreen keyId="chatbot">
      <View style={[styles.containerMain, { backgroundColor: colors.bgMain }]}>
        <Cabecalho titulo="Assistente IA" cor={colors.chatbot} />
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <FlatList
            data={mensagens}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 20, flexGrow: 1 }}
            renderItem={({ item }) => (
              <View style={[
                styles.balaoMensagem,
                item.role === 'user'
                  ? [styles.balaoUsuario, { backgroundColor: colors.chatbot }]
                  : [styles.balaoIA, { backgroundColor: colors.bgCardSecondary }]
              ]}>
                <Text style={[styles.textoMensagem, item.role === 'user' ? { color: '#fff' } : { color: colors.textPrimary }]}>
                  {item.text}
                </Text>
              </View>
            )}
          />
          <View style={[styles.chatInputContainer, { backgroundColor: colors.bgCard, borderColor: colors.borderColor }]}>
            <TextInput style={[styles.chatInput, { backgroundColor: colors.inputBg, color: colors.textPrimary }]} placeholder="Digite sua mensagem..." value={input} onChangeText={setInput} placeholderTextColor={colors.textSecondary} />
            <TouchableOpacity activeOpacity={0.8} style={[styles.chatButton, { backgroundColor: colors.chatbot }]} onPress={enviarMensagem}>
              <FontAwesome name="send" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </AnimatedScreen>
  );
}
