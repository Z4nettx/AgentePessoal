import React from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from './src/contexts/AuthContext';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { useAppBootstrap } from './src/controllers/useAppBootstrap';
import AppNavigator from './src/navigation/AppNavigator';

// Componente interno: só pode usar useTheme/useAppBootstrap depois que os
// Providers (Auth/Theme) já estão montados acima dele.
function Root() {
  const { colors } = useTheme();
  const { pronto } = useAppBootstrap();

  // Evita "piscar" a tela de Login antes de a sessão salva ser restaurada
  if (!pronto) {
    return <View style={{ flex: 1, backgroundColor: colors.bgMain }} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgMain }}>
      <StatusBar style={colors.statusBar} />
      <AppNavigator />
    </View>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Root />
      </ThemeProvider>
    </AuthProvider>
  );
}
