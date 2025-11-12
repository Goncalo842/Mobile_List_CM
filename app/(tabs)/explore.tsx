import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function Explore() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Listas</Text>
        <Text style={styles.subtitle}>Escolha uma opção para começar</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.card}
          onPress={() => router.push('/tarefas')}
          activeOpacity={0.8}
        >
          <View style={styles.cardContent}>
            <MaterialIcons name="check-circle" size={64} color="#c9b699" style={styles.cardIcon} />
            <Text style={styles.cardTitle}>Lista de Tarefas</Text>
            <Text style={styles.cardDescription}>Organize suas tarefas</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          onPress={() => router.push('/compras')}
          activeOpacity={0.8}
        >
          <View style={styles.cardContent}>
            <FontAwesome5 name="shopping-cart" size={56} color="#c9b699" style={styles.cardIcon} />
            <Text style={styles.cardTitle}>Lista de Compras</Text>
            <Text style={styles.cardDescription}>Gerencie suas compras</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Escolhe em um card para começar</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf8f5',
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 50,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#3d3329',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#8a7f72',
    letterSpacing: 0.5,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 24,
    paddingHorizontal: 10,
  },
  card: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#c9b699',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  cardContent: {
    padding: 40,
    backgroundColor: '#fff',
    borderRadius: 24,
    position: 'relative',
    borderWidth: 2,
    borderColor: '#e8dfd2',
    alignItems: 'center',
  },
  cardIcon: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#3d3329',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  cardDescription: {
    fontSize: 15,
    color: '#8a7f72',
    lineHeight: 22,
    textAlign: 'center',
  },
  arrow: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#c9b699',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#c9b699',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  arrowText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#8a7f72',
    letterSpacing: 0.5,
  },
});