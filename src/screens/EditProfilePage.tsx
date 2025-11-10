// src/screens/EditProfilePage.tsx
import React, { useState } from 'react';
import {
  StyleSheet, View, TextInput, Text, TouchableOpacity,
  ScrollView, Image, Alert, 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { ArrowLeft, Edit3 } from 'lucide-react-native';
import { useUser } from '../context/UserContext';

type EditProfilePageNavigationProp = StackNavigationProp<RootStackParamList, 'EditProfilePage'>;

const EditProfilePage = () => {
  const navigation = useNavigation<EditProfilePageNavigationProp>();
  const { profile, updateProfile } = useUser(); // Récupère les données globales

  // États locaux pour les inputs (synchronisés au départ)
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [avatarUri, setAvatarUri] = useState(profile.avatarUrl);

  const handleUpdateProfile = () => {
    // Met à jour le contexte global
    updateProfile({
      firstName,
      lastName,
      email,
      phone,
      avatarUrl: avatarUri
    });
    {}
    Alert.alert("Succes", "Profil mis a jour !", [
      { text: "OK", onPress: () => navigation.goBack() }
    ]);
  };

  const handleAvatarChange = () => {
    Alert.alert("Photo", "Sélection d'image à implémenter (ImagePicker)");
    // Plus tard : utiliser react-native-image-picker
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Modifier le Profil</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
            <TouchableOpacity style={styles.cameraIcon} onPress={handleAvatarChange}>
              <Edit3 size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Champs */}
        <Text style={styles.inputLabel}>Nom</Text>
        <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} />

        <Text style={styles.inputLabel}>Prénom</Text>
        <TextInput style={styles.input} value={lastName} onChangeText={setLastName} />

        <Text style={styles.inputLabel}>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

        <Text style={styles.inputLabel}>Téléphone</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        {/* Bouton */}
        <TouchableOpacity style={styles.updateButton} onPress={handleUpdateProfile}>
          <Text style={styles.updateButtonText}>Mettre à jour</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  scrollContent: { padding: 20 },
  avatarSection: { alignItems: 'center', marginVertical: 20 },
  avatarContainer: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#F48C06' },
  cameraIcon: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#F48C06', padding: 6, borderRadius: 20, borderWidth: 2, borderColor: '#fff' },
  inputLabel: { fontSize: 14, fontWeight: '500', color: '#374151', marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: '#f3f4f6', padding: 14, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  updateButton: { backgroundColor: '#F48C06', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 30 },
  updateButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 }
});

export default EditProfilePage;