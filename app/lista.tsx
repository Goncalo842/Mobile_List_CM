import React, { useState } from 'react';
import { View, TextInput, Button, Text, FlatList, TouchableOpacity } from 'react-native';

export default function Lista() {
  // Tipo das variáveis de estado
  const [tarefa, setTarefa] = useState<string>(''); // string
  const [lista, setLista] = useState<string[]>([]); // array de strings

  const adicionarTarefa = () => {
    if (tarefa.trim() === '') return;
    setLista([...lista, tarefa]);
    setTarefa('');
  };

  const removerTarefa = (index: number) => {
    setLista(lista.filter((_, i) => i !== index));
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <TextInput
        placeholder="Escreve uma tarefa"
        value={tarefa}
        onChangeText={setTarefa}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button title="Adicionar" onPress={adicionarTarefa} />

      <FlatList
        data={lista}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => removerTarefa(index)}>
            <Text style={{ padding: 10, fontSize: 18 }}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
