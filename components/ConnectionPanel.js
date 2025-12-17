import React from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";

export default function ConnectionPanel({ esp32Running, isConnected, setIsConnected }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitle}>Підключення до потенціометра</Text>
      <Button
        title={isConnected ? "Відключити" : "Підключити"}
        onPress={() => {
          if (!esp32Running) Alert.alert("⚠️ Спочатку увімкніть ESP32!");
          else setIsConnected(!isConnected);
        }}
        color={isConnected ? "#dc2626" : "#3b82f6"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 15, marginVertical: 10, borderRadius: 10 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
});
