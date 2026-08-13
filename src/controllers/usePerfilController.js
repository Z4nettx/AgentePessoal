import { useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { UsuarioModel } from '../models/UsuarioModel';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export function usePerfilController(navigation) {
  const { usuarioLogado, atualizarUsuario, logout } = useAuth();
  const { modoEscuro, toggleModoEscuro } = useTheme();

  const [nome, setNome] = useState(usuarioLogado?.nome || '');
  const [foto, setFoto] = useState(usuarioLogado?.foto || null);

  const escolherFoto = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5
    });
    if (!result.canceled) setFoto(result.assets[0].uri);
  };

  const salvarPerfil = () => {
    try {
      UsuarioModel.atualizarPerfil(usuarioLogado.id, { nome, foto });
      atualizarUsuario({ nome, foto });
      Alert.alert('Sucesso', 'Perfil atualizado!');
      navigation.navigate('Dashboard');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao atualizar.');
    }
  };

  const handleLogoff = () => {
    try {
      logout();
      navigation.replace('Login');
    } catch (e) {
      console.error('Erro ao fazer logoff:', e);
    }
  };

  return {
    nome, setNome,
    foto, escolherFoto,
    salvarPerfil, handleLogoff,
    modoEscuro, toggleModoEscuro,
  };
}
