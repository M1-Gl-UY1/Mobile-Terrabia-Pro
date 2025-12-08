// src/hooks/useTabNavigation.ts
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

type TabRoute = 'Accueil' | 'Produits' | 'Statistiques' | 'Parametres';

interface UseTabNavigationReturn {
  currentRoute: TabRoute;
  handleTabPress: (routeName: string) => void;
}

export const useTabNavigation = (initialRoute: TabRoute): UseTabNavigationReturn => {
  const navigation = useNavigation<NavigationProp>();
  const [currentRoute, setCurrentRoute] = useState<TabRoute>(initialRoute);

  const handleTabPress = (routeName: string) => {
    switch (routeName) {
      case 'Accueil':
        navigation.navigate('HomePage');
        break;
      case 'Produits':
        navigation.navigate('CommandesPage');
        break;
      case 'Statistiques':
        navigation.navigate('StatisticsPage');
        break;
      case 'Parametres':
        navigation.navigate('SettingsPage');
        break;
      default:
        setCurrentRoute(routeName as TabRoute);
    }
  };

  return { currentRoute, handleTabPress };
};
