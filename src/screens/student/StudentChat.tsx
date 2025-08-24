// StudentChat.tsx
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

const StudentChat = () => {
  const userId = auth().currentUser?.uid;
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("chats")
      .doc(userId)
      .collection("messages")
      .orderBy("createdAt", "asc")
      .onSnapshot(snapshot => {
        setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });

    return unsubscribe;
  }, []);

//   const sendMessage = async () => {
//     if (!text.trim()) return;

//     await firestore()
//       .collection("chats")
//       .doc(userId)
//       .collection("messages")
//       .add({
//         sender: userId,
//         text,
//         createdAt: firestore.FieldValue.serverTimestamp(),
//       });

//     setText("");
//   };

// StudentChat.tsx (only the sendMessage changed)
const sendMessage = async () => {
  if (!text.trim() || !userId) return;

  const chatRef = firestore().collection("chats").doc(userId);
  const messagesRef = chatRef.collection("messages");

  // add message
  await messagesRef.add({
    sender: userId,
    text,
    createdAt: firestore.FieldValue.serverTimestamp(),
  });

  // upsert thread metadata so AdminChat can list it
  await chatRef.set(
    {
      userId,
      lastMessage: text,
      lastMessageAt: firestore.FieldValue.serverTimestamp(),
      // optional, helpful later:
      participants: [userId, "admins"],
    },
    { merge: true }
  );

  setText("");
};



  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.msg, item.sender === userId ? styles.self : styles.other]}>
            <Text style={styles.msgText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Type a message..."
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color: "#fff" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  msg: { margin: 8, padding: 10, borderRadius: 8, maxWidth: "70%" },
  self: { backgroundColor: "#007AFF", alignSelf: "flex-end" },
  other: { backgroundColor: "#eee", alignSelf: "flex-start" },
  msgText: { color: "#000" },
  inputRow: { flexDirection: "row", padding: 10, backgroundColor: "#fff" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 20, paddingHorizontal: 10 },
  sendBtn: { marginLeft: 8, backgroundColor: "#007AFF", borderRadius: 20, padding: 10 },
});

export default StudentChat;
