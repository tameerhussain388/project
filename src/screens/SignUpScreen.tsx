import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
} from "react-native";
import auth from "@react-native-firebase/auth";
import firestore from "@react-native-firebase/firestore";
import { MotiView } from "moti";

const SignupScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "student">("student");
  const [loading, setLoading] = useState(false);

  // Modal state for admin code
  const [modalVisible, setModalVisible] = useState(false);
  const [adminCode, setAdminCode] = useState("");

  const handleSignup = async () => {
    if (!email || !password) {
      return Alert.alert("Error", "Please enter both email and password");
    }

    // If the role is admin, show the modal for secret code
    if (role === "admin") {
      setModalVisible(true);
    } else {
      await signupUser();
    }
  };

  const verifyAdminCodeAndSignup = async () => {
    if (adminCode !== "2723") {
      return Alert.alert("Error", "Incorrect secret code!");
    }
    setModalVisible(false);
    await signupUser();
  };

  const signupUser = async () => {
    setLoading(true);
    try {
      const userCred = await auth().createUserWithEmailAndPassword(
        email,
        password
      );
      const uid = userCred.user.uid;

      await firestore().collection("users").doc(uid).set({
        email,
        role,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert("Success", "Account created successfully!");
      setLoading(false);

      navigation.replace(role === "admin" ? "AdminHome" : "StudentHome");
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Signup Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <MotiView
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 700 }}
      >
        <Text style={styles.title}>Create Account</Text>
      </MotiView>

      {/* Inputs */}
      <MotiView
        from={{ opacity: 0, translateY: 30 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600, delay: 200 }}
        style={styles.card}
      >
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
      </MotiView>

      {/* Role Selection */}
      <MotiView
        from={{ opacity: 0, translateY: 30 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600, delay: 400 }}
        style={styles.roleContainer}
      >
        <TouchableOpacity
          style={[styles.roleButton, role === "student" && styles.roleSelected]}
          onPress={() => setRole("student")}
        >
          <Text
            style={[
              styles.roleText,
              role === "student" && styles.roleTextSelected,
            ]}
          >
            Student
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleButton, role === "admin" && styles.roleSelected]}
          onPress={() => setRole("admin")}
        >
          <Text
            style={[
              styles.roleText,
              role === "admin" && styles.roleTextSelected,
            ]}
          >
            Admin
          </Text>
        </TouchableOpacity>
      </MotiView>

      {/* Signup Button */}
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "timing", duration: 600, delay: 600 }}
      >
        {loading ? (
          <ActivityIndicator size={"large"} color="#34C759" />
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        )}
      </MotiView>

      {/* Signin Link */}
      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 800 }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Signin")}>
          <Text style={styles.link}>Already have an account? Sign In</Text>
        </TouchableOpacity>
      </MotiView>

      {/* Admin Code Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#000000aa",
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 12,
              width: "80%",
            }}
          >
            <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
              Enter Admin Secret Code
            </Text>
            <TextInput
              placeholder="Secret Code"
              value={adminCode}
              onChangeText={setAdminCode}
              secureTextEntry
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 10,
                borderRadius: 8,
                marginBottom: 15,
              }}
            />
            <TouchableOpacity
              onPress={verifyAdminCodeAndSignup}
              style={{
                backgroundColor: "#34C759",
                padding: 12,
                borderRadius: 8,
                marginBottom: 10,
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Verify & Sign Up
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={{ padding: 10 }}
            >
              <Text style={{ textAlign: "center", color: "red" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f9f9f9" },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#222",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  input: {
    backgroundColor: "#f1f1f1",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 10,
    shadowColor: "#34C759",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 16 },
  link: { color: "#34C759", textAlign: "center", marginTop: 20, fontWeight: "600" },
  roleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  roleButton: {
    borderWidth: 1,
    borderColor: "#34C759",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 5,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  roleSelected: {
    backgroundColor: "#34C759",
  },
  roleText: { color: "#444", fontWeight: "bold", fontSize: 14 },
  roleTextSelected: { color: "#fff" },
});

export default SignupScreen;
