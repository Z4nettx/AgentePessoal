import { useState, useEffect, useMemo } from 'react';
import { Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { TransacaoModel } from '../models/TransacaoModel';
import { parseExtrato } from '../utils/extratoParser';
import { useAuth } from '../contexts/AuthContext';

export const MESES_NOMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

export function useFinancasController() {
  const { usuarioLogado } = useAuth();
  const hoje = new Date();

  const [mesAno, setMesAno] = useState({ mes: hoje.getMonth(), ano: hoje.getFullYear() });
  const [transacoes, setTransacoes] = useState([]);
  const [modalImportar, setModalImportar] = useState(false);
  const [modalManual, setModalManual] = useState(false);
  const [textoExtrato, setTextoExtrato] = useState('');

  const [fDesc, setFDesc] = useState('');
  const [fValor, setFValor] = useState('');
  const [fTipo, setFTipo] = useState('DESPESA');
  const [fCategoria, setFCategoria] = useState('Alimentação');

  const carregarTransacoes = () => {
    try {
      setTransacoes(TransacaoModel.listarPorUsuario(usuarioLogado.id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregarTransacoes();
  }, []);

  const mudarMes = (delta) => {
    let novoMes = mesAno.mes + delta;
    let novoAno = mesAno.ano;
    if (novoMes < 0) { novoMes = 11; novoAno -= 1; }
    else if (novoMes > 11) { novoMes = 0; novoAno += 1; }
    setMesAno({ mes: novoMes, ano: novoAno });
  };

  const transacoesDoMes = useMemo(() => {
    return transacoes.filter(t => {
      const d = new Date(t.data + 'T00:00:00');
      return d.getMonth() === mesAno.mes && d.getFullYear() === mesAno.ano;
    });
  }, [transacoes, mesAno]);

  const estatisticas = useMemo(() => {
    let receita = 0;
    let despesa = 0;
    const porCategoria = {};

    transacoesDoMes.forEach(t => {
      if (t.tipo === 'RECEITA') {
        receita += t.valor;
      } else {
        despesa += t.valor;
        porCategoria[t.categoria] = (porCategoria[t.categoria] || 0) + t.valor;
      }
    });

    const diasNoMes = new Date(mesAno.ano, mesAno.mes + 1, 0).getDate();
    const diaAtualOuMax = (mesAno.mes === hoje.getMonth() && mesAno.ano === hoje.getFullYear()) ? hoje.getDate() : diasNoMes;
    const mediaDiaria = despesa / (diaAtualOuMax || 1);

    return {
      totalReceita: receita,
      totalDespesa: despesa,
      saldo: receita - despesa,
      mediaDiaria: mediaDiaria,
      porCategoria: porCategoria
    };
  }, [transacoesDoMes, mesAno]);

  const salvarLoteTransacoes = (lista) => {
    try {
      TransacaoModel.inserirLote(usuarioLogado.id, lista);
      carregarTransacoes();
      Alert.alert('Sucesso', `${lista.length} transações importadas com sucesso!`);
    } catch (e) {
      Alert.alert('Erro', 'Falha ao salvar transações.');
    }
  };

  const escolherArquivo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const fileUri = result.assets[0].uri;
        const content = await FileSystem.readAsStringAsync(fileUri);
        const parsed = parseExtrato(content);

        if (parsed.length > 0) {
          salvarLoteTransacoes(parsed);
          setModalImportar(false);
        } else {
          Alert.alert('Aviso', 'Nenhuma transação válida foi encontrada no arquivo.');
        }
      }
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível ler o arquivo selecionado.');
    }
  };

  const processarTextoColado = () => {
    if (!textoExtrato.trim()) return Alert.alert('Aviso', 'Cole o texto do extrato primeiro.');
    const parsed = parseExtrato(textoExtrato);

    if (parsed.length > 0) {
      salvarLoteTransacoes(parsed);
      setTextoExtrato('');
      setModalImportar(false);
    } else {
      Alert.alert('Erro', 'Formato de texto não reconhecido.');
    }
  };

  const adicionarManual = () => {
    if (!fDesc || !fValor) return Alert.alert('Erro', 'Preencha a descrição e o valor.');
    const valNum = parseFloat(fValor.replace(',', '.'));
    if (isNaN(valNum) || valNum <= 0) return Alert.alert('Erro', 'Valor inválido.');

    const hojeStr = new Date().toISOString().split('T')[0];
    salvarLoteTransacoes([{
      descricao: fDesc,
      valor: valNum,
      tipo: fTipo,
      categoria: fCategoria,
      data: hojeStr,
      origem: 'MANUAL'
    }]);

    setFDesc('');
    setFValor('');
    setModalManual(false);
  };

  const apagarTransacao = (id) => {
    Alert.alert('Excluir', 'Deseja apagar este lançamento?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          TransacaoModel.remover(id);
          carregarTransacoes();
        }
      }
    ]);
  };

  return {
    mesAno, mudarMes,
    transacoesDoMes,
    estatisticas,
    modalImportar, setModalImportar,
    modalManual, setModalManual,
    textoExtrato, setTextoExtrato,
    fDesc, setFDesc,
    fValor, setFValor,
    fTipo, setFTipo,
    fCategoria, setFCategoria,
    escolherArquivo,
    processarTextoColado,
    adicionarManual,
    apagarTransacao,
  };
}
