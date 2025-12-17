import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ESP32Simulator({
  esp32Running,
  setEsp32Running,
  isConnected,
  intervalMs,
  setEsp32Data,
  setMeasurements,
  setCommandResponse,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitle}>ESP32 Симулятор</Text>
      <Button
        title={esp32Running ? "Вимкнути ESP32" : "Увімкнути ESP32"}
        onPress={() => {
          setEsp32Running(!esp32Running);
          setEsp32Data(null);
          setMeasurements([]);
          setCommandResponse(null);
        }}
        color={esp32Running ? "#e11d48" : "#22c55e"}
      />
      <Text style={styles.text}>
        {esp32Running
          ? `Ім'я: ESP32_Potentiometer_03\nІнтервал: ${(intervalMs / 1000).toFixed(1)} c\nBluetooth: ${
              isConnected ? "✅ підключено" : "❌ не підключено"
            }`
          : "ESP32 вимкнено"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 15, marginVertical: 10, borderRadius: 10 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  text: { fontSize: 16, color: "#1f2937" },
});
