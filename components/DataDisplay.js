import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DataDisplay({ esp32Data, stats }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitle}>Поточні дані</Text>
      <Text style={styles.text}>Значення: {esp32Data?.value}%</Text>
      <Text style={styles.text}>Тренд: {stats.trend} | Швидкість зміни: {stats.changeRate.toFixed(1)}</Text>
      <Text style={styles.text}>XML: {esp32Data?.xml}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 15, marginVertical: 10, borderRadius: 10 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  text: { fontSize: 16, color: "#1f2937" },
});
