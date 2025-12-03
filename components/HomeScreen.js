import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>

      <View style={styles.buttonWrapper}>
        <Button 
          title="Go to Details"
          onPress={() => navigation.navigate("Details")}
          color="#2563eb"
        />
      </View>

      <View style={[styles.buttonWrapper, styles.secondaryButton]}>
        <Button 
          title="Go to Settings"
          onPress={() => navigation.navigate("Settings")}
          color="#111827"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6f7fb",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
    color: "#111827",
  },

  // wrapper to hold Button (because Button cannot be styled)
  buttonWrapper: {
    width: "80%",
    marginTop: 12,
    borderRadius: 12,
    overflow: "hidden", // makes button match rounded corners on Android
  },

  secondaryButton: {
    backgroundColor: "#e5e7eb",
  },
});
