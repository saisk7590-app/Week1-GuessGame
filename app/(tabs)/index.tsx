import React, { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Week1Game() {
  // 1. GAME STATE
  const [target, setTarget] = useState(0);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState("Guess a number (1-100)");
  const [isGameOver, setIsGameOver] = useState(false);

  // 2. INITIALIZE GAME
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setAttempts(0);
    setFeedback("New Game Started! Guess 1-100");
    setIsGameOver(false);
  };

  // 3. GAME LOGIC
  const handleCheck = () => {
    const userNum = parseInt(guess);

    if (isNaN(userNum) || userNum < 1 || userNum > 100) {
      setFeedback("Please enter a number between 1-100");
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (userNum === target) {
      setFeedback(`🎯 WINNER! It took you ${newAttempts} tries.`);
      setIsGameOver(true);
    } else if (userNum < target) {
      setFeedback("Too Low! ↑");
    } else {
      setFeedback("Too High! ↓");
    }

    setGuess("");
    Keyboard.dismiss(); // Closes keyboard after guessing
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Week 1: High-Low</Text>

        <View style={styles.statsRow}>
          <Text style={styles.statsText}>Attempts: {attempts}</Text>
        </View>

        <Text style={[styles.feedback, isGameOver && styles.winText]}>
          {feedback}
        </Text>

        {!isGameOver ? (
          <>
            <TextInput
              style={styles.input}
              placeholder="00"
              keyboardType="number-pad"
              value={guess}
              onChangeText={setGuess}
              maxLength={3}
            />
            <TouchableOpacity style={styles.button} onPress={handleCheck}>
              <Text style={styles.buttonText}>CHECK</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={[styles.button, styles.resetBtn]}
            onPress={startNewGame}
          >
            <Text style={styles.buttonText}>PLAY AGAIN</Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "85%",
    padding: 30,
    backgroundColor: "#1e1e1e",
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#BB86FC",
    marginBottom: 10,
  },
  statsRow: { marginBottom: 20 },
  statsText: { color: "#888", fontSize: 16 },
  feedback: {
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
    marginBottom: 30,
    height: 50,
  },
  winText: { color: "#03DAC6", fontWeight: "bold", fontSize: 22 },
  input: {
    width: 100,
    height: 80,
    backgroundColor: "#333",
    borderRadius: 15,
    color: "#fff",
    textAlign: "center",
    fontSize: 36,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#BB86FC",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  resetBtn: { backgroundColor: "#03DAC6" },
  buttonText: { color: "#000", fontSize: 18, fontWeight: "bold" },
});
