import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import firestore from "@react-native-firebase/firestore";
import { MotiView } from "moti";

const AddTopic = ({ route, navigation }: any) => {
  const { subjectId } = route.params;
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTopic = async () => {
    if (!title.trim() || !url.trim() || !description.trim()) {
      return Alert.alert("Error", "Please enter all fields");
    }

    try {
      await firestore()
        .collection("subjects")
        .doc(subjectId)
        .collection("topics")
        .add({
          title,
          url,
          description,
          createdAt: firestore.FieldValue.serverTimestamp(),
        });
      Alert.alert("Success", "Topic added successfully!");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <MotiView
        from={{ opacity: 0, translateY: 30 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600 }}
      >
        <Text style={styles.title}>✨ Add New Topic</Text>

        {/* Title */}
        <MotiView
          from={{ opacity: 0, translateX: -20 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ delay: 200 }}
          style={styles.card}
        >
          <TextInput
            placeholder="Enter topic title"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />
        </MotiView>

        {/* URL */}
        <MotiView
          from={{ opacity: 0, translateX: 20 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ delay: 400 }}
          style={styles.card}
        >
          <TextInput
            placeholder="Enter YouTube URL"
            value={url}
            onChangeText={setUrl}
            style={styles.input}
          />
        </MotiView>

        {/* Description */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 600 }}
          style={styles.card}
        >
          <TextInput
            placeholder="Enter topic description"
            value={description}
            onChangeText={setDescription}
            style={[styles.input, { height: 100, textAlignVertical: "top" }]}
            multiline
          />
        </MotiView>

        {/* Save Button */}
        <MotiView
          from={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 800, type: "spring" }}
        >
          <TouchableOpacity style={styles.button} onPress={handleAddTopic}>
            <Text style={styles.buttonText}>💾 Save Topic</Text>
          </TouchableOpacity>
        </MotiView>
      </MotiView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 25, textAlign: "center", color: "#333" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 5,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    color: "#333",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    borderRadius: 12,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18, textAlign: "center" },
});

export default AddTopic;
