import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Tarefas() {
  const router = useRouter();
  const [tarefa, setTarefa] = useState<string>('');
  const [lista, setLista] = useState<string[]>([]);

  useEffect(() => {
    carregarTarefas();
  }, []);

  useEffect(() => {
    salvarTarefas();
  }, [lista]);

  const carregarTarefas = async () => {
    try {
      const tarefasSalvas = await AsyncStorage.getItem('@tarefas');
      if (tarefasSalvas) {
        setLista(JSON.parse(tarefasSalvas));
      }
    } catch (error) {
      console.log('Erro ao carregar tarefas:', error);
    }
  };

  const salvarTarefas = async () => {
    try {
      await AsyncStorage.setItem('@tarefas', JSON.stringify(lista));
    } catch (error) {
      console.log('Erro ao salvar tarefas:', error);
    }
  };

  const adicionarTarefa = () => {
    if (tarefa.trim() === '') return;
    setLista([...lista, tarefa]);
    setTarefa('');
  };

  const removerTarefa = (index: number) => {
    setLista(lista.filter((_, i) => i !== index));
  };

  const removerTodasTarefas = () => {
    setLista([]);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Lista de Tarefas</Text>
          <Text style={styles.subtitle}>Organize seu dia de forma elegante</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Adicione uma nova tarefa..."
            value={tarefa}
            onChangeText={setTarefa}
            style={styles.input}
            placeholderTextColor="#a89f91"
          />
          <TouchableOpacity style={styles.addButton} onPress={adicionarTarefa}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {lista.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={removerTodasTarefas}>
            <Text style={styles.clearButtonText}>Limpar Tudo</Text>
          </TouchableOpacity>
        )}

        <FlatList
          data={lista}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.listItem}>
              <View style={styles.listItemContent}>
                <View style={styles.checkCircle} />
                <Text style={styles.listText}>{item}</Text>
              </View>
              <TouchableOpacity style={styles.removeButton} onPress={() => removerTarefa(index)}>
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}></Text>
              <Text style={styles.emptyText}>Nenhuma tarefa ainda</Text>
              <Text style={styles.emptySubtext}>Adicione sua primeira tarefa acima</Text>
            </View>
          }
          contentContainerStyle={lista.length === 0 && styles.emptyList}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf8f5',
    padding: 20,
    paddingTop: 60,
  },
  backButton: {
    marginBottom: 20,
  },
  backButtonText: {
    color: '#c9b699',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3d3329',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#8a7f72',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#e8dfd2',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#3d3329',
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#c9b699',
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#c9b699',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#f5f0e8',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e8dfd2',
  },
  clearButtonText: {
    color: '#8a7f72',
    fontSize: 14,
    fontWeight: '600',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e8dfd2',
    shadowColor: '#c9b699',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#c9b699',
    marginRight: 12,
    backgroundColor: '#fff',
  },
  listText: {
    fontSize: 16,
    color: '#3d3329',
    flex: 1,
  },
  removeButton: {
    backgroundColor: '#f5f0e8',
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e8dfd2',
  },
  removeButtonText: {
    color: '#8a7f72',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#3d3329',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    textAlign: 'center',
    color: '#8a7f72',
    fontSize: 14,
  },
});