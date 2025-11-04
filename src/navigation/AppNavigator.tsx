import React from "react";

import { createStackNavigator } from "@react-navigation/stack";

import OnboardingScreen1 from "../screens/Onboarding/OnboardingScreen1";
import OnboardingScreen2 from "../screens/Onboarding/OnboardingScreen2";
import OnboardingScreen3 from "../screens/Onboarding/OnboardingScreen3";
import OnboardingScreen4 from "../screens/Onboarding/OnboardingScreen4";
import SignUpScreen from "../screens/auth/SignUpScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import ConfirmationScreen from "../screens/auth/ConfirmationScreen";
import confirmationLogin from "../screens/auth/confirmationLogin";
import HomePage from "../screens/HomePage";
import CommandesPage from "../screens/CommandesPage";

// Defini les types pour les routes

export type RootStackParamList = {
  OnboardingScreen1: undefined; // L'écran Home ne prend aucun paramètre
  OnboardingScreen2: undefined;
  OnboardingScreen3: undefined;
  OnboardingScreen4: undefined;
  SignUpScreen: undefined;
  LoginScreen: undefined;
  ConfirmationScreen: undefined;
  ConfirmationLogin : undefined;
  HomePage : undefined;
  CommandesPage : undefined;
};


const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = ()=>{
    return(
        <Stack.Navigator screenOptions={{headerShown : false}}>


                {/*Declaration des differents ecrans  */}
                <Stack.Screen name="OnboardingScreen1" component={OnboardingScreen1} />
                <Stack.Screen name="OnboardingScreen2" component={OnboardingScreen2} />
                <Stack.Screen name="OnboardingScreen3" component={OnboardingScreen3} />
                <Stack.Screen name="OnboardingScreen4" component={OnboardingScreen4} />
                <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
                <Stack.Screen name="LoginScreen" component={LoginScreen} />
                <Stack.Screen name="ConfirmationScreen" component={ConfirmationScreen} />
                <Stack.Screen name="ConfirmationLogin" component={confirmationLogin} />
                <Stack.Screen name = "HomePage" component={HomePage} />
                <Stack.Screen name = "CommandesPage" component={CommandesPage} />
                

          </Stack.Navigator>
    )    
}

export default AppNavigator;