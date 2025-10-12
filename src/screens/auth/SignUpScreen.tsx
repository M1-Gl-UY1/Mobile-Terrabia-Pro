import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
// Assurez-vous que ce chemin est correct
import { RootStackParamList } from '../../navigation/AppNavigator'; 
import { Camera, ChevronLeft, Eye, EyeClosed, FilePlus2, MapIcon, MapPin } from 'lucide-react-native';

// Import des icônes supprimé - utilisation d'emojis à la place

// NOTE : J'ai ajouté un type 'any' temporaire à 'ConfirmationScreen' car il n'est pas dans votre RootStackParamList fournie.
type SignUpScreenNavigationProp = StackNavigationProp<RootStackParamList, 'LoginScreen'> & {
    navigate: (screen: 'LoginScreen' | 'ConfirmationScreen', params?: any) => void;
};


const SignUpScreen = () => {
  const navigation = useNavigation<SignUpScreenNavigationProp>();

  // Ici, je stockes les documents selectionnees
  // const [documents, setDocuments] = useState<DocumentPickerResponse[]>([]); 

  // États pour les champs du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    motDePasse: '',
    confirmerMotDePasse: '',
    caracteristiquesExploitation: '',
    productions: '',
    localisation: '',
  });

  // États pour la visibilité des mots de passe
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// Ici, je gere l'ouverture des selecteurs de documents selectionnees et met a jour l'etat declarer

// const handleDocumentPick = async () => {
//   try {
//       // Ouvre le sélecteur pour permettre la sélection de plusieurs fichiers (multiples: true)
//       const results: DocumentPickerResponse[] = await DocumentPicker.pick({
//           type: [
//               DocumentPicker.types.images,  // Permet les images (PNG, JPG)
//               DocumentPicker.types.pdf,     // Permet les PDF
//               DocumentPicker.types.doc,     // Permet les documents (Word)
//               // DocumentPicker.types.allFiles, // Utiliser ceci pour tous les types
//           ],
//           // Vous pouvez autoriser la sélection de plusieurs documents :
//           allowMultiSelection: true, 
//       });

//       // Met à jour l'état avec les nouveaux documents sélectionnés
//       setDocuments(prevDocs => [...prevDocs, ...results]); 
      
//       // Affichage de confirmation
//       Alert.alert('Succès', `${results.length} document(s) ajouté(s).`);

//   } catch (err) {
//       if (DocumentPicker.isCancel(err)) {
//           // L'utilisateur a annulé la sélection
//           console.log('User cancelled document picker');
//       } else {
//           // Une autre erreur s'est produite
//           console.error('Document Picker Error:', err);
//           Alert.alert('Erreur', 'Impossible de sélectionner le document.');
//       }
//   }
// };

  /**
   * Met à jour les données du formulaire
   */
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  /**
   * Valide les données du formulaire
   */
  const validateForm = (): boolean => {
    // NOTE: Logique de validation conservée telle quelle pour l'efficacité
    if (!formData.nom.trim()) { Alert.alert('Erreur', 'Le nom est requis'); return false; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
        Alert.alert('Erreur', 'Veuillez entrer un email valide'); return false; 
    }
    if (!formData.telephone.trim()) { Alert.alert('Erreur', 'Le numéro de téléphone est requis'); return false; }
    if (!formData.motDePasse.trim() || formData.motDePasse.length < 6) {
        Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères'); return false; 
    }
    if (formData.motDePasse !== formData.confirmerMotDePasse) { Alert.alert('Erreur', 'Les mots de passe ne correspondent pas'); return false; }
    if (!formData.caracteristiquesExploitation.trim()) { Alert.alert('Erreur', 'Les caractéristiques de l\'exploitation sont requises'); return false; }
    if (!formData.productions.trim()) { Alert.alert('Erreur', 'Les productions sont requises'); return false; }
    if (!formData.localisation.trim()) { Alert.alert('Erreur', 'La localisation est requise'); return false; }

    return true;
  };

  /**
   * Gère la soumission du formulaire
   */
  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Données du formulaire:', formData);
      
      Alert.alert(
        'Inscription réussie!',
        'Votre candidature a été soumise avec succès. Nous vous recontacterons dans les 72h.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Naviguer vers la page de confirmation (ou connexion)
              navigation.navigate('ConfirmationScreen' as any);
            },
          },
        ]
      );
    }
  };

  /**
   * Navigue vers l'écran de connexion
   */
  const navigateToLogin = () => {
    navigation.navigate('LoginScreen');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* En-tête avec logo centré et flèche de retour absolue */}
        <View style={styles.header}>
            <TouchableOpacity 
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.backButtonText}><ChevronLeft color = "black" size={24} /></Text>
            </TouchableOpacity>
            
            {/* Logo centré */}
            {/* Assurez-vous que le chemin vers 'logoAuth.png' est correct */}
            <Image 
                source={require('../../assets/images/logoAuth.png')} 
                style={styles.logo} 
            />
        </View>

        {/* Formulaire */}
        <View style={styles.formContainer}>
          
          {/* Nom */}
          <View style={styles.inputGroup}>
           
            <Text style={styles.label}>Nom</Text>
            <TextInput
              style={styles.input}
              placeholder="Namikaze"
              value={formData.nom}
              onChangeText={(value) => handleInputChange('nom', value)}
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Namikaze@kom-b.com"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
          </View>

          {/* Telephone */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Telephone</Text>
            <TextInput
              style={styles.input}
              placeholder="+237 xxx xxx xx"
              value={formData.telephone}
              onChangeText={(value) => handleInputChange('telephone', value)}
              keyboardType="phone-pad"
              placeholderTextColor="#999"
            />
          </View>

          {/* Mot de passe */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mot de passe</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="••••••••"
                value={formData.motDePasse}
                onChangeText={(value) => handleInputChange('motDePasse', value)}
                secureTextEntry={!showPassword}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.eyeIcon}>{showPassword ? <Eye color = "#C2621B" size={24}/> : <EyeClosed size={24} color="#C2621B"/>}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirmer mot de passe */}
          <View style={styles.inputGroup}>
    <Text style={styles.label}>Confirmer le mot de passe</Text>
    <View style={styles.passwordContainer}>
        <TextInput
            style={styles.passwordInput}
            placeholder="••••••••"
            value={formData.confirmerMotDePasse}
            onChangeText={(value) => handleInputChange('confirmerMotDePasse', value)}
            secureTextEntry={!showConfirmPassword}  
            placeholderTextColor="#999"
        />
        <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}  
        >
            {/* 2. Correction logique et de structure : Utilise showConfirmPassword et retire <Text> */}
            {showConfirmPassword 
                ? <Eye size={24} color="#C2621B" /> 
                : <EyeClosed size={24} color="#C2621B" />
            }
        </TouchableOpacity>
    </View>
