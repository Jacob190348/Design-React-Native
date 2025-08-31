import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SignInScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput style={styles.input} placeholder="Email Address" keyboardType="email-address" />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.inputFlex}
          placeholder="Password"
          secureTextEntry={!passwordVisible}
        />
        <Ionicons
          name={passwordVisible ? "eye" : "eye-off"}
          size={22}
          color="gray"
          onPress={() => setPasswordVisible(!passwordVisible)}
        />
      </View>

      <TouchableOpacity>
        <Text style={{ color: "#00e6e6", marginBottom: 15 }}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={{ marginVertical: 15 }}>or continue with</Text>

      <TouchableOpacity style={styles.googleButton}>
        <Ionicons name="logo-google" size={20} color="white" />
        <Text style={styles.googleText}> Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 10, marginBottom: 15 },
  inputRow: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ccc", borderRadius: 10, marginBottom: 15, paddingRight: 10 },
  inputFlex: { flex: 1, padding: 12 },
  button: { backgroundColor: "#00e6e6", padding: 15, borderRadius: 25, marginTop: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  googleButton: { flexDirection: "row", justifyContent: "center", alignItems: "center", backgroundColor: "#4285F4", padding: 12, borderRadius: 25 },
  googleText: { color: "#fff", marginLeft: 5, fontWeight: "bold" },
});
