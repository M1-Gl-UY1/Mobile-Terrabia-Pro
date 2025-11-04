import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
// 💡 IMPORTANT : Utiliser useSafeAreaInsets pour une adaptation parfaite
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'; 

import { DashboardData } from '../data/types';
import dashboardData from '../data/dashboardData.json';
import IndicatorCard from '../components/IndicatorCard';
import SalesChart from '../components/SalesChart';
import ProductPieChart from '../components/ProductPieChart';
// Utilisation de lucide-react-native
import { Home, List, Settings } from 'lucide-react-native'; 
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomePageNavigationProp = StackNavigationProp<RootStackParamList, 'HomePage'>;


const HomePage = () => {
  const navigation = useNavigation<HomePageNavigationProp>();

  const commandeOption = ()=>{
    navigation.navigate('CommandesPage');
  }

  const [data, setData] = useState<DashboardData | null>(null);
  
  // 💡 Hook pour récupérer les marges de la zone sûre
  const insets = useSafeAreaInsets(); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(dashboardData as DashboardData);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  if (!data) {
    return (
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loading}>Chargement...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { user, indicators, wallet, messagesCount, salesByMonth, salesByProduct } = data;

  // Composant de la barre de navigation
  const BottomNavBar = () => (
    // 💡 Le paddingBottom est appliqué ici pour compenser la zone de découpe du téléphone (encoche)
    <View 
        style={[
            styles.navBar, 
            { paddingBottom: insets.bottom || 12, height: 55 + (insets.bottom || 0) } // Ajustement de la hauteur totale
        ]}
    >
      <TouchableOpacity style={styles.navBarItemActive}>
        <Home size={24} color="#FF8C00" />
        <Text style={styles.navBarTextActive}>Accueil</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navBarItem} onPress={commandeOption}>
        <List size={24} color="#555" />
        <Text style={styles.navBarText}>Commandes</Text>
      </TouchableOpacity>
      
    </View>
  );

  return (
    // 💡 SafeAreaView gère le haut, le bas est géré manuellement pour la navbar
    <SafeAreaView style={styles.mainContainer}> 
      {/* Contenu défilable */}
      <ScrollView
        style={styles.scrollView}
        // 💡 Ajuster le paddingBottom pour que le dernier contenu ne soit pas caché par la barre fixe
        contentContainerStyle={[
          styles.scrollViewContent, 
          { paddingBottom: 55 + (insets.bottom || 0) + 20 } // Hauteur de la barre + insets + marge
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
        </View>

        {/* ... Reste du contenu de la page (Indicators, Messages, Wallet, Charts) ... */}
        <View style={styles.indicatorsRow}>
            {indicators.map((ind, i) => (
              <IndicatorCard
                key={ind.title}
                indicator={ind}
                color={i === 0 ? '#4CAF50' : '#00ACC1'}
              />
            ))}
        </View>

        <View style={styles.messagesRow}>
          <Text style={styles.messagesText}>Messages ({messagesCount})</Text>
          <TouchableOpacity style={styles.verifyBtn}>
            <Text style={styles.verifyText}>Vérifier</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.walletCard}>
          <Text style={styles.walletTitle}>{wallet.title}</Text>
          <View style={styles.walletValue}>
            <Text style={styles.walletAmount}>
              {wallet.value} {wallet.currency.toUpperCase()}
            </Text>
          </View>
        </View>

        <SalesChart salesData={salesByMonth} />
        <ProductPieChart productData={salesByProduct} />
        
        {/* Espace ajouté automatiquement par contentContainerStyle */}
      </ScrollView>

      {/* Barre de navigation fixe */}
      <BottomNavBar />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    // paddingBottom est maintenant dynamique dans le composant
  },
  // ... (Styles existants pour loading, header, avatar, name, etc.) ...
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loading: {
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
  // 💡 STYLES ADAPTATIFS DE LA BARRE DE NAVIGATION
  navBar: {
    flexDirection: 'row',
    // 💡 Utilisation de 'space-around' ou 'space-evenly' pour une répartition adaptative
    justifyContent: 'space-around', 
    alignItems: 'center',
    backgroundColor: 'white',
    // paddingVertical a été déplacé dans le style en ligne pour être fusionné avec insets.bottom
    borderTopWidth: 1,
    borderTopColor: '#eee',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navBarItem: {
    // 💡 'flex: 1' garantit que les éléments se partagent l'espace horizontal de manière égale
    flex: 1, 
    alignItems: 'center',
    paddingVertical: 4, // Pour s'assurer qu'il y a un peu d'espace au-dessus du contenu
  },
  navBarItemActive: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  navBarText: {
    fontSize: 12,
    color: '#555',
    marginTop: 4,
  },
  navBarTextActive: {
    fontSize: 12,
    color: '#FF8C00',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default HomePage;