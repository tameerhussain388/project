import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

const ChatScreen = ({ route }: any) => {
  const { userId, userName } = route.params;
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const currentUser = auth().currentUser;

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("chats")
      .doc(userId)
      .collection("messages")
      .orderBy("createdAt", "asc")
      .onSnapshot(snapshot => {
        const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMessages(msgs);
      });

    return () => unsubscribe();
  }, [userId]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    await firestore()
      .collection("chats")
      .doc(userId)
      .collection("messages")
      .add({
        text: input,
        senderId: currentUser?.uid,
        senderRole: "admin", // important
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

    await firestore()
      .collection("chats")
      .doc(userId)
      .set(
        { lastMessage: input, name: userName },
        { merge: true }
      );

    setInput("");
  };

  const renderItem = ({ item }: any) => {
    const isAdmin = item.senderRole === "admin";
    return (
      <View
        style={[
          styles.messageBubble,
          isAdmin ? styles.adminBubble : styles.studentBubble,
        ]}
      >
        <Text style={{ color: isAdmin ? "#fff" : "#000" }}>{item.text}</Text>
        <Text style={styles.timestamp}>
          {item.createdAt?.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  messageBubble: {
    maxWidth: "70%",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
  },
  adminBubble: {
    backgroundColor: "#007AFF",
    alignSelf: "flex-end",
    borderBottomRightRadius: 0,
  },
  studentBubble: {
    backgroundColor: "#e5e5ea",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 0,
  },
  timestamp: { fontSize: 10, color: "#555", marginTop: 3, textAlign: "right" },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: { flex: 1, backgroundColor: "#eee", borderRadius: 20, paddingHorizontal: 15 },
  sendButton: {
    marginLeft: 10,
    backgroundColor: "#007AFF",
    borderRadius: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
});

export default ChatScreen;
