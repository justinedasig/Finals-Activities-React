import { StatusBar } from "expo-status-bar";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function App() {
  const handlePress = () => {
    Alert.alert("Hello!", "Welcome to our first Expo app!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My First Expo App</Text>
      <Text style={styles.subtitle}>React Native + Expo</Text>

      <Button title="Click Me" onPress={handlePress} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
});
