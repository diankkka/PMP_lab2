import React, { useEffect, useState } from "react";
import { ScrollView, Text, StyleSheet, Dimensions } from "react-native";
import ESP32Simulator from "./components/ESP32Simulator";
import ConnectionPanel from "./components/ConnectionPanel";
import IntervalSettings from "./components/IntervalSettings";
import DataDisplay from "./components/DataDisplay";
import ChartDisplay from "./components/ChartDisplay";
import StatisticsPanel from "./components/StatisticsPanel";

const screenWidth = Dimensions.get("window").width;

export default function App() {
  const [esp32Running, setEsp32Running] = useState(false);
  const [esp32Data, setEsp32Data] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const [lastValue, setLastValue] = useState(50); // стартове значення 50%
  const [isConnected, setIsConnected] = useState(false);
  const [intervalMs, setIntervalMs] = useState(1000); // 1 секунда
  const [commandResponse, setCommandResponse] = useState(null);

  const [stats, setStats] = useState({ avg: 0, min: 0, max: 0, trend: "stable", changeRate: 0 });

  // Симуляція ESP32
  useEffect(() => {
    if (!esp32Running) return;
    const interval = setInterval(() => {
      const change = Math.floor(Math.random() * 11) - 5; // -5...+5%
      let newValue = Math.max(0, Math.min(100, lastValue + change));
      const data = {
        value: newValue,
        timestamp: Date.now(),
        xml: `<data><value>${newValue}</value><time>${Math.floor(Date.now() / 1000)}</time></data>`
      };
      setEsp32Data(data);
      setLastValue(newValue);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [esp32Running, lastValue, intervalMs]);

  // Додавання вимірювань
  useEffect(() => {
    if (!isConnected || !esp32Data) return;
    setMeasurements((prev) => [...prev, esp32Data].slice(-100));
  }, [esp32Data, isConnected]);

  // Статистика
  useEffect(() => {
    if (!measurements.length) return;
    const values = measurements.map((m) => m.value);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);

    let trend = "stable";
    if (measurements.length >= 10) {
      const half = Math.floor(measurements.length / 2);
      const diff =
        values.slice(half).reduce((a, b) => a + b, 0) / half -
        values.slice(0, half).reduce((a, b) => a + b, 0) / half;
      if (diff > 5) trend = "rising";
      else if (diff < -5) trend = "falling";
    }

    let changeRate = 0;
    if (measurements.length >= 5) {
      const recent = values.slice(-5);
      changeRate =
        recent.slice(1).reduce((sum, val, i) => sum + Math.abs(val - recent[i]), 0) / 4;
    }

    setStats({ avg, min, max, trend, changeRate });
  }, [measurements]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Моніторинг потенціометра ESP32</Text>

      <ESP32Simulator
        esp32Running={esp32Running}
        setEsp32Running={setEsp32Running}
        isConnected={isConnected}
        intervalMs={intervalMs}
        setEsp32Data={setEsp32Data}
        setMeasurements={setMeasurements}
        setCommandResponse={setCommandResponse}
      />

      <ConnectionPanel
        esp32Running={esp32Running}
        isConnected={isConnected}
        setIsConnected={setIsConnected}
      />

      {esp32Running && (
        <IntervalSettings
          setIntervalMs={setIntervalMs}
          commandResponse={commandResponse}
          setCommandResponse={setCommandResponse}
        />
      )}

      {isConnected && measurements.length > 0 && (
        <>
          <DataDisplay esp32Data={esp32Data} stats={stats} />
          <ChartDisplay measurements={measurements} screenWidth={screenWidth} />
          <StatisticsPanel measurements={measurements} stats={stats} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", marginVertical: 10 },
});