</View>

          {/* Caractéristiques de l'exploitation */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Caractéristiques de l'exploitation</Text>
            <View style={styles.unitInputContainer}>
              <TextInput
                style={styles.unitInput}
                placeholder="100000"
                value={formData.caracteristiquesExploitation}
                onChangeText={(value) => handleInputChange('caracteristiquesExploitation', value)}
                keyboardType="numeric"
                placeholderTextColor="#999"
              />
              {/* Unité m² */}
              <Text style={styles.unitText}>m²</Text>
            </View>
          </View>

          {/* Productions */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Productions</Text>
            <TextInput
              style={styles.input}
              placeholder="Tomates"
              value={formData.productions}
              onChangeText={(value) => handleInputChange('productions', value)}
              placeholderTextColor="#999"
            />
          </View>

          {/* Localisation */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Localisation</Text>
            <View style={styles.locationContainer}>
              <TextInput
                style={styles.locationInput}
                placeholder="Centre, Yaounde"
                value={formData.localisation}
                onChangeText={(value) => handleInputChange('localisation', value)}
                placeholderTextColor="#999"
              />
              <TouchableOpacity style={styles.locationButton}>
                {/* Icône de localisation */}
                <Text style={styles.locationIcon}><MapPin size={24} color={"#ABABAB"}/></Text> 
              </TouchableOpacity>
            </View>
          </View>

          {/* Documents justificatifs */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Documents justificatif</Text>
            <TouchableOpacity style={styles.documentButton} >
              {/* Icône de document */}
              <FilePlus2 size={32} color={"#BDBDBD"}/>
              {/* Texte "Ajouter des documents" est retiré pour coller au Figma */}
            </TouchableOpacity>
            {/* Optionnel: Afficher le nombre de fichiers ajoutés
              {documents.length > 0 && (
                  <Text style={{ marginTop: 5, color: 'green' }}>
                      {documents.length} fichier(s) sélectionné(s).
                  </Text>
              )} */}

          </View>

          {/* Mentions légales */}
          <Text style={styles.legalText}>
            En continuant, vous acceptez les{' '}
            <Text style={styles.linkText}>Conditions d'utilisation</Text>
            {' '}et la{' '}
            <Text style={styles.linkText}>Politique de confidentialité</Text>
          </Text>

          {/* Bouton d'inscription */}
          <TouchableOpacity style={styles.signUpButton} onPress={handleSubmit}>
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Séparateur */}
          <Text style={styles.separator}>Ou</Text>

          {/* Boutons de connexion sociale */}
          <View style={styles.socialButtons}>
            {/* Google */}
            <TouchableOpacity style={styles.socialButton}>
                {/* Remplacer 'G' par une icône Image pour un meilleur rendu */}
                <Text style={styles.socialButtonTextG}><Image source={require('../../assets/images/iconGoogle.png')}/></Text> 
            </TouchableOpacity>
            {/* Facebook */}
            <TouchableOpacity style={styles.socialButton}>
                 {/* Remplacer 'f' par une icône Image pour un meilleur rendu */}
                <Text style={styles.socialButtonTextF}><Image source={require('../../assets/images/iconFacebook.jpg')} /></Text> 
            </TouchableOpacity>
          </View>

          {/* Lien vers la connexion */}
          <View style={styles.loginLink}>
            <Text style={styles.loginText}>
              Déjà un compte ?{' '}
              <Text style={styles.loginLinkText} onPress={navigateToLogin}>
                Se connecter
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  
  // 1. STYLES DE L'EN-TÊTE CORRIGÉS
  header: {
    alignItems: 'center', // Centrer le contenu (le logo)
    justifyContent: 'center',
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    position: 'relative', 
    height: 100, // Hauteur fixe pour le header
    marginTop : 25
  },
  backButton: {
    position: 'absolute', // Positionner la flèche indépendamment
    top: 55, // Ajustement pour le SafeAreaView
    left: 20,
    padding: 10, 
    zIndex: 10,
  },
  backButtonText: {
    fontSize: 24,
    color: '#000000', // Noir
  },
  logo: {
    width: 180, // Taille ajustée pour le logo seul
    height: 60,
    resizeMode: 'contain',
    // Retirer les autres styles non pertinents
  },

  // 2. STYLES DU FORMULAIRE CORRIGÉS (SUPPRESSION DES BORDURES)
  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  // Style de base pour les TextInput
  input: {
    borderWidth: 0, // ⬅️ IMPORTANT : Supprimer la bordure
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#F7F7F7', // ⬅️ Fond gris clair du Figma
    color: '#333',
  },
  
  // Style du conteneur de mot de passe
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0, // ⬅️ Supprimer la bordure
    borderRadius: 8,
    backgroundColor: '#F7F7F7', // ⬅️ Fond gris clair
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  eyeButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  eyeIcon: {
    fontSize: 18,
    color: '#ff6b35', // Couleur d'accentuation (orange)
  },

  // Conteneur de l'unité (pour "Caractéristiques de l'exploitation")
  unitInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0,
    borderRadius: 8,
    backgroundColor: '#F7F7F7', 
    paddingRight: 16,
  },
  unitInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'transparent',
  },
  unitText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },

  // Style de la localisation
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0, // ⬅️ Supprimer la bordure
    borderRadius: 8,
    backgroundColor: '#F7F7F7', // ⬅️ Fond gris clair
    paddingRight: 16,
  },
  locationInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'transparent',
  },
  locationButton: {
    // La zone de clic est le padding du conteneur
  },
  locationIcon: {
    fontSize: 20,
    color: '#ff6b35',
  },

  // Style du bouton de document
  documentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Centrer l'icône dans le bloc
    borderWidth: 0, // ⬅️ Supprimer la bordure
    borderRadius: 8,
    paddingVertical: 20, // Plus de padding pour coller au Figma
    backgroundColor: '#F7F7F7', // ⬅️ Fond gris clair
  },
  documentIcon: {
    fontSize: 30, // Grosse icône comme dans le Figma
    color: '#666',
  },

  // Styles du bas de page
  legalText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  linkText: {
    color: '#ff6b35', // Couleur orange d'accentuation
    fontWeight: '600',
  },
  signUpButton: {
    backgroundColor: '#ff6b35',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  signUpButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  separator: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginBottom: 20,
  },
  
  // 3. STYLES DES BOUTONS SOCIAUX CORRIGÉS
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  socialButton: {
    width: 48, // Taille fixe
    height: 48,
    
    borderColor: '#e1e5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  socialButtonTextG: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DB4437', // Couleur Google
  },
  socialButtonTextF: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4267B2', // Couleur Facebook
  },

  loginLink: {
    alignItems: 'center',
    marginTop: 10, 
    marginBottom : 30
  },
  loginText: {
    fontSize: 16,
    color: '#666',
  },
  loginLinkText: {
    color: '#ff6b35',
    fontWeight: '600',
  },
  // Supprimer les styles inutilisés de l'en-tête original
  // komBText, logoText, logoSubtext, etc.
});

export default SignUpScreen;