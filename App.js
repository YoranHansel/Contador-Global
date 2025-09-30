import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CounterBScreen from "./Screens/CounterBScreen.js";
import CounterAScreen from "./Screens/CounterAScreen.js";
import { CounterProvider } from "./contexts/CounterContext.jsx"; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
      <CounterProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Contador A" component={CounterAScreen} />
            <Stack.Screen name="Contador B" component={CounterBScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </CounterProvider>
  );
}