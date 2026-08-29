import { useState } from 'react';
import { Alert } from 'react-native';
import { UsuarioModel } from '../models/UsuarioModel';

export function useCadastroController(navigation) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  const handleCadastro = async () => {
    if (!nome || !email || !senha) return Alert.alert('Erro', 'Preencha todos os campos.');
    if (senha !== confirmarSenha) return Alert.alert('Erro', 'As senhas não coincidem.');
    try {
      await UsuarioModel.criar({ nome, email, senha });
      Alert.alert('Sucesso', 'Cadastro efetuado! Faça seu login.');
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Erro', 'Este e-mail já está cadastrado.');
    }
  };

  return {
    nome, setNome,
    email, setEmail,
    senha, setSenha,
    confirmarSenha, setConfirmarSenha,
    handleCadastro,
  };
}
