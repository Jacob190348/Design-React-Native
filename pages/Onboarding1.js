import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function Onboarding1({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/123777.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome to Crystal Bliss Mobile app</Text>
      <Text style={styles.subtitle}>Booking your tickets online with ease</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Onboarding2")}>
        <Text style={styles.buttonText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  logo: { width: 120, height: 120, marginBottom: 30 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "gray", textAlign: "center", marginBottom: 20 },
  button: { backgroundColor: "#00e6e6", padding: 15, borderRadius: 25, width: "60%" },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
