import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from "react-native";
import firestore from "@react-native-firebase/firestore";

const AdminChat = ({ navigation }: any) => {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = firestore()
      .collection("chats")
      .orderBy("lastMessageAt", "desc")
      .onSnapshot(async (qs) => {
        const list = await Promise.all(
          qs.docs.map(async (d) => {
            const studentId = d.id; // your thread id == student uid
            const { lastMessage = "" } = d.data() || {};

            // fetch user’s display info (you saved email+role in users)
            const u = await firestore().collection("users").doc(studentId).get();
            const name =
              (u.exists && (u.data()?.name || u.data()?.email?.split("@")[0])) ||
              "Student";

            return { id: studentId, name, lastMessage };
          })
        );

        setStudents(list);
        setLoading(false);
      });

    return () => unsub();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userCard}
            onPress={() =>
              navigation.navigate("ChatScreen", {
                userId: item.id,
                userName: item.name,
              })
            }
          >
            <Image source={require("../../images/chat.png")} style={styles.logo} />
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.lastMsg}>{item.lastMessage || "Tap to view chat"}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  logo: { width: 40, height: 40, marginRight: 10 },
  name: { fontSize: 16, fontWeight: "bold", color: "#000" },
  lastMsg: { fontSize: 13, color: "#555", marginTop: 2 },
});

export default AdminChat;
