import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../styles/globalStyles';
import { useTheme } from '../contexts/ThemeContext';

export default function Cabecalho({ titulo, cor }) {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const corBotao = cor || colors.primary;

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const arrowX = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 0.92, useNativeDriver: true }),
      Animated.spring(arrowX, { toValue: -4, useNativeDriver: true })
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
      Animated.spring(arrowX, { toValue: 0, friction: 4, useNativeDriver: true })
    ]).start();
  };

  return (
    <View style={[styles.headerSimples, { borderBottomColor: corBotao + '20', backgroundColor: colors.bgMain }]}>
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.btnVoltar, { backgroundColor: corBotao + '15', borderColor: corBotao + '30' }]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Animated.View style={{ transform: [{ translateX: arrowX }] }}>
            <FontAwesome name="arrow-left" size={14} color={corBotao} />
          </Animated.View>
          <Text style={[styles.btnVoltarText, { color: corBotao }]}>Voltar</Text>
        </TouchableOpacity>
      </Animated.View>

      <Text style={[styles.headerTitulo, { color: colors.textPrimary }]}>{titulo}</Text>
    </View>
  );
}
