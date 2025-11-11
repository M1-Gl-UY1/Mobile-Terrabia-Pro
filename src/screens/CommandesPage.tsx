import { 
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Image, 
} from 'react-native'
import React, { useState } from 'react'
import { StackNavigationProp } from '@react-navigation/stack'

import { RootStackParamList, ProductParams } from '../navigation/AppNavigator' 
import { useNavigation } from '@react-navigation/native'
import { ChevronLeft, Plus } from 'lucide-react-native'  
import ProductCard from '../components/ProductCard' 
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import TabBar from '../components/TabBar'



type CommandesPageNavigationProp = StackNavigationProp<RootStackParamList, 'CommandesPage'>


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
    
   
    const tomatoData: ProductData[] = [
        { name: "Cageot de tomates", imageUrl: "data:image/jpeg;base64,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", stock: 230, orders: 2, interaction: 8 }, 
        { name: "Sacs de manioc", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS30G9Eilj31VNejB3zQ5uZIcig4w1EO66Aew&s", stock: 15, orders: 5, interaction: 12 }, 
        { name: "Paniers d'oignons", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbCD_XHeF4boos-3GHTCKMaVepKddoqYbJQg&s", stock: 8, orders: 1, interaction: 3 }, 
        { name: "Pois de Bambara", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpjpR0vf4o7V1xhBilG_Z97U5Gz2-T8eYcLg&s", stock: 99, orders: 0, interaction: 25 },
        { name: "Cageot de carottes", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq3V5i-CGgnkTwkkbWiHMRJh5EEUNvUgxiew&s", stock: 42, orders: 3, interaction: 10 },
    ];

    const CRITICAL_STOCK_THRESHOLD = 10;
    const PRODUCT_COUNT = tomatoData.length;
    const criticalStock = tomatoData.filter(p => p.stock <= CRITICAL_STOCK_THRESHOLD);
    const regularStock = tomatoData.filter(p => p.stock > CRITICAL_STOCK_THRESHOLD); 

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
       
        // @ts-ignore
        navigation.navigate('DetailProduct', { product: productParams });
    }

    const navigateToAddProduct = () => {
        // @ts-ignore
        navigation.navigate('AddProductScreen'); 
    }

    
    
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
                  
                    { paddingBottom: 100 } 
                ]}
                showsVerticalScrollIndicator={false}
            >
                <View style = {styles.headerButton}>
                    
                     <Text style={styles.criticalStockTitle}>Stock critique</Text>
                    <TouchableOpacity 
                        style={styles.addButton}
                        onPress={navigateToAddProduct}
                    >
                        
                        <Plus size={20} color="#ffffff" style={{marginRight: 8}} />
                        
                    </TouchableOpacity>
                    
                </View>
               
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

                <View style = {styles.craieBlanc}>

                </View>

                {regularStock.map((product, index) =>(
                    <ProductCard
                        key={index}
                        name = {product.name}
                        imageUrl={product.imageUrl}
                        stock={product.stock}
                        orders={product.orders} 
                        interaction={product.interaction}
                        onPress={() => navigateToProductDetail(product)}
                    />
                ))

                }



              
               <View style={{height: 16}} /> 
            </ScrollView>

           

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
    headerButton : {
        
        flexDirection : "row",
        justifyContent : "space-between",

    },
    addButton: {
        flex: 0.13,
        backgroundColor: '#FF6B35', // Couleur orange pour l'action principale
        paddingVertical: 4,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        width : 50,
        alignContent : "center",
        

    },
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    craieBlanc:{
        height : 2,
        backgroundColor : 'black',
        borderRadius :20,
        marginVertical : 10
    }
   
})

export default CommandesPage;