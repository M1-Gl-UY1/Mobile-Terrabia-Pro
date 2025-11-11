// src/context/UserContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarUrl: string;
}

interface UserContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  language: 'fr' | 'en';
  setLanguage: (lang: 'fr' | 'en') => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// === Valeurs par défaut ===
const initialProfile: UserProfile = {
  firstName: "Jordan",
  lastName: "DuPont",
  email: "jordan@kom-b-pro.com",
  phone: "209302398",
  avatarUrl: "https://preview.redd.it/on-a-scale-from-1-to-10-how-cute-is-kid-goku-v0-jjoxgpfxabqe1.jpg?width=640&crop=smart&auto=webp&s=1f5f6dea7fd3517bb7469cfd28fd27f58f924ac5"
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguageState] = useState<'fr' | 'en'>('fr');

  // === Charger les données au démarrage ===
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedProfile = await AsyncStorage.getItem('userProfile');
        const savedDarkMode = await AsyncStorage.getItem('isDarkMode');
        const savedLang = await AsyncStorage.getItem('language');

        if (savedProfile) setProfile(JSON.parse(savedProfile));
        if (savedDarkMode) setIsDarkMode(savedDarkMode === 'true');
        if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
          setLanguageState(savedLang as 'fr' | 'en');
        }
      } catch (error) {
        console.error('Erreur chargement UserContext:', error);
      }
    };
    loadData();
  }, []);

  // === Sauvegarder à chaque changement ===
  useEffect(() => {
    AsyncStorage.setItem('userProfile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    AsyncStorage.setItem('isDarkMode', isDarkMode.toString());
  }, [isDarkMode]);

  useEffect(() => {
    AsyncStorage.setItem('language', language);
  }, [language]);

  // === Fonctions ===
  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const setLanguage = (lang: 'fr' | 'en') => {
    setLanguageState(lang);
  };

  const logout = async () => {
    try {
      await AsyncStorage.multiRemove(['userProfile', 'isDarkMode', 'language']);
      setProfile(initialProfile);
      setIsDarkMode(false);
      setLanguageState('fr');
    } catch (error) {
      console.error('Erreur logout:', error);
    }
  };

  return (
    <UserContext.Provider value={{
      profile,
      updateProfile,
      isDarkMode,
      toggleDarkMode,
      language,
      setLanguage,
      logout
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};