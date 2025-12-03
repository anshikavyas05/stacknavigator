import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./HomeScreen";
import DetailsScreen from "./DetailsScreen";
import SettingsScreen from "./SettingsScreen";
const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen 
        name="Details"
        component={DetailsScreen}
      />

      <Stack.Screen 
        name="Settings"
        component={SettingsScreen}
      />
    </Stack.Navigator>
  );
}
