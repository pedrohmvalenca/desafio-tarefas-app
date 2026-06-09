import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// O endereço da API vem do arquivo .env (variável EXPO_PUBLIC_API_URL).
// Veja .env.example e o README para instruções.
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    carregarTarefas();
  }, []);

  async function carregarTarefas() {
    try {
      setCarregando(true);
      const resposta = await fetch(`${API_URL}/tarefas`);
      const dados = await resposta.json();
      setTarefas(dados);
    } catch (erro) {
      Alert.alert(
        'Erro de conexão',
        'Não foi possível buscar as tarefas. Verifique se a API está rodando e se o endereço API_URL está correto.'
      );
    } finally {
      setCarregando(false);
    }
  }

  async function adicionarTarefa() {
    if (!titulo.trim()) {
      Alert.alert('Atenção', 'Informe um título para a tarefa.');
      return;
    }
    try {
      await fetch(`${API_URL}/tarefas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, descricao }),
      });
      setTitulo('');
      setDescricao('');
      carregarTarefas();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível adicionar a tarefa.');
    }
  }

  async function alternarConcluida(tarefa) {
    try {
      await fetch(`${API_URL}/tarefas/${tarefa.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concluida: !tarefa.concluida }),
      });
      carregarTarefas();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível atualizar a tarefa.');
    }
  }

  async function salvarEdicao() {
    if (!editando.titulo.trim()) {
      Alert.alert('Atenção', 'Informe um título para a tarefa.');
      return;
    }
    try {
      await fetch(`${API_URL}/tarefas/${editando.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titulo: editando.titulo,
          descricao: editando.descricao,
        }),
      });
      setEditando(null);
      carregarTarefas();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível atualizar a tarefa.');
    }
  }

  function confirmarRemocao(id) {
    Alert.alert('Excluir', 'Deseja realmente excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => removerTarefa(id) },
    ]);
  }

  async function removerTarefa(id) {
    try {
      await fetch(`${API_URL}/tarefas/${id}`, { method: 'DELETE' });
      carregarTarefas();
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível excluir a tarefa.');
    }
  }

  function renderizarItem({ item }) {
    return (
      <View style={styles.item}>
        <TouchableOpacity
          style={styles.itemConteudo}
          onPress={() => alternarConcluida(item)}
        >
          <Text style={[styles.itemTitulo, item.concluida && styles.itemConcluido]}>
            {item.concluida ? '✅ ' : '⬜ '}{item.titulo}
          </Text>
          {!!item.descricao && (
            <Text style={[styles.itemDesc, item.concluida && styles.itemConcluido]}>
              {item.descricao}
            </Text>
          )}
        </TouchableOpacity>
        <View style={styles.acoes}>
          <TouchableOpacity
            onPress={() => setEditando({ ...item })}
            style={styles.botaoEditar}
          >
            <Text style={styles.textoBotaoAcao}>Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => confirmarRemocao(item.id)}
            style={styles.botaoRemover}
          >
            <Text style={styles.textoBotaoAcao}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.titulo}>Minhas Tarefas</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título da tarefa"
          value={titulo}
          onChangeText={setTitulo}
        />
        <TextInput
          style={styles.input}
          placeholder="Descrição (opcional)"
          value={descricao}
          onChangeText={setDescricao}
        />
        <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
          <Text style={styles.textoBotaoAdicionar}>+ Adicionar tarefa</Text>
        </TouchableOpacity>
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarItem}
          ListEmptyComponent={
            <Text style={styles.vazio}>Nenhuma tarefa cadastrada ainda.</Text>
          }
          contentContainerStyle={{ paddingBottom: 30 }}
          refreshing={carregando}
          onRefresh={carregarTarefas}
        />
      )}

      <Modal visible={!!editando} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={styles.modalCaixa}>
            <Text style={styles.modalTitulo}>Editar tarefa</Text>
            <TextInput
              style={styles.input}
              placeholder="Título"
              value={editando?.titulo}
              onChangeText={(v) => setEditando({ ...editando, titulo: v })}
            />
            <TextInput
              style={styles.input}
              placeholder="Descrição"
              value={editando?.descricao}
              onChangeText={(v) => setEditando({ ...editando, descricao: v })}
            />
            <View style={styles.modalAcoes}>
              <TouchableOpacity
                onPress={() => setEditando(null)}
                style={styles.botaoCancelar}
              >
                <Text style={styles.textoBotaoAcao}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={salvarEdicao}
                style={[styles.botaoAdicionar, { flex: 1 }]}
              >
                <Text style={styles.textoBotaoAdicionar}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#1e293b',
  },
  form: { marginBottom: 16 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 15,
  },
  botaoAdicionar: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotaoAdicionar: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  item: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemConteudo: { marginBottom: 8 },
  itemTitulo: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  itemDesc: { color: '#555', marginTop: 4 },
  itemConcluido: { textDecorationLine: 'line-through', color: '#888' },
  acoes: { flexDirection: 'row', gap: 8 },
  botaoEditar: {
    backgroundColor: '#64748b',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  botaoRemover: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  botaoCancelar: {
    backgroundColor: '#64748b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
  },
  textoBotaoAcao: { color: '#fff', fontWeight: '600' },
  vazio: { textAlign: 'center', color: '#888', marginTop: 40, fontSize: 15 },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCaixa: { backgroundColor: '#fff', borderRadius: 12, padding: 16 },
  modalTitulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  modalAcoes: { flexDirection: 'row', gap: 8, marginTop: 8 },
});
