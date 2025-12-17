import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function ChartDisplay({ measurements, screenWidth }) {
  const chartData = {
    labels: [], // можна залишити порожнім, або додати час
    datasets: [
      {
        data: measurements.slice(-50).map((m) => m.value),
        color: () => "#4f46e5",
      },
    ],
  };

  return (
    <View style={styles.card}>
      <Text style={styles.subtitle}>Графік (останні 50 вимірів)</Text>
      <LineChart
        data={chartData}
        width={screenWidth - 40}
        height={220}
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#e0e7ff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(79, 70, 229, ${opacity})`,
          labelColor: () => "#000",
        }}
        bezier
        style={{ borderRadius: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 15, marginVertical: 10, borderRadius: 10 },
  subtitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
});
