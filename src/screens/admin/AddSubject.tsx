import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import firestore from "@react-native-firebase/firestore";
import { MotiView, MotiText } from "moti";

const AddSubject = ({ navigation }: any) => {
  const [subject, setSubject] = useState("");

  const handleAddSubject = async () => {
    if (!subject.trim()) {
      return Alert.alert("Error", "Please enter a subject name");
    }

    try {
      await firestore().collection("subjects").add({
        name: subject,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
      Alert.alert("Success", "Subject added successfully!");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Title Animation */}
      <MotiText
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600 }}
        style={styles.title}
      >
        Add Subject
      </MotiText>

      {/* Card Animation */}
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 15 }}
        style={styles.card}
      >
        <TextInput
          placeholder="Enter subject name"
          value={subject}
          onChangeText={setSubject}
          style={styles.input}
          placeholderTextColor="#888"
        />
      </MotiView>

      {/* Animated Button */}
      <MotiView
        from={{ opacity: 0, translateY: 30 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 700, delay: 200 }}
      >
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={handleAddSubject}
        >
          <Text style={styles.buttonText}>Save Subject</Text>
        </TouchableOpacity>
      </MotiView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f9f9f9" },

  title: { fontSize: 26, fontWeight: "bold", marginBottom: 30, textAlign: "center", color: "#222" },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 25,
    elevation: 5, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  input: { fontSize: 16, color: "#333" },

  button: {
    backgroundColor: "#34C759",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#34C759",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },

  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default AddSubject;
