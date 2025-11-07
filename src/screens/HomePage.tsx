import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Pressable,
    ActivityIndicator,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, ProductParams } from '../navigation/AppNavigator'; 
import TabBar from '../components/TabBar'; 
import { Search, Bell } from 'lucide-react-native'; // Assurez-vous d'avoir 'lucide-react-native'

// --- 1. TYPAGE ET DONNÉES STATIQUES (MOCK) ---

// Typage des produits compatible avec ProductParams
interface MockProduct extends ProductParams {
    id: number;
}

// Données statiques pour simuler les offres du jour
const MOCK_DAILY_OFFERS: MockProduct[] = [
    { id: 101, name: "Mangues Locales", imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=600&h=400", price: "2 500 F/kg", oldPrice: "3 000 F/kg", orderCount: 50 },
    { id: 102, name: "Avocats Bio", imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=600&h=400", price: "1 800 F/pièce", oldPrice: "2 000 F/pièce", orderCount: 30 },
    { id: 103, name: "Ananas Doux", imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=600&h=400", price: "1 000 F/pièce", oldPrice: undefined, orderCount: 75 },
];

// Données statiques pour simuler les produits recommandés
const MOCK_RECOMMENDED_PRODUCTS: MockProduct[] = [
    { id: 201, name: "Choux Frisés", imageUrl: "https://images.unsplash.com/photo-1571575459312-70b925b4105f?auto=format&fit=crop&w=600&h=400", price: "800 F/unité", oldPrice: undefined, orderCount: 120 },
    { id: 202, name: "Patates Douces", imageUrl: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=600&h=400", price: "1 200 F/kg", oldPrice: undefined, orderCount: 90 },
    { id: 203, name: "Citrons Verts", imageUrl: "https://via.placeholder.com/180x120/CDDC39/FFFFFF?text=Citrons", price: "500 F/sachet", oldPrice: undefined, orderCount: 150 },
    { id: 204, name: "Poivrons Rouges", imageUrl: "https://via.placeholder.com/180x120/F44336/FFFFFF?text=Poivrons", price: "1 500 F/kg", oldPrice: "1 700 F/kg", orderCount: 80 },
];


// Le type de navigation doit pointer vers la page actuelle si elle fait partie de la pile.
// J'utilise 'HomePage' car c'était votre type initial.
type HomeNavigationProp = StackNavigationProp<RootStackParamList, 'HomePage'>;

const HomeScreen = () => {
    const navigation = useNavigation<HomeNavigationProp>();
    const insets = useSafeAreaInsets();
    
    // Simuler le temps de chargement des données
    const [loading, setLoading] = useState(true); 
    const [currentRoute, setCurrentRoute] = useState('Accueil');
    // Simulation des notifications
    const hasUnreadNotifications = true; 

    // Simulation du chargement des données (remplace useEffect complexe)
    useEffect(() => {
        // Simuler une requête réseau de 1.5 seconde
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    // Logique de navigation TabBar (Récupérée de votre code initial)
    const handleTabPress = (routeName: string) => {
        switch(routeName) {
            case 'Produits':
                navigation.navigate('CommandesPage');
                break;
            case 'Statistiques':
                navigation.navigate('StatisticsPage');
                break;
            case 'Parametres':
                navigation.navigate('SettingsPage');
                break;
            default:
                setCurrentRoute('Accueil');
        }
    };

    const navigateToSearch = () => {
        // Assurez-vous que 'Search' est défini dans RootStackParamList
        // @ts-ignore
        navigation.navigate('Search');
    }

    const navigateToNotifications = () => {
        // Assurez-vous que 'Notifications' est défini dans RootStackParamList
        // @ts-ignore
        navigation.navigate('Notifications');
    }

    const navigateToDetail = (product: MockProduct) => {
        // Conversion vers ProductParams pour la navigation
        const productParams: ProductParams = {
            id: product.id,
            name: product.name,
            imageUrl: product.imageUrl,
            price: product.price,
            oldPrice: product.oldPrice,
            orderCount: product.orderCount,
        };
        navigation.navigate('DetailProduct', { product: productParams });
    }
    
    // L'image Hero doit être remplacée par un placeholder puisque nous n'avons pas accès au système de fichiers.
    const MOCK_HERO_IMAGE_URL = "https://via.placeholder.com/150x150/FF8C00/FFFFFF?text=Fruits";


    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                    styles.scrollContent,
                    // Ajustement pour la TabBar
                    { paddingBottom: (insets.bottom || 0) + 80 } 
                ]}
            >
                {/* Header avec Barre de recherche et Notification */}
                <View style={styles.header}>
                    <Pressable
                        style={styles.searchContainer}
                        onPress={navigateToSearch}
                    >
                        <Search size={20} color="#9CA3AF" />
                        <Text style={styles.searchPlaceholder}>
                            Que recherchez-vous aujourd'hui ?
                        </Text>
                    </Pressable>
                    <TouchableOpacity
                        style={styles.notificationButton}
                        onPress={navigateToNotifications}
                    >
                        <View style={{ position: 'relative' }}>
                            <Bell size={24} color="#9CA3AF" />
                            {hasUnreadNotifications && <View style={styles.badge} />}
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <View style={styles.heroTextContainer}>
                        <Text style={styles.heroTitle}>De la plantation à{'\n'}votre table, en toute{'\n'}simplicité</Text>
                        <Text style={styles.heroSubtitle}>Commandez maintenant {'>>'}</Text>
                        <View style={styles.paginationContainer}>
                            <View style={[styles.paginationDot, styles.activeDot]} />
                            <View style={styles.paginationDot} />
                            <View style={styles.paginationDot} />
                        </View>
                    </View>
                    {/* Image Mock pour le Hero */}
                    <Image 
                        source={{ uri: MOCK_HERO_IMAGE_URL }} 
                        style={{ width: 150, height: 150, position: 'absolute', right: 10, bottom: 0 }} 
                    />
                </View>

                {/* Contenu dynamique simulé */}
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#F48C06" />
                        <Text style={{ marginTop: 10, color: '#F48C06' }}>Chargement des produits...</Text>
                    </View>
                ) : (
                    <>
                        {/* Section "Offre du jour" */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Offre du jour</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                                {MOCK_DAILY_OFFERS.map((product) => (
                                    <TouchableOpacity
                                        key={product.id}
                                        style={styles.productCard}
                                        onPress={() => navigateToDetail(product)}
                                    >
                                        <Image source={{ uri: product.imageUrl }} style={styles.productImage} />
                                        <View style={styles.productInfo}>
                                            <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                                            <Text style={styles.productPrice}>{product.price}</Text>
                                            {product.oldPrice && (
                                                <Text style={styles.oldPrice}>{product.oldPrice}</Text>
                                            )}
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* Section "Recommandé pour vous" */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Recommandé pour vous</Text>
                            <View style={styles.recommendedGrid}>
                                {MOCK_RECOMMENDED_PRODUCTS.map((product) => (
                                    <TouchableOpacity
                                        key={product.id}
                                        style={styles.recommendedCard}
                                        onPress={() => navigateToDetail(product)}
                                    >
                                        <Image source={{ uri: product.imageUrl }} style={styles.recommendedImage} />
                                        <View style={styles.recommendedInfo}>
                                            <Text style={styles.recommendedName} numberOfLines={1}>{product.name}</Text>
                                            <Text style={styles.recommendedPrice}>{product.price}</Text>
                                            {product.oldPrice && (
                                                <Text style={styles.oldPrice}>{product.oldPrice}</Text>
                                            )}
                                            <Text style={styles.ordersText}>
                                                {product.orderCount} Commandes
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </>
                )}
            </ScrollView>
            
            {/* TabBar Fixe en bas (Récupérée de votre code initial) */}
            <TabBar currentRoute={currentRoute} onTabPress={handleTabPress} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F3F4',
        borderRadius: 25,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flex: 1,
        marginRight: 12,
    },
    searchPlaceholder: {
        fontSize: 14,
        color: '#9CA3AF',
        marginLeft: 10,
    },
    notificationButton: {
        padding: 8,
    },
    badge: {
        position: 'absolute',
        right: 0,
        top: 0,
        backgroundColor: '#FF6B35',
        borderRadius: 6,
        width: 10,
        height: 10,
        borderWidth: 1,
        borderColor: '#FFFFFF',
    },
    loadingContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
        minHeight: 300, 
    },

    // Hero Section
    heroSection: {
        height: 220,
        position: 'relative',
        flexDirection: 'row',
        overflow: 'hidden',
        backgroundColor: '#FFCB69',
        marginBottom: 16,
    },
    heroTextContainer: {
        flex: 1,
        paddingTop: 32,
        paddingStart: 24,
    },
    heroTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        lineHeight: 26,
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 12,
        color: '#fff',
        fontWeight: '500',
    },
    paginationContainer: {
        flexDirection: 'row',
        gap: 8,
        alignSelf: 'flex-start',
        marginTop: 24,
    },
    paginationDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FFFFFF',
        opacity: 0.5,
    },
    activeDot: {
        backgroundColor: '#2D3748',
        opacity: 1,
    },

    // Sections
    section: {
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2D3748',
        marginBottom: 16,
        paddingHorizontal: 16,
    },

    // Offre du jour - Horizontal scroll
    horizontalScroll: {
        marginHorizontal: 0, 
        paddingHorizontal: 16,
    },
    productCard: {
        width: 150,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginRight: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: 'hidden',
        marginBottom: 4,
    },
    productImage: {
        width: '100%',
        height: 100,
        resizeMode: 'cover',
    },
    productInfo: {
        padding: 12,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2D3748',
        marginBottom: 4,
    },
    productPrice: {
        fontSize: 16,
        fontWeight: '700',
        color: '#F48C06',
    },
    oldPrice: {
        fontSize: 12,
        color: '#9CA3AF',
        textDecorationLine: 'line-through',
        fontWeight: '400',
    },

    // Recommandé pour vous - Grid
    recommendedGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        gap: 12,
    },
    recommendedCard: {
        width: '48%', // Pour avoir deux cartes par ligne avec un espacement
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        overflow: 'hidden',
        marginBottom: 12, // Ajout de marge pour les lignes
    },
    recommendedImage: {
        width: '100%',
        height: 120,
        resizeMode: 'cover',
    },
    recommendedInfo: {
        padding: 12,
    },
    recommendedName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2D3748',
        marginBottom: 4,
    },
    recommendedPrice: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2D3748',
        marginBottom: 2,
    },
    ordersText: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
});

export default HomeScreen;