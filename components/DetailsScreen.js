import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function DetailsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details Screen</Text>

      {/* Styled button wrapper */}
      <View style={styles.buttonWrapper}>
        <Button 
          title="Go Back"
          onPress={() => navigation.goBack()}
          color="#2563eb"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    color: "#111827",
  },

  // Wrapper because RN Button cannot be styled
  buttonWrapper: {
    width: "80%",
    marginTop: 12,
    borderRadius: 12,
    overflow: "hidden",  // to keep rounded corners
  },
});
