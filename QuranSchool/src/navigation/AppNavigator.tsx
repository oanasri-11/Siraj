import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

import SplashScreen from "../screens/onboardings/SplashScreen";
import Onboarding1 from "../screens/onboardings/Onboarding1";
import Onboarding2 from "../screens/onboardings/Onboarding2";
import Onboarding3 from "../screens/onboardings/Onboarding3";
import LoginScreen from "../screens/auth/Login";

import RegisterTeacher from "../screens/auth/RegisterTeacher";
import RegisterStudent from "../screens/auth/RegisterStudent";
import RegType from "../screens/auth/RegType";

export type RootStackParamList = {
  Splash: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Login: undefined;
  RegisterType: undefined;
  RegisterTeacher: undefined;
  RegisterStudent: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
<Stack.Screen name="RegisterType" component={RegType} /> 

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} />
        <Stack.Screen name="Login" component={LoginScreen} />
        
        <Stack.Screen name="RegisterTeacher" component={RegisterTeacher} />
        <Stack.Screen name="RegisterStudent" component={RegisterStudent} />
        <Stack.Screen name="RegisterType" component={RegType} />
      </Stack.Navigator >
    </NavigationContainer>
  );
}