import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/123777.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome to Crystal Bliss</Text>

      <TouchableOpacity style={styles.buttonPrimary} onPress={() => navigation.navigate("SignIn")}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate("SignUp")}>
        <Text style={styles.buttonTextAlt}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  logo: { width: 120, height: 120, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 40 },
  buttonPrimary: { backgroundColor: "#00e6e6", padding: 15, width: "80%", borderRadius: 25, marginBottom: 15 },
  buttonSecondary: { borderWidth: 2, borderColor: "#00e6e6", padding: 15, width: "80%", borderRadius: 25 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  buttonTextAlt: { color: "#00e6e6", textAlign: "center", fontWeight: "bold" },
});
