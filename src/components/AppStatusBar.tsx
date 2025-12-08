// src/components/AppStatusBar.tsx
import React, { useEffect } from 'react';
import { StatusBar, Platform, StatusBarStyle } from 'react-native';
import { useUser } from '../context/UserContext';

interface AppStatusBarProps {
  backgroundColor?: string;
  barStyle?: StatusBarStyle;
  translucent?: boolean;
}

const AppStatusBar: React.FC<AppStatusBarProps> = ({
  backgroundColor,
  barStyle,
  translucent = false
}) => {
  const { isDarkMode } = useUser();

  // Déterminer la couleur de fond par défaut
  const defaultBackgroundColor = isDarkMode ? '#111827' : '#FFA500';
  const finalBackgroundColor = backgroundColor || defaultBackgroundColor;

  // Déterminer le style de la barre par défaut
  const defaultBarStyle: StatusBarStyle = isDarkMode ? 'light-content' : 'dark-content';
  const finalBarStyle = barStyle || defaultBarStyle;

  useEffect(() => {
    StatusBar.setBarStyle(finalBarStyle);
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(finalBackgroundColor);
    }
  }, [finalBarStyle, finalBackgroundColor]);

  return (
    <StatusBar
      barStyle={finalBarStyle}
      backgroundColor={finalBackgroundColor}
      translucent={translucent}
    />
  );
};

export default AppStatusBar;
