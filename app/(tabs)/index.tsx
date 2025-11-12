import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Organizador</Text>
        <Text style={styles.heroSubtitle}>Pessoal</Text>
        <Text style={styles.heroDescription}>
          Simples. Elegante. Eficiente.
        </Text>
      </View>

      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Funcionalidades</Text>
        
        <View style={styles.featureCard}>
          <Text style={styles.featureNumber}>01</Text>
          <Text style={styles.featureTitle}>Lista de Tarefas</Text>
          <Text style={styles.featureDescription}>
            Organize suas atividades diárias de forma simples e prática
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureNumber}>02</Text>
          <Text style={styles.featureTitle}>Lista de Compras</Text>
          <Text style={styles.featureDescription}>
            Gerencie suas compras e nunca esqueça nada
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf8f5',
  },
  hero: {
    paddingTop: 60,
    paddingHorizontal: 30,
    paddingBottom: 50,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '300',
    color: '#3d3329',
    letterSpacing: 3,
  },
  heroSubtitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#3d3329',
    marginBottom: 15,
    letterSpacing: 3,
  },
  heroDescription: {
    fontSize: 16,
    color: '#8a7f72',
    textAlign: 'center',
    letterSpacing: 1.5,
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3d3329',
    marginBottom: 20,
    letterSpacing: 1,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 30,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#e8dfd2',
    shadowColor: '#c9b699',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featureNumber: {
    fontSize: 12,
    color: '#c9b699',
    marginBottom: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  featureTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3d3329',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  featureDescription: {
    fontSize: 14,
    color: '#8a7f72',
    lineHeight: 20,
  },
});