import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚡ BET GOD</Text>

      <View style={styles.card}>
        <Text style={styles.text}>Баланс: 12 500 ₸</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>Сегодня: +2 300 ₸</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },
  title: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  text: {
    color: "#fff",
  },
});