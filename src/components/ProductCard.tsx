import { 
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native'
import React, { useState, FC } from 'react'
import { StackNavigationProp } from '@react-navigation/stack'

// NOTE: Assurez-vous que ces imports sont corrects
import { RootStackParamList, ProductParams } from '../navigation/AppNavigator' 
import { useNavigation } from '@react-navigation/native'
import { ChevronLeft } from 'lucide-react-native'
import ProductCard from '../components/ProductCard' 
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import TabBar from '../components/TabBar'

// --- DÉFINITIONS DES TYPES ET NAVIGATION ---

type CommandesPageNavigationProp = StackNavigationProp<RootStackParamList, 'CommandesPage'>

interface ProductData {
  name: string;
  imageUrl: string;
  stock: number;
  orders: number;
  interaction: number;
}

// Seuil défini ici, doit correspondre à celui dans ProductCard
const CRITICAL_STOCK_THRESHOLD = 10;

const CommandesPage = () => {
  const navigation = useNavigation<CommandesPageNavigationProp>()
  const [currentRoute, setCurrentRoute] = useState('Produits')
  const insets = useSafeAreaInsets()

  // --- DONNÉES DE PRODUITS (MOCK) ---
  const allProducts: ProductData[] = [
      // Critique (Orange)
      { name: "Cageot de tomates", imageUrl: "https://images.unsplash.com/photo-1548074697-3932a394f475?auto=format&fit=crop&w=150&h=100", stock: 5, orders: 2, interaction: 8 }, 
      // Normal (Blanc)
      { name: "Sacs de manioc", imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=150&h=100", stock: 15, orders: 5, interaction: 12 }, 
      // Critique (Orange)
      { name: "Paniers d'oignons", imageUrl: "https://images.unsplash.com/photo-1587049352846-4e2c836934c2?auto=format&fit=crop&w=150&h=100", stock: 8, orders: 1, interaction: 3 }, 
      // Normal (Blanc)
      { name: "Pois de Bambara", imageUrl: "https://images.unsplash.com/photo-1627886470876-0f7f329d49f6?auto=format&fit=crop&w=150&h=100", stock: 99, orders: 0, interaction: 25 },
      // Critique (Orange)
      { name: "Cageot de carottes", imageUrl: "https://images.unsplash.com/photo-1546777926-d98c5d15c898?auto=format&fit=crop&w=150&h=100", stock: 3, orders: 3, interaction: 10 },
      // Normal (Blanc)
      { name: "Pommes de terre", imageUrl: "https://images.unsplash.com/photo-1555543788-3e44b93f8e5f?auto=format&fit=crop&w=150&h=100", stock: 30, orders: 1, interaction: 15 },
  ];

  const PRODUCT_COUNT = allProducts.length;

  // --- TRI DES PRODUITS ---
  // Sépare les produits en stock critique et en stock suffisant
  const criticalStock = allProducts.filter(p => p.stock <= CRITICAL_STOCK_THRESHOLD);
  const regularStock = allProducts.filter(p => p.stock > CRITICAL_STOCK_THRESHOLD);


  // --- FONCTIONS DE NAVIGATION (Inchangées) ---

  const handleTabPress = (routeName: string) => {
      switch(routeName) {
          case 'Accueil':
              // @ts-ignore
              navigation.navigate('HomePage'); 
              break;
          case 'Statistiques':
              // @ts-ignore
              navigation.navigate('StatisticsPage'); 
              break;
          case 'Parametres':
              // @ts-ignore
              navigation.navigate('SettingsPage');
              break;
          default:
              setCurrentRoute(routeName);
      }
  }

  const navigateToProductDetail = (product: ProductData) => {
      const productParams: ProductParams = {
          name: product.name,
          imageUrl: product.imageUrl,
          stock: product.stock,
          orderCount: product.orders,
          orders: product.orders,
          interaction: product.interaction,
      };
      // @ts-ignore
      navigation.navigate('DetailProduct', { product: productParams });
  }

  const navigateToAddProduct = () => {
      // @ts-ignore
      navigation.navigate('AddProductScreen'); 
  }

  // --- RENDU ---
  
  return (
      <SafeAreaView style={styles.mainContainer}>
          <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

          {/* Header */}
          <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                  <ChevronLeft size={24} color={"#000000"}/>
              </TouchableOpacity>
              <Text style={styles.headerTitle}>
                  Produits ({PRODUCT_COUNT.toString().padStart(2, '0')})
              </Text>
          </View>
          
          <ScrollView
              style={styles.scrollView}
              contentContainerStyle={[
                  styles.contentContainer,
                  // Ajoute l'espace nécessaire pour que le dernier produit soit visible au-dessus des boutons
                  { paddingBottom: 100 } 
              ]}
              showsVerticalScrollIndicator={false}
          >
              {/* 1. SECTION STOCK CRITIQUE */}
              <Text style={styles.sectionTitle}>Stock critique</Text>
              
              {criticalStock.map((product, index) => (
                  <ProductCard
                      key={`critical-${index}`}
                      name={product.name}
                      imageUrl={product.imageUrl}
                      stock={product.stock}
                      orders={product.orders} 
                      interaction={product.interaction}
                      onPress={() => navigateToProductDetail(product)}
                  />
              ))}

              {/* 2. SÉPARATEUR (HR) */}
              {/* Afficher le séparateur uniquement s'il y a des produits critiques ET des produits réguliers */}
              {criticalStock.length > 0 && regularStock.length > 0 && (
                  <View style={styles.separator} />
              )}

              {/* 3. SECTION STOCK DISPONIBLE (RÉGULIER) */}
              <Text style={styles.sectionTitle}>Stock disponible</Text>

              {regularStock.length > 0 ? (
                  regularStock.map((product, index) => (
                      <ProductCard
                          key={`regular-${index}`}
                          name={product.name}
                          imageUrl={product.imageUrl}
                          stock={product.stock}
                          orders={product.orders} 
                          interaction={product.interaction}
                          onPress={() => navigateToProductDetail(product)}
                      />
                  ))
              ) : (
                  <Text style={styles.noStockText}>Aucun produit en stock régulier.</Text>
              )}
          </ScrollView>

          {/* Conteneur des boutons 'Importer' et 'Ajouter' */}
          <View style={styles.bottomButtonsContainer}>
              <TouchableOpacity style={styles.importButton}>
                  <Text style={styles.importButtonText}>Importer</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                  style={styles.addButton}
                  onPress={navigateToAddProduct} 
              >
                  <Text style={styles.addButtonText}>Ajouter</Text>
              </TouchableOpacity>
          </View>

          {/* Navigation par onglets (Tab Bar) */}
          <TabBar currentRoute={currentRoute} onTabPress={handleTabPress} />
      </SafeAreaView>
  )
}

// --- STYLES AJOUTÉS / MODIFIÉS ---

const styles = StyleSheet.create({
  mainContainer :{
      flex:1,
      backgroundColor : "#ffffff",
  },
  scrollView: {
      flex: 1,
  },
  contentContainer: {
      paddingHorizontal: 16,
      paddingVertical: 16,
  },
  header:{
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
  },
  backButton: {
      paddingRight: 10, 
  },
  headerTitle: {
      fontSize: 20,
      fontWeight: 'bold', 
      color: '#000000',
      flex: 1,
      textAlign: 'center',
  },
  sectionTitle: { // Renommage du style pour être plus générique
      fontSize: 18,
      fontWeight: 'bold',
      color: '#000000',
      marginTop: 10, 
      marginBottom: 8, 
  },
  // NOUVEAU: Style du séparateur
  separator: {
      height: 1,
      backgroundColor: '#E5E7EB', // Couleur grise claire
      marginVertical: 20, // Espace vertical pour l'alignement
      marginHorizontal: 10,
  },
  noStockText: {
      fontSize: 14,
      color: '#6B7280',
      textAlign: 'center',
      marginTop: 10,
  },
  // Styles pour les boutons du bas (inchangés de la version précédente)
  bottomButtonsContainer: {
      position: 'absolute',
      bottom: 50, 
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: '#ffffff', 
      borderTopWidth: 1,
      borderTopColor: '#f0f0f0',
      zIndex: 10,
  },
  importButton: {
      flex: 1,
      marginRight: 12,
      backgroundColor: '#F3F4F6', 
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#D1D5DB'
  },
  importButtonText: {
      color: '#4B5563',
      fontSize: 16,
      fontWeight: '600',
  },
  addButton: {
      flex: 1,
      backgroundColor: '#FF6B35', 
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
  },
  addButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
  }
})

export default CommandesPage;