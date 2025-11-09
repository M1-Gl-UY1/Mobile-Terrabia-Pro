// --- src/screens/SettingsPage.tsx ---

import React, { useEffect, useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, ActivityIndicator,
    Image, TouchableOpacity, Switch,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { User, Globe, Wallet, Bell, Moon, HelpCircle, ChevronRight } from 'lucide-react-native';

// Import du contexte utilisateur
import { useUser } from '../context/UserContext'; 

import TabBar from '../components/TabBar';

type SettingsPageNavigationProp = StackNavigationProp<RootStackParamList, 'SettingsPage'>;

// Définition des styles s pour SettingsRow (avant l'utilisation)
const s = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderColor: '#f3f4f6' },
    iconContainer: { backgroundColor: '#EEF0FF', padding: 8, borderRadius: 12, marginRight: 16 },
    label: { flex: 1, fontSize: 16, color: '#1F2937', fontWeight: '500' },
});

const SettingsRow = ({ icon, label, onPress, hasSwitch, switchValue, onSwitchChange }: any) => {
    return (
        <TouchableOpacity style={s.row} onPress={onPress} disabled={!onPress && !hasSwitch} activeOpacity={0.7}>
            <View style={s.iconContainer}>{icon}</View>
            <Text style={s.label}>{label}</Text>
            {hasSwitch ? (
                <Switch 
                    value={switchValue} 
                    onValueChange={onSwitchChange} 
                    trackColor={{ false: "#767577", true: '#F48C06' }} 
                    thumbColor="#FFFFFF"
                />
            ) : (
                <ChevronRight size={20} color="#9CA3AF" />
            )}
        </TouchableOpacity>
    );
};


const SettingsPage = () => {
    // Correction de l'erreur: déclaration de l'état local dans le composant
    const [currentRoute, setCurrentRoute] = useState('Parametres'); 

    const navigation = useNavigation<SettingsPageNavigationProp>();
    const insets = useSafeAreaInsets();
    // Récupère les données et actions du contexte (se rafraîchit automatiquement)
    const { profile, isDarkMode, toggleDarkMode } = useUser(); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const fullName = `${profile.firstName} ${profile.lastName}`;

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
    return (
        <SafeAreaView style={[styles.container, isDarkMode && { backgroundColor: '#111827' }]}>
            {loading ? (
                <View style={styles.loading}>
                    <ActivityIndicator size="large" color="#F48C06" />
                </View>
            ) : (
                <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 + insets.bottom }}>
                    
                    {/* Profil - Utilise les données du contexte */}
                    <View style={styles.profileCard}>
                        <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
                        <Text style={[styles.name, isDarkMode && { color: '#FFFFFF' }]}>{fullName}</Text>
                        <Text style={styles.email}>{profile.email}</Text>
                    </View>

                    {/* Compte */}
                    <View style={styles.section}>
                        <SettingsRow 
                            icon={<User size={24} color="#F48C06" />} 
                            label="Edit Profile" 
                            onPress={() => navigation.navigate('EditProfilePage')} 
                        />
                        <SettingsRow icon={<Globe size={24} color="#F48C06" />} label="Langue" />
                        <SettingsRow icon={<Wallet size={24} color="#F48C06" />} label="Portefeuille" />
                    </View>

                    {/* Préférences */}
                    <View style={styles.section}>
                        <SettingsRow icon={<Bell size={24} color="#F48C06" />} label="Notifications" />
                        <SettingsRow
                            icon={<Moon size={24} color="#F48C06" />}
                            label="Mode Sombre"
                            hasSwitch={true}
                            switchValue={isDarkMode}
                            onSwitchChange={toggleDarkMode}
                        />
                        <SettingsRow icon={<HelpCircle size={24} color="#F48C06" />} label="Aide" />
                    </View>
                </ScrollView>
            )}
            <TabBar currentRoute={currentRoute} onTabPress={handleTabPress} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    profileCard: { alignItems: 'center', paddingVertical: 20, marginBottom: 20 },
    avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#F48C06', marginBottom: 10 },
    name: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
    email: { fontSize: 14, color: '#9CA3AF' },
    section: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 20, overflow: 'hidden', elevation: 1 }
});

export default SettingsPage;