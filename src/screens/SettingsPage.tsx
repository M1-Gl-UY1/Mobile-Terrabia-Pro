import React, { useEffect, useState,  } from 'react';
import { View, Text, StyleSheet, ScrollView , ActivityIndicator} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import TabBar from '../components/TabBar';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type SettingsPageNavigationProp = StackNavigationProp<RootStackParamList, 'SettingsPage'>;

const SettingsPage = () => {
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<SettingsPageNavigationProp>();
  const [currentRoute, setCurrentRoute] = React.useState('Parametres');
  const insets = useSafeAreaInsets();

  // Ici je simu;e le temp de chargement
  useEffect(() =>{
    const timer = setTimeout(() =>{
      setLoading(false);
    }, 1500);
    return ()=> clearTimeout(timer)
  }, []);

  const handleTabPress = (routeName: string) => {
    switch(routeName) {
      case 'Accueil':
        navigation.navigate('HomePage');
        break;
      case 'Produits':
        navigation.navigate('CommandesPage');
        break;
      case 'Statistiques':
        navigation.navigate('StatisticsPage');
        break;
      default:
        setCurrentRoute('Parametres');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Paramètres</Text>
      </View>
      {/* Ici je simule le temp de chargement */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#F48C06" />
          <Text style={{ marginTop: 10, color: '#F48C06' }}>Chargement des paramètres...</Text>
        </View>
      ) : (
        <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: 80 + (insets.bottom || 0) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Configuration de l'application</Text>
        {/* Ajoutez ici le contenu de votre page de paramètres */}
      </ScrollView>
 
      )}
      
      <TabBar currentRoute={currentRoute} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SettingsPage;