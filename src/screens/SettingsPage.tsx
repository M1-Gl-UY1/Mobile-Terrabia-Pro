import React, { useEffect, useState } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    ScrollView, 
    ActivityIndicator, 
    Image, 
    TouchableOpacity, 
    Switch 
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import TabBar from '../components/TabBar';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

// Icônes nécessaires
import { 
    User, 
    Globe, 
    Wallet, 
    Bell, 
    Moon, 
    HelpCircle, 
    ChevronRight,
    Edit3
} from 'lucide-react-native';

// Définitions des types (maintenues puisque votre code initial les utilisait)
type SettingsPageNavigationProp = StackNavigationProp<RootStackParamList, 'SettingsPage'>;

// --- DÉFINITION DES COMPOSANTS POUR LA CLARTÉ ---

interface SettingsRowProps {
    icon: React.ReactNode;
    label: string;
    onPress?: () => void;
    hasSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
}

/**
 * Composant réutilisable pour une ligne de paramètre
 */
const SettingsRow: React.FC<SettingsRowProps> = ({ 
    icon, 
    label, 
    onPress, 
    hasSwitch = false, 
    switchValue = false,
    onSwitchChange 
}) => {
    const isInteractive = onPress || hasSwitch;
    
    return (
        <TouchableOpacity 
            style={settingsRowStyles.row} 
            onPress={onPress} 
            disabled={!isInteractive}
            activeOpacity={0.7}
        >
            <View style={settingsRowStyles.iconContainer}>
                {icon}
            </View>
            <Text style={settingsRowStyles.label}>{label}</Text>
            
            {hasSwitch ? (
                <Switch
                    trackColor={{ false: "#767577", true: "#F48C06" }}
                    thumbColor={switchValue ? "#FFFFFF" : "#F4F3F4"}
                    onValueChange={onSwitchChange}
                    value={switchValue}
                    style={settingsRowStyles.switch}
                />
            ) : (
                <ChevronRight size={20} color="#9CA3AF" />
            )}
        </TouchableOpacity>
    );
}

const settingsRowStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    iconContainer: {
        backgroundColor: '#EEF0FF',
        borderRadius: 12,
        padding: 8,
        marginRight: 16,
    },
    label: {
        flex: 1,
        fontSize: 16,
        color: '#1F2937',
        fontWeight: '500',
    },
    switch: {
        // Style pour s'assurer que le Switch est bien positionné à droite
        transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }], 
        marginRight: -10,
    }
});


// --- COMPOSANT PRINCIPAL ---

const SettingsPage = () => {
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation<SettingsPageNavigationProp>();
    const [currentRoute, setCurrentRoute] = React.useState('Parametres');
    const insets = useSafeAreaInsets();
    
    // État pour simuler le Dark Mode
    const [isDarkModeEnabled, setIsDarkModeEnabled] = useState(false);
    
    // Données de profil simulées
    const MOCK_PROFILE_DATA = {
        name: "Angga Risky",
        email: "anggarisky@bwa.com",
        avatarUrl: "https://via.placeholder.com/150/F48C06/FFFFFF?text=AR" // Placeholder d'avatar
    }

    // Simuler le temps de chargement
    useEffect(() =>{
        const timer = setTimeout(() =>{
            setLoading(false);
        }, 1500);
        return ()=> clearTimeout(timer)
    }, []);

    // Logique de navigation TabBar (Inchangée)
    const handleTabPress = (routeName: string) => {
        switch(routeName) {
            case 'Accueil':
                // @ts-ignore
                navigation.navigate('HomePage');
                break;
            case 'Produits':
                // @ts-ignore
                navigation.navigate('CommandesPage');
                break;
            case 'Statistiques':
                // @ts-ignore
                navigation.navigate('StatisticsPage');
                break;
            default:
                setCurrentRoute('Parametres');
        }
    };
    
    // Fonctions de navigation (simulées)
    const navigateToEditProfile = () => {
        console.log("Naviguer vers 'Edit Profile'");
         navigation.navigate('EditProfilePage');
    };
    
    const navigateToWallet = () => {
        console.log("Naviguer vers 'MyWallet'");
        // navigation.navigate('WalletPage');
    };
    
    const navigateToNotifications = () => {
        console.log("Naviguer vers 'Notifications'");
        // navigation.navigate('NotificationsPage');
    };
    
    const navigateToHelp = () => {
        console.log("Naviguer vers 'Contact & Help'");
        // navigation.navigate('HelpPage');
    };
    
    const toggleDarkMode = (value: boolean) => {
        setIsDarkModeEnabled(value);
        console.log("Dark Mode est:", value);
    }
    
    return (
        <SafeAreaView style={styles.container}>
            
            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#F48C06" /> 
                    <Text style={{ marginTop: 10, color: '#F48C06' }}>Chargement des paramètres...</Text>
                </View>
            ) : (
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={[
                        styles.content,
                        { paddingBottom: 80 + (insets.bottom || 0) }
                    ]}
                    showsVerticalScrollIndicator={false}
                >
                    {/* SECTION PROFIL */}
                    <View style={styles.profileCard}>
                        <Image 
                            source={{ uri: MOCK_PROFILE_DATA.avatarUrl }}
                            style={styles.avatar}
                        />
                        <Text style={styles.name}>{MOCK_PROFILE_DATA.name}</Text>
                        <Text style={styles.email}>{MOCK_PROFILE_DATA.email}</Text>
                    </View>
                    
                    {/* GROUPE 1: COMPTE */}
                    <View style={styles.section}>
                        <SettingsRow
                            icon={<User size={24} color="#F48C06" />}
                            label="Edit Profile"
                            onPress={navigateToEditProfile}
                        />
                        <SettingsRow
                            icon={<Globe size={24} color="#F48C06" />}
                            label="App Language"
                            onPress={() => console.log('Naviguer vers Langue')}
                        />
                        <SettingsRow
                            icon={<Wallet size={24} color="#F48C06" />}
                            label="MyWallet"
                            onPress={navigateToWallet}
                        />
                    </View>
                    
                    
                    <View style={styles.section}>
                        <SettingsRow
                            icon={<Bell size={24} color="#F48C06" />}
                            label="Notifications"
                            onPress={navigateToNotifications}
                        />
                        <SettingsRow
                            icon={<Moon size={24} color="#F48C06" />}
                            label="Dark Mode"
                            hasSwitch={true}
                            switchValue={isDarkModeEnabled}
                            onSwitchChange={toggleDarkMode}
                        />
                        <SettingsRow
                            icon={<HelpCircle size={24} color="#F48C06" />}
                            label="Contact & Help"
                            onPress={navigateToHelp}
                        />
                    </View>
                    
                </ScrollView>
            )}
            
            <TabBar currentRoute={currentRoute} onTabPress={handleTabPress} />
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF', // Fond blanc
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 20,
    },
    
    // Styles pour la carte de profil (basé sur la maquette)
    profileCard: {
        alignItems: 'center',
        paddingVertical: 30,
        marginBottom: 20,
        // Simulation du dégradé de la maquette avec un fond blanc et des ombres légères
        backgroundColor: 'white', 
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: '#E0E0E0',
        marginBottom: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    email: {
        fontSize: 14,
        color: '#9CA3AF',
        marginBottom: 20,
    },
    
    // Styles pour les sections de menu
    section: {
        marginBottom: 24,
        paddingHorizontal: 10,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingTop: 8,
        paddingBottom: 8,
        // Ajout d'une ombre légère pour délimiter les blocs de la maquette
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
});

export default SettingsPage;