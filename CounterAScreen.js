import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Button } from "react-native";
import { useCounterContext } from "../contexts/CounterContext";

export default function CounterAScreen({ navigation }) {
  const { counter, ChangeCounter } = useCounterContext();

  return (
    <View style={styles.container}>
      <Text>Contador = {counter}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => ChangeCounter(counter + 1)}
      >
        <Text style={styles.buttonText}>Incrementar</Text>
      </TouchableOpacity>

       <TouchableOpacity
              style={styles.button}
              onPress={() => ChangeCounter(counter - 1)}
            >
              <Text style={styles.buttonText}>Decrementar</Text>
            </TouchableOpacity>

      <Button style={styles.button} title="Ir para Contador B" onPress={() => navigation.navigate("Contador B")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  button: {
    marginTop: 20,
    backgroundColor: "blue",
    padding: 12,
    borderRadius: 25,
  },
  buttonText: { color: "white", fontSize: 18 },
});
