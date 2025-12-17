import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
export default function IntervalSettings({ setIntervalMs, commandResponse, setCommandResponse }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitle}>Налаштування інтервалу</Text>
      <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
        <Button title="1 c" onPress={() => { setIntervalMs(1000); setCommandResponse("✅ 1 c"); }} />
        <Button title="0.5 c" onPress={() => { setIntervalMs(500); setCommandResponse("✅ 0.5 c"); }} />
        <Button title="2 c" onPress={() => { setIntervalMs(2000); setCommandResponse("✅ 2 c"); }} />
      </View>
      {commandResponse && <Text style={styles.text}>{commandResponse}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 15, marginVertical: 10, borderRadius: 10 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  text: { fontSize: 16, color: "#1f2937", marginTop: 10 },
});
