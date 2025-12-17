import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function StatisticsPanel({ measurements, stats }) {
  return (
    <View style={styles.card}>
      <Text style={styles.subtitle}>Статистика ({measurements.length}/100)</Text>
      <Text style={styles.text}>Середнє: {stats.avg.toFixed(1)}%</Text>
      <Text style={styles.text}>Мінімум: {stats.min}%</Text>
      <Text style={styles.text}>Максимум: {stats.max}%</Text>

      <Text style={[styles.subtitle, { marginTop: 10 }]}>Останні 10 вимірів</Text>
      {measurements.slice(-10).reverse().map((m, i) => (
        <Text key={i} style={styles.text}>
          #{measurements.length - i}: {m.value}% | {new Date(m.timestamp).toLocaleTimeString("uk-UA")}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 15, marginVertical: 10, borderRadius: 10 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  text: { fontSize: 16, color: "#1f2937", marginBottom: 5 },
});
