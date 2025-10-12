import React from 'react'
import { View, Text, StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  Image,
  Dimensions,
} from 'react-native'
import { StackNavigationProp } from '@react-navigation/stack'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../navigation/AppNavigator'

const { width, height } = Dimensions.get('window');

type OnboardingScreen1NavigationProp = StackNavigationProp<RootStackParamList, 'OnboardingScreen2'>
const OnboardingScreen2 = () => {
  const navigation = useNavigation<OnboardingScreen1NavigationProp>()
  const handleNextPress = () => {
    navigation.navigate('OnboardingScreen3');
  };

  // Fonction pour passer l'onboarding et aller à l'écran principal
  const handleSkipPress = () => {
    navigation.navigate('OnboardingScreen4');
  };

  const handlePreviousPress = () => {
    navigation.navigate('OnboardingScreen1');
  };


  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/screens2.jpg')}
        style={styles.imageBackground}
        
      >
        <SafeAreaView style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={handlePreviousPress}>
            <Text style={styles.headerButtonText}>← précédent</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} onPress={handleSkipPress}>
            <Text style={styles.headerButtonText}>passer →</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </ImageBackground>

      <View style={styles.contentContainer}>
        <SafeAreaView style={styles.contentWrapper}>
         
          
          <Text style={styles.titleText}> Votre Boutique, Dans</Text>
          <Text style={styles.titleText}>Votre Poche.</Text>

          <Text style={styles.descriptionText}>
            Chaque Achat Sur Kom-B Aide À Réduire Les Pertes Après Récolte Et Garantit Une Juste Rémunération Pour Les Producteurs. Ensemble, Luttons Contre Le Gaspillage Alimentaire !
          </Text>

          <View style={styles.paginationContainer}>
            <View style={styles.paginationDot} />
            <View style={[styles.paginationDot, styles.activeDot]} />
            <View style={styles.paginationDot} />
            <View style={styles.paginationDot} />
          </View>

          <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        </SafeAreaView>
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
    height: height * 0.5487,
    flex : 0.71,
    padding: 20,
    paddingTop: 30,
    
    
    
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerButton: {
    padding: 10,
  },
  headerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 0.7,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -70,
    paddingTop: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    
  },
  contentWrapper: {
    flex: 0.7,
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    tintColor: '#F48C06',
    marginBottom: 10,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    lineHeight: 35,
  
    
  },
  descriptionText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 40,
    marginTop : 50
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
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
    marginBottom : 16,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
})

export default OnboardingScreen2