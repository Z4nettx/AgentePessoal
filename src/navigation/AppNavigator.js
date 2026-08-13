import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CadastroScreen from '../views/CadastroScreen';
import LoginScreen from '../views/LoginScreen';
import DashboardScreen from '../views/DashboardScreen';
import PerfilScreen from '../views/PerfilScreen';
import FinancasScreen from '../views/FinancasScreen';
import TreinosScreen from '../views/TreinosScreen';
import AnotacoesScreen from '../views/AnotacoesScreen';
import AgendaScreen from '../views/AgendaScreen';
import ChatbotScreen from '../views/ChatbotScreen';

import { useAuth } from '../contexts/AuthContext';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { usuarioLogado } = useAuth();

  // Define a rota inicial conforme haja (ou não) sessão restaurada pelo
  // useAppBootstrap — equivalente ao antigo `telaAtual` inicial ('Login'/'Dashboard').
  const rotaInicial = usuarioLogado ? 'Dashboard' : 'Login';

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={rotaInicial}
        screenOptions={{ headerShown: false, animation: 'none' }}
      >
        <Stack.Screen name="Cadastro" component={CadastroScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Perfil" component={PerfilScreen} />
        <Stack.Screen name="Financas" component={FinancasScreen} />
        <Stack.Screen name="Treinos" component={TreinosScreen} />
        <Stack.Screen name="Anotacoes" component={AnotacoesScreen} />
        <Stack.Screen name="Agenda" component={AgendaScreen} />
        <Stack.Screen name="Chatbot" component={ChatbotScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
