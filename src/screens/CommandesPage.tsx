import { View,
    Text,
    StyleSheet,
    TouchableOpacity
 } from 'react-native'
import React from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../navigation/AppNavigator'
import { useNavigation } from '@react-navigation/native'
import { ChevronLeft } from 'lucide-react-native'
import ProductCard from '../components/ProductCard'
import { SafeAreaView } from 'react-native-safe-area-context'



type CommandesPageNavigationProp = StackNavigationProp<RootStackParamList, 'CommandesPage'>

const CommandesPage = () => {

    const navigation = useNavigation<CommandesPageNavigationProp>()

    const tomatoData = {
    name: "Cageot de tomates",
    imageUrl: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fbotanix.com%2Fproducts%2Fsolanum-lycopersicum-roma-tomate-italienne&psig=AOvVaw0MIsLGTAbl96dfJP1__99B&ust=1762352416375000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLjB_4vL2JADFQAAAAAdAAAAABAE", 
    stock: 230,
    orders: 2,
    interaction: 8,
  };

  return (
    
    <View style = {styles.mainContainer}>
      <SafeAreaView>
        <Text>La partie des commandes</Text>

        {/* Le header */}
        <View style = {styles.header}>
            <TouchableOpacity>
                    <ChevronLeft size={16} color={"black"}/>
            </TouchableOpacity>
            <Text>Produits </Text>
        </View>
            <ProductCard
               name={tomatoData.name}
        imageUrl={tomatoData.imageUrl}
        stock={tomatoData.stock}
        orders={tomatoData.orders} // correspond à 'commandes'
        interaction={tomatoData.interaction} // correspond à 'interaction'
            />
        <View>

        </View>
        </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
    mainContainer :{
        flex:1,
        backgroundColor : "#ffffff"
    },
    header:{

    }
})

export default CommandesPage;