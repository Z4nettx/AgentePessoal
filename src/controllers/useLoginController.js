import { useState } from 'react';
import { Alert } from 'react-native';
import { UsuarioModel } from '../models/UsuarioModel';
import { useAuth } from '../contexts/AuthContext';

export function useLoginController(navigation) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email || !senha) return Alert.alert('Erro', 'Preencha e-mail e senha.');
    try {
      const user = await UsuarioModel.autenticar(email, senha);
      if (user) {
        login(user);
        navigation.replace('Dashboard');
      } else {
        Alert.alert('Erro', 'Credenciais inválidas.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível efetuar o login.');
    }
  };

  return { email, setEmail, senha, setSenha, handleLogin };
}
