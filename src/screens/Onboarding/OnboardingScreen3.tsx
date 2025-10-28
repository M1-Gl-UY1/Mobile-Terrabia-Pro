import React from 'react'
import { 
    ImageBackground,
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StackNavigationProp } from '@react-navigation/stack'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../navigation/AppNavigator' // Assurez-vous que ce chemin est correct

const { width, height } = Dimensions.get('window');
type OnboardingScreen3NavigationProp = StackNavigationProp<RootStackParamList, 'OnboardingScreen3'>

const OnboardingScreen3 = () => {
    const navigation = useNavigation<OnboardingScreen3NavigationProp>()

    const handleNextPress = () => {
        navigation.navigate('OnboardingScreen4');
    };

    const handlePreviousPress = () => {
        navigation.navigate('OnboardingScreen2');
    };

    const handleSkipPress = () => {
        navigation.navigate('OnboardingScreen4');
    };

    return (
        <View style = {styles.container} >
            <ImageBackground 
                source={require('../../assets/images/screens3.jpg')}
                style = {[styles.imageBackground, { paddingTop: 0 }]} 
            >
                <SafeAreaView style = {[styles.header, { marginTop: 0 }]}>
                    <TouchableOpacity style={styles.headerButton} onPress={handlePreviousPress}>
                        <Text style={styles.headerButtonText}>← précédent</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerButton} onPress={handleSkipPress}>
                        <Text style={styles.skipButtonText}>passer →</Text>
                    </TouchableOpacity>
                </SafeAreaView>
            </ImageBackground>

            <View style={styles.contentContainer}>
                {/* Utilisation de View au lieu de SafeAreaView ici */}
                <View style={styles.contentWrapper}> 
                    <View style={styles.titleContainer}>
                        <Text style={styles.welcomeText}>Nous Nous Occupons Du Trajet.</Text>
                    </View>
                    
                    <Text style={styles.descriptionText}>
                        Recevez une notification pour chaque nouvelle commande. Notre réseau de transporteurs partenaires vient récupérer les produits et s'occupe de la livraison. Concentrez-vous sur ce que vous faites de mieux : cultiver. 
                    </Text>

                    <View style={styles.spacer}></View> {/* Ajout d'un espace pour pousser la pagination/bouton vers le bas */}

                    <View style={styles.paginationContainer}>
                        <View style={styles.paginationDot} />
                        <View style={styles.paginationDot} />
                        <View style={[styles.paginationDot, styles.activeDot]} />
                        <View style={styles.paginationDot} />
                    </View>

                    <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
                        <Text style={styles.nextButtonText}>Next</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View> 
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    imageBackground: {
        width: width,
        height: height * 0.58,
        resizeMode: 'center',
        position : "relative",
        opacity: 1,
        paddingHorizontal: 20,
        paddingTop: 30, // Conserver le padding pour l'espace des boutons
    },
    headerButton: {
        padding: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    headerButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    header : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    skipButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    contentContainer: {
        flex: 0.7,
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: -80,
        paddingTop: 10,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    contentWrapper: {
        flex: 1,
        alignItems: 'center',
        width: '100%',
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 20,  
    },
    welcomeText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        letterSpacing: 1,
        textAlign : "center",
        marginTop : 10
    },
    descriptionText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#555',
        lineHeight: 24, 
        marginTop: 9,
        marginBottom: 20,
    },
    spacer: { 
        flex: 1, 
        width: '100%',
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20,
        marginTop: 25,
    },
    paginationDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#ccc',
        marginHorizontal: 5,
    },
    activeDot: {
        backgroundColor: '#F48C06',
        width: 25,
    },
    nextButton: {
        backgroundColor: '#F48C06',
        paddingVertical: 15,
        paddingHorizontal: 100,
        borderRadius: 30,
        marginBottom: 10, // Ajout d'une marge en bas
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default OnboardingScreen3;