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

// 1. Import your new UI Dashboards here
import Home from "../screens/home/Home";
import Student2 from "../screens/student/Student2";

export type RootStackParamList = {
  Splash: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Login: undefined;
  RegisterType: undefined;
  RegisterTeacher: undefined;
  RegisterStudent: undefined;
  // 2. Add your dashboards to the TypeScript types
  Home: undefined;
  QuranTracker: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        // 3. 🎯 TEMPORARY BYPASS: Set initialRouteName directly to "Home" to skip login/onboardings
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        {/* Dashboards (Temporary Priority for Testing) */}
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="QuranTracker" component={Student2} />

        {/* Authentication & Onboardings */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="RegisterType" component={RegType} />
        <Stack.Screen name="RegisterTeacher" component={RegisterTeacher} />
        <Stack.Screen name="RegisterStudent" component={RegisterStudent} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}