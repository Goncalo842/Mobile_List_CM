import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ItemCompra {
  texto: string;
  comprado: boolean;
}

export default function Compras() {
  const router = useRouter();
  const [item, setItem] = useState<string>('');
  const [lista, setLista] = useState<ItemCompra[]>([]);

  useEffect(() => {
    carregarCompras();
  }, []);

  useEffect(() => {
    if (lista.length > 0 || lista.length === 0) {
      salvarCompras();
    }
  }, [lista]);

  const carregarCompras = async () => {
    try {
      const comprasSalvas = await AsyncStorage.getItem('@compras');
      if (comprasSalvas) {
        setLista(JSON.parse(comprasSalvas));
      }
    } catch (error) {
      console.log('Erro ao carregar compras:', error);
    }
  };

  const salvarCompras = async () => {
    try {
      await AsyncStorage.setItem('@compras', JSON.stringify(lista));
    } catch (error) {
      console.log('Erro ao salvar compras:', error);
    }
  };

  const adicionarItem = () => {
    if (item.trim() === '') return;
    setLista([...lista, { texto: item, comprado: false }]);
    setItem('');
  };

  const toggleComprado = (index: number) => {
    const novaLista = [...lista];
    novaLista[index].comprado = !novaLista[index].comprado;
    setLista(novaLista);
  };

  const removerItem = (index: number) => {
    setLista(lista.filter((_, i) => i !== index));
  };

  const removerTodos = () => {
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
          <Text style={styles.title}>Lista de Compras</Text>
          <Text style={styles.subtitle}>Não esqueça nada no mercado</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Adicione um item..."
            value={item}
            onChangeText={setItem}
            style={styles.input}
            placeholderTextColor="#a89f91"
          />
          <TouchableOpacity style={styles.addButton} onPress={adicionarItem}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {lista.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={removerTodos}>
            <Text style={styles.clearButtonText}>Limpar Tudo</Text>
          </TouchableOpacity>
        )}

        <FlatList
          data={lista}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item: itemCompra, index }) => (
            <View style={styles.listItem}>
              <TouchableOpacity 
                style={styles.listItemContent}
                onPress={() => toggleComprado(index)}
              >
                <View style={[styles.checkbox, itemCompra.comprado && styles.checkboxChecked]}>
                  {itemCompra.comprado && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={[styles.listText, itemCompra.comprado && styles.listTextChecked]}>
                  {itemCompra.texto}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.removeButton} onPress={() => removerItem(index)}>
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}></Text>
              <Text style={styles.emptyText}>Lista vazia</Text>
              <Text style={styles.emptySubtext}>Adicione itens à sua lista de compras</Text>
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
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#c9b699',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#c9b699',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listText: {
    fontSize: 16,
    color: '#3d3329',
    flex: 1,
  },
  listTextChecked: {
    textDecorationLine: 'line-through',
    color: '#a89f91',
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