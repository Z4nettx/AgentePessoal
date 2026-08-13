import { useState } from 'react';
import { Alert } from 'react-native';
import { UsuarioModel } from '../models/UsuarioModel';
import { useAuth } from '../contexts/AuthContext';

export function useLoginController(navigation) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useAuth();

  const handleLogin = () => {
    if (!email || !senha) return Alert.alert('Erro', 'Preencha e-mail e senha.');
    const user = UsuarioModel.autenticar(email, senha);
    if (user) {
      login(user);
      navigation.replace('Dashboard');
    } else {
      Alert.alert('Erro', 'Credenciais inválidas.');
    }
  };

  return { email, setEmail, senha, setSenha, handleLogin };
}
