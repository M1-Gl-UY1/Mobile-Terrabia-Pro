import React from 'react'


import { 
    ImageBackground,
View,
StyleSheet,
Text,
TouchableOpacity,
SafeAreaView,
Image,
Dimensions,
 } from 'react-native'
import { StackNavigationProp } from '@react-navigation/stack'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../navigation/AppNavigator'

 // Definition du type de propriete de navigation pour cette ecran, vu que J'ai utiliser le nom de la classe, ainsi soit il

const { width, height } = Dimensions.get('window');
type OnboardingScreen4NavigationProp = StackNavigationProp<RootStackParamList, 'OnboardingScreen4'>

const OnboardingScreen4 = () => {
    const navigation = useNavigation<OnboardingScreen4NavigationProp>()

     // Fonction pour naviguer vers la page 2 de l'onboarding
  const handleNextPress = () => {
    navigation.navigate('SignUpScreen');
  };

  const handlePreviousPress = () => {
    navigation.navigate('OnboardingScreen3');
  };

  // Fonction pour passer l'onboarding et aller à l'écran principal
  const handleSkipPress = () => {
    navigation.navigate('OnboardingScreen4');
  };

  return (
    <View style = {styles.container} >
            <ImageBackground 
            source={require('../../assets/images/screens4.png')}
            style = {styles.imageBackground}
            >
              <TouchableOpacity style={styles.headerButton} onPress={handlePreviousPress}>
                <Text style={styles.headerButtonText}>← précédent</Text>
              </TouchableOpacity>
              {/* <SafeAreaView style = {styles.header}>
              <TouchableOpacity style={styles.headerButton} onPress={handlePreviousPress}>
                <Text style={styles.headerButtonText}>← précédent</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton} onPress={handleSkipPress}>
          <Text style={styles.skipButtonText}>passer →</Text>
        </TouchableOpacity>
        </SafeAreaView> */}
      </ImageBackground>

      <View style={styles.contentContainer}>
        <SafeAreaView style={styles.contentWrapper}>
          <View style={styles.titleContainer}>
            <Text style={styles.welcomeText}>Prêt à Faire Grandir {"\n"}Votre Activité ?</Text>
            {/* <View style={styles.logoContainer}>
              <Text style={styles.komBText}>KOM-B!</Text>
              <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            </View> */}
          </View>
          
          <Text style={styles.descriptionText}>
          Recevez une notification pour chaque nouvelle commande. Notre réseau de transporteurs partenaires vient récupérer les produits et s'occupe de la livraison. Concentrez-vous sur ce que vous faites de mieux : cultiver.
          </Text>

          <View style={styles.paginationContainer}>
              <View style={styles.paginationDot} />
              <View style={styles.paginationDot} />
              <View style={[styles.paginationDot, styles.activeDot]} />
              <View style={styles.paginationDot} />
            </View>

          <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

    </View> )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageBackground: {
    width: width,
    height: height * 0.58,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    padding: 20,
    resizeMode: 'center',
    position : "relative",
    opacity: 3,
    
  },
  headerButton: {
    padding: 10,
    backgroundColor : "#0000004D",
    position : "absolute",
    left : 20,
    top : 40,
    borderRadius : 20,
    

  },
  headerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    alignItems : "flex-start"
  },
  header : {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap : 105
   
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
    marginTop: -50,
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
  titleContainer: {
    alignItems: 'center',
    
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 1,
    textAlign : "center",
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
    
  },
  komBText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#F48C06',
  },
  logo: {
    width: 70,
    height: 70,
    marginLeft: 1,
    resizeMode: 'contain',
  },
  descriptionText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginVertical: 20,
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
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },


});

export default OnboardingScreen4;