import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import firestore from "@react-native-firebase/firestore";
import { MotiView } from "moti";

const AdminHome = ({ navigation }: any) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [crashCourses, setCrashCourses] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribeSubjects = firestore()
      .collection("subjects")
      .onSnapshot((snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setSubjects(data);
      });

    const unsubscribeCourses = firestore()
      .collection("crashCourses")
      .onSnapshot((snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setCrashCourses(data);
      });

    return () => {
      unsubscribeSubjects();
      unsubscribeCourses();
    };
  }, []);

  const handleDelete = (collection: string, id: string) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await firestore().collection(collection).doc(id).delete();
          } catch (error) {
            console.error("Error deleting:", error);
          }
        },
      },
    ]);
  };

  const renderCard = (item: any, type: "subject" | "crash") => (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: "timing", duration: 400 }}
      style={styles.cardRow}
    >
      <TouchableOpacity
        style={styles.subjectCard}
        activeOpacity={0.8}
        onPress={() =>
          type === "subject"
            ? navigation.navigate("SubjectDetails", { subjectId: item.id })
            : navigation.navigate("CrashCourseVideo", {
            url: item.url,
            title: item.title,
            description:item.description
          })
        }
      >
        <Text style={styles.subjectText}>
          {type === "subject" ? item.name : item.title || "Untitled Course"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() =>
          handleDelete(type === "subject" ? "subjects" : "crashCourses", item.id)
        }
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>Delete</Text>
      </TouchableOpacity>
    </MotiView>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚡ Admin Dashboard</Text>

      {/* Add Subject */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AddSubject")}
      >
        <Text style={styles.buttonText}>+ Add Subject</Text>
      </TouchableOpacity>

      {/* Add Crash Course */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ff9500" }]}
        onPress={() => navigation.navigate("AddCrashCourse")}
      >
        <Text style={styles.buttonText}>+ Add Crash Course</Text>
      </TouchableOpacity>

      {/* Subjects Section */}
      <Text style={styles.subtitle}>📘 Subjects</Text>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderCard(item, "subject")}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal:5}}
      />

      {/* Crash Courses Section */}
      <Text style={styles.subtitle}>🎥 Crash Courses</Text>
      <FlatList
        data={crashCourses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderCard(item, "crash")}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal:5}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#222",
  },
  button: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 16 },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    marginVertical: 15,
    color: "#444",
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  subjectCard: {
    flex: 1,
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
  subjectText: { fontSize: 18, fontWeight: "500", color: "#333" },
  deleteButton: {
    backgroundColor: "#ff3b30",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
});

export default AdminHome;
