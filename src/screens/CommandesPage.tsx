import { 
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Image, // Ajouté pour les images de placeholder
} from 'react-native'
import React, { useState } from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
// NOTE: ProductParams doit correspondre aux données réelles de ProductCard
import { RootStackParamList, ProductParams } from '../navigation/AppNavigator' 
import { useNavigation } from '@react-navigation/native'
import { ChevronLeft, Plus } from 'lucide-react-native' // Ajout de Plus pour le bouton
import ProductCard from '../components/ProductCard' 
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import TabBar from '../components/TabBar'

// --- DÉFINITION DES TYPES ET NAVIGATION ---

type CommandesPageNavigationProp = StackNavigationProp<RootStackParamList, 'CommandesPage'>

// Structure d'un produit (simplifiée)
interface ProductData {
    name: string;
    imageUrl: string;
    stock: number;
    orders: number;
    interaction: number;
}


const CommandesPage = () => {
    const navigation = useNavigation<CommandesPageNavigationProp>()
    const [currentRoute, setCurrentRoute] = useState('Produits')
    const insets = useSafeAreaInsets()

    // --- DONNÉES DE PRODUITS (MOCK) ---
    // Utilisation de 5 produits pour simuler le scrolling et l'affichage de la liste
    const tomatoData: ProductData[] = [
        { name: "Cageot de tomates", imageUrl: "https://images.unsplash.com/photo-1548074697-3932a394f475?auto=format&fit=crop&w=150&h=100", stock: 230, orders: 2, interaction: 8 }, 
        { name: "Sacs de manioc", imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=150&h=100", stock: 15, orders: 5, interaction: 12 }, 
        { name: "Paniers d'oignons", imageUrl: "https://images.unsplash.com/photo-1587049352846-4e2c836934c2?auto=format&fit=crop&w=150&h=100", stock: 8, orders: 1, interaction: 3 }, 
        { name: "Pois de Bambara", imageUrl: "https://images.unsplash.com/photo-1627886470876-0f7f329d49f6?auto=format&fit=crop&w=150&h=100", stock: 99, orders: 0, interaction: 25 },
        { name: "Cageot de carottes", imageUrl: "https://images.unsplash.com/photo-1546777926-d98c5d15c898?auto=format&fit=crop&w=150&h=100", stock: 42, orders: 3, interaction: 10 },
    ];

    const PRODUCT_COUNT = tomatoData.length;

    // --- FONCTIONS DE NAVIGATION ---

    const handleTabPress = (routeName: string) => {
        // Logique de navigation TabBar existante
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
        // Adaptez ProductParams si nécessaire, en fonction de votre DetailProduct
        const productParams: ProductParams = {
            name: product.name,
            imageUrl: product.imageUrl,
            stock: product.stock,
            orderCount: product.orders,
            orders: product.orders, // Doublement des commandes dans le mock pour l'exemple
            interaction: product.interaction,
        };
        // Assurez-vous que 'DetailProduct' est bien défini dans RootStackParamList
        // @ts-ignore
        navigation.navigate('DetailProduct', { product: productParams });
    }

    const navigateToAddProduct = () => {
        // Navigue vers l'écran 'Ajout D'un Article'
        // Assurez-vous que 'AddProductScreen' est bien défini dans RootStackParamList
        // @ts-ignore
        navigation.navigate('AddProductScreen'); 
    }

    // --- RENDU ---
    
    return (
        <SafeAreaView style={styles.mainContainer}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

            {/* Le header: Produits (XX) */}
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
                    // Réduction du padding bottom ici, car nous avons les boutons en bas
                    { paddingBottom: 100 } 
                ]}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.criticalStockTitle}>Stock critique</Text>
                
                {/* Affichage dynamique des produits */}
                {tomatoData.map((product, index) => (
                    <ProductCard
                        key={index}
                        name={product.name}
                        imageUrl={product.imageUrl}
                        stock={product.stock}
                        orders={product.orders} 
                        interaction={product.interaction}
                        onPress={() => navigateToProductDetail(product)}
                    />
                ))}

                {/* Espace pour simuler d'autres sections sous Stock Critique si nécessaire */}
                <View style={{height: 16}} /> 
            </ScrollView>

            {/* Conteneur des boutons 'Importer' et 'Ajouter' */}
            <View style={styles.bottomButtonsContainer}>
                <TouchableOpacity style={styles.importButton}>
                    <Text style={styles.importButtonText}>Importer</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={styles.addButton}
                    onPress={navigateToAddProduct} // Action pour l'ajout
                >
                    {/* On peut ajouter une icône pour l'ajout si désiré */}
                    {/* <Plus size={20} color="#ffffff" style={{marginRight: 8}} /> */}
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
    criticalStockTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
        marginTop: 10, 
        marginBottom: 8, 
    },
    // Nouveaux styles pour les boutons du bas
    bottomButtonsContainer: {
        position: 'absolute',
        bottom: 50, // Ajuster cette valeur en fonction de la hauteur de votre TabBar
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#ffffff', // Fond blanc pour séparer de la ScrollView
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        zIndex: 10,
    },
    importButton: {
        flex: 1,
        marginRight: 12,
        backgroundColor: '#F3F4F6', // Couleur de fond gris clair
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
        backgroundColor: '#FF6B35', // Couleur orange pour l'action principale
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