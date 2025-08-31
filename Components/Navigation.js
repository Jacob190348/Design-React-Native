import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import SplashScreen from "../pages/SplashScreen";
import Onboarding1 from "../pages/Onboarding1";
import Onboarding2 from "../pages/Onboarding2";
import WelcomeScreen from "../pages/WelcomeScreen";
import SignUpScreen from "../pages/SignUpScreen";
import SignInScreen from "../pages/SignInScreen";

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    // <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
      </Stack.Navigator>
    // {/* </NavigationContainer> */}
  );
}