import { 
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
} from 'react-native'
import React, { useState } from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList, ProductParams } from '../navigation/AppNavigator' 
import { useNavigation } from '@react-navigation/native'
import { ArrowLeft, ChevronLeft, Plus } from 'lucide-react-native'  
import ProductCard from '../components/ProductCard' 
import { SafeAreaView } from 'react-native-safe-area-context'
import TabBar from '../components/TabBar'

type CommandesPageNavigationProp = StackNavigationProp<RootStackParamList, 'CommandesPage'>

interface ProductData {
    name: string;
    imageUrl: string;
    stock: number;
    orders: number;
    interaction: number;
    price: number;
}

const CommandesPage = () => {
    const navigation = useNavigation<CommandesPageNavigationProp>()
    const [currentRoute, setCurrentRoute] = useState('Produits')
    
    const tomatoData: ProductData[] = [
        { name: "Cageot de tomates", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfkG7Xfcf5pB_u2FZwF-POEL5hdk28U0ZJ1A&s", stock: 230, orders: 2, interaction: 8 , price :20}, 
        { name: "Sacs de manioc", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS30G9Eilj31VNejB3zQ5uZIcig4w1EO66Aew&s", stock: 15, orders: 5, interaction: 12, price :20 }, 
        { name: "Paniers d'oignons", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbCD_XHeF4boos-3GHTCKMaVepKddoqYbJQg&s", stock: 8, orders: 1, interaction: 3 , price :20}, 
        { name: "Pois de Bambara", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpjpR0vf4o7V1xhBilG_Z97U5Gz2-T8eYcLg&s", stock: 99, orders: 0, interaction: 25, price :20 },
        { name: "Cageot de carottes", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq3V5i-CGgnkTwkkbWiHMRJh5EEUNvUgxiew&s", stock: 42, orders: 3, interaction: 10, price :20 },
    ];

    const CRITICAL_STOCK_THRESHOLD = 10;
    const PRODUCT_COUNT = tomatoData.length;
    const criticalStock = tomatoData.filter(p => p.stock <= CRITICAL_STOCK_THRESHOLD);
    const regularStock = tomatoData.filter(p => p.stock > CRITICAL_STOCK_THRESHOLD); 

    const handleTabPress = (routeName: string) => {
        switch(routeName) {
            case 'Accueil':
                navigation.navigate('HomePage'); 
                break;
            case 'Statistiques':
                navigation.navigate('StatisticsPage'); 
                break;
            case 'Parametres':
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
            unitPrice: product.price,
            price: product.price?.toString(),
            orders: product.orders,
            interaction: product.interaction,
        };
        navigation.navigate('DetailCommandesProduit', { product: productParams });
    }

    const navigateToAddProduct = () => {
        navigation.navigate('AddProductScreen'); 
    }

    return (
        <SafeAreaView style={styles.mainContainer}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={24} color={"#000000"}/>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    Produits ({PRODUCT_COUNT.toString().padStart(2, '0')})
                </Text>
                <View style={{ width: 34 }} />
            </View>
            
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* === STOCK CRITIQUE + BOUTON + (RESPONSIVE) === */}
                <View style={styles.criticalHeader}>
                    <Text style={styles.criticalStockTitle}>Stock critique</Text>
                    <TouchableOpacity 
                        style={styles.addButton}
                        onPress={navigateToAddProduct}
                    >
                        <Plus size={24} color="#ffffff" />
                    </TouchableOpacity>
                </View>

                {/* Cartes en stock critique */}
                {criticalStock.map((product, index) => (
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

                {/* Séparateur noir */}
                <View style={styles.separator} />

                {/* Cartes en stock normal */}
                {regularStock.map((product, index) =>(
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

                <View style={{ height: 100 }} /> 
            </ScrollView>

            <TabBar currentRoute={currentRoute} onTabPress={handleTabPress} />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
        flex: 1,
        textAlign: 'center',
    },

    
    criticalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 2, 
        marginBottom: 12,
    },
    criticalStockTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
        flex: 1,
    },

    
    addButton: {
        width: 40,
        height: 40,
        backgroundColor: '#FF6B35',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },

    
    separator: {
        height: 2,
        backgroundColor: '#000000',
        borderRadius: 20,
        marginVertical: 16,
        marginHorizontal: 16,
    },
})

export default CommandesPage;