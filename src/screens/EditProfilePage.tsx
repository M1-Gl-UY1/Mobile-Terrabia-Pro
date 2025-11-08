import React, { useState } from 'react';
import { 
    StyleSheet, 
    View, 
    TextInput, 
    Text, 
    TouchableOpacity, 
    ScrollView, 
    Image,
    Alert
} from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Edit3, Camera } from 'lucide-react-native';

// Définitions des types
type EditProfilePageNavigationProp = StackNavigationProp<RootStackParamList, 'EditProfilePage'>;

const MOCK_USER_DATA = {
    firstName: "Angga",
    lastName: "Risky",
    email: "anggarisky@bwa.com",
    phone: "699001122",
    avatarUrl: "https://via.placeholder.com/100/7F3DFF/FFFFFF?text=AR"
};

const EditProfilePage = () => {
    const navigation = useNavigation<EditProfilePageNavigationProp>();

    const [firstName, setFirstName] = useState(MOCK_USER_DATA.firstName);
    const [lastName, setLastName] = useState(MOCK_USER_DATA.lastName);
    const [email, setEmail] = useState(MOCK_USER_DATA.email);
    const [phone, setPhone] = useState(MOCK_USER_DATA.phone);
    const [avatarUri, setAvatarUri] = useState(MOCK_USER_DATA.avatarUrl);

    const handleUpdateProfile = () => {
        
        console.log({ firstName, lastName, email, phone, avatarUri });
        
        Alert.alert(
            "Mise à jour réussie", 
            "Votre profil a été mis à jour.",
            [{ text: "OK", onPress: () => navigation.goBack() }]
        );
    };

    
    const goBack = () => {
        navigation.goBack();
    };
    
    // Fonction simulée pour changer la photo de profil
    const handleAvatarChange = () => {
        
        Alert.alert("Changer la photo", "Ouvrir la galerie ou l'appareil photo pour changer la photo.");
        // Exemple de mise à jour simulée :
        // setAvatarUri('nouvelle_uri_image');
    };


    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={goBack} style={styles.backButton}>
                    <ArrowLeft size={24} color="#1F2937" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Modifier le Profil</Text>
                <View style={{ width: 40 }} /> {/* Placeholder pour l'alignement */}
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                {/* Section Avatar */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarContainer}>
                        <Image 
                            source={{ uri: avatarUri }} 
                            style={styles.avatar} 
                        />
                        <TouchableOpacity style={styles.cameraIcon} onPress={handleAvatarChange}>
                            <Edit3 size={18} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Champ Nom */}
                <Text style={styles.inputLabel}>Nom</Text>
                <TextInput 
                    style={styles.input}
                    placeholder='Nom'
                    value={firstName}
                    onChangeText={setFirstName}
                    keyboardType='default'
                />

                {/* Champ Prénom */}
                <Text style={styles.inputLabel}>Prénom</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Prénom'
                    value={lastName}
                    onChangeText={setLastName}
                    keyboardType='default'
                />

                {/* Champ Email */}
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Email'
                    value={email}
                    onChangeText={setEmail}
                    keyboardType='email-address'
                    autoCapitalize='none'
                />

                {/* Champ Numéro de Téléphone */}
                <Text style={styles.inputLabel}>Numéro de Téléphone</Text>
                <TextInput 
                    style={styles.input}
                    placeholder='Numéro'
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType='phone-pad'
                />

                {/* Bouton de mise à jour */}
                <TouchableOpacity 
                    style={styles.updateButton}
                    onPress={handleUpdateProfile}
                    activeOpacity={0.8}
                >
                    <Text style={styles.updateButtonText}>Mettre à jour le profil</Text>
                </TouchableOpacity>
                
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    scrollContent: {
        padding: 20,
    },
    
    // Avatar Section
    avatarSection: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    avatarContainer: {
        position: 'relative',
        width: 100,
        height: 100,
    },
    avatar: {
        width: '100%',
        height: '100%',
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#F48C06',
    },
    cameraIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#F48C06', // Couleur d'accentuation
        borderRadius: 15,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    
    // Input Styling
    inputLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151',
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#1F2937',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 15,
    },
    
    // Button Styling
    updateButton: {
        backgroundColor: '#F48C06', // Couleur d'accentuation principale
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 30,
        shadowColor: '#F48C06',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    updateButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});


export default EditProfilePage;