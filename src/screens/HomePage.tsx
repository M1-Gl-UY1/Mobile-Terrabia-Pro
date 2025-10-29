// HomePage.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { DashboardData } from '../data/types';
import dashboardData from '../data/dashboardData.json';
import IndicatorCard from '../components/IndicatorCard';
import SalesChart from '../components/SalesChart';
import ProductPieChart from '../components/ProductPieChart';

const HomePage = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setData(dashboardData as DashboardData);
    }, 300);
  }, []);

  if (!data) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Chargement...</Text>
      </View>
    );
  }

  const { user, indicators, wallet, messagesCount, salesByMonth, salesByProduct } = data;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
      </View>

      {/* Indicateurs */}
      <View style={styles.indicatorsRow}>
        {indicators.map((ind, i) => (
          <IndicatorCard
            key={ind.title}
            indicator={ind}
            color={i === 0 ? '#4CAF50' : '#00ACC1'}
          />
        ))}
      </View>

      {/* Messages + Vérifier */}
      <View style={styles.messagesRow}>
        <Text style={styles.messagesText}>Messages ({messagesCount})</Text>
        <TouchableOpacity style={styles.verifyBtn}>
          <Text style={styles.verifyText}>Vérifier</Text>
        </TouchableOpacity>
      </View>

      {/* Portefeuille */}
      <View style={styles.walletCard}>
        <Text style={styles.walletTitle}>{wallet.title}</Text>
        <View style={styles.walletValue}>
          <Text style={styles.walletAmount}>
            {wallet.value} {wallet.currency.toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Graphiques */}
      <SalesChart salesData={salesByMonth} />
      <ProductPieChart productData={salesByProduct} />

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  loading: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
  name: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  indicatorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  messagesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  messagesText: {
    fontSize: 15,
    color: '#444',
    fontWeight: '600',
  },
  verifyBtn: {
    backgroundColor: '#FF8C00',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  verifyText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  walletCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  walletTitle: {
    fontSize: 15,
    color: '#555',
  },
  walletValue: {
    backgroundColor: '#FF8C00',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  walletAmount: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});

export default HomePage;