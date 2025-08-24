import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import firestore from "@react-native-firebase/firestore";
import { MotiView } from "moti";

const SubjectDetails = ({ route, navigation }: any) => {
  const { subjectId } = route.params;
  const [subject, setSubject] = useState<any>(null);
  const [topics, setTopics] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("subjects")
      .doc(subjectId)
      .onSnapshot((doc) => {
        setSubject({ id: doc.id, ...doc.data() });
      });

    const unsubscribeTopics = firestore()
      .collection("subjects")
      .doc(subjectId)
      .collection("topics")
      .orderBy("createdAt", "desc")
      .onSnapshot((snapshot) => {
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setTopics(data);
      });

    return () => {
      unsubscribe();
      unsubscribeTopics();
    };
  }, [subjectId]);

  const handleDeleteTopic = (topicId: string) => {
    Alert.alert("Delete Topic", "Are you sure you want to delete this topic?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await firestore()
              .collection("subjects")
              .doc(subjectId)
              .collection("topics")
              .doc(topicId)
              .delete();
            Alert.alert("Success", "Topic deleted successfully!");
          } catch (err: any) {
            Alert.alert("Error", err.message);
          }
        },
      },
    ]);
  };

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 600 }}
      style={styles.container}
    >
      <Text style={styles.title}>{subject?.name} - Topics</Text>

      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <MotiView
            from={{ opacity: 0, translateY: 20, scale: 0.95 }}
            animate={{ opacity: 1, translateY: 0, scale: 1 }}
            transition={{ delay: index * 120, damping: 12 }}
            style={styles.topicCard}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.topicTitle}>{item.title}</Text>
              <Text style={styles.topicUrl}>{item.url}</Text>
            </View>

            {/* Custom Delete Button (no vector icon) */}
            <TouchableOpacity
              onPress={() => handleDeleteTopic(item.id)}
              style={styles.deleteBtn}
            >
              <Text style={styles.deleteText}>✖</Text>
            </TouchableOpacity>
          </MotiView>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20, color: "gray" }}>
            No topics added yet.
          </Text>
        }
      />

      <MotiView
        from={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 8 }}
      >
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("AddTopic", { subjectId })}
        >
          <Text style={styles.buttonText}>+ Add Topic</Text>
        </TouchableOpacity>
      </MotiView>
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  topicCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  topicTitle: { fontSize: 18, fontWeight: "600", color: "#222" },
  topicUrl: { fontSize: 14, color: "gray", marginTop: 2 },
  deleteBtn: {
    backgroundColor: "#ff4d4d",
    padding: 8,
    borderRadius: 20,
    shadowColor: "red",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  deleteText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  button: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: "#007AFF",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  buttonText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});

export default SubjectDetails;
