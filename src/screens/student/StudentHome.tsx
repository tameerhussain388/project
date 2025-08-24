import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Carousel from "react-native-reanimated-carousel";
import { MotiView } from "moti";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2; // padding + spacing for 2 cards per row'

const StudentHome = ({ navigation }: any) => {
  const [userName, setUserName] = useState("");
  const [search, setSearch] = useState("");
  const [crashCourses, setCrashCourses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  useEffect(() => {
    const uid = auth().currentUser?.uid;
    if (uid) {
      firestore()
        .collection("users")
        .doc(uid)
        .get()
        .then((doc) => {
          if (doc.exists) setUserName(doc.data()?.email?.split("@")[0]);
        });
    }

    const unsubscribeCrash = firestore()
      .collection("crashCourses")
      .onSnapshot((snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setCrashCourses(list);
      });

    const unsubscribeSubjects = firestore()
      .collection("subjects")
      .onSnapshot((snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setSubjects(list);
      });

    return () => {
      unsubscribeCrash();
      unsubscribeSubjects();
    };
  }, []);

  const filteredCrash = crashCourses.filter((c) =>
    (c.title || "").toLowerCase().includes(search.toLowerCase())
  );
  const filteredSubjects = subjects.filter((s) =>
    s.name?.toLowerCase().includes(search.toLowerCase())
  );

  const getYouTubeVideoId = (url: string) => {
    const regExp =
      /^.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[1].length === 11 ? match[1] : null;
  };

  const renderCrashCourse = ({ item }: any) => {
    const videoId = getYouTubeVideoId(item.url);
    const thumbnail = videoId
      ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      : "https://via.placeholder.com/150";

    return (
      <TouchableOpacity
        style={styles.crashCard}
        activeOpacity={0.9}
        onPress={() =>
          navigation.navigate("CrashCourseVideo", {
            url: item.url,
            title: item.title,
            description:item.description
          })
        }
      >
        <Image source={{ uri: thumbnail }} style={styles.crashImage} />
        <View style={styles.crashContent}>
          <Text style={styles.crashTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.crashDesc} numberOfLines={2}>
            {item.description}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };


const renderSubject = ({ item }: any) => (
  <MotiView
    from={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ type: "timing", duration: 500 }}
    style={{ marginBottom: 16 }}
  >
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() =>
          navigation.navigate("SubjectDetailsStudent", { subjectId: item?.id })
        }
      style={styles.subjectCard}
    >
      <View style={styles.subjectIcon}>
        <Text style={styles.iconText}>
          {item.name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <Text style={styles.subjectTitle}>{item.name}</Text>
    </TouchableOpacity>
  </MotiView>
);


  return (
    <View style={styles.container}>
      {/* Header */}
      <MotiView
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600 }}
        style={styles.headerCard}
      >
        <Text style={styles.greeting}>Hi, {userName || "Student"} 👋</Text>
        <Text style={styles.subGreeting}>Ready to start learning today?</Text>
      </MotiView>

      {/* Search */}
      <MotiView
        from={{ opacity: 0, translateY: -10 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 500, delay: 200 }}
      >
        <TextInput
          style={styles.search}
          placeholder="🔍 Search subjects or crash courses"
          value={search}
          onChangeText={setSearch}
        />
      </MotiView>

      {/* Crash Courses */}
      <Text style={styles.sectionTitle}>🚀 Crash Courses</Text>
      {filteredCrash.length > 0 ? (
        <Carousel
          loop
          width={width}
          height={200}
          autoPlay
          
          autoPlayInterval={3000}
          data={filteredCrash}
          renderItem={renderCrashCourse}
          mode="parallax"
        />
      ) : (
        <Text style={{ textAlign: "center", color: "#666" }}>
          No crash courses found
        </Text>
      )}

      {/* Subjects */}
      <Text style={styles.sectionTitle}>📘 Subjects</Text>
      <FlatList
        data={filteredSubjects}
        renderItem={renderSubject}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between",paddingHorizontal:5 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },

  headerCard: {
    backgroundColor: "#4A90E2",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  greeting: { fontSize: 22, fontWeight: "700", color: "#fff" },
  subGreeting: { fontSize: 14, color: "#eaf0f7", marginTop: 4 },

  search: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 12,
    marginBottom: 18,
    fontSize: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 10,
    color: "#333",
  },

  crashCard: {
    width: width * 0.99,
    borderRadius: 14,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    overflow: "hidden",
    alignSelf: "center",
  },
  crashImage: { width: "100%", height: 120, borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  crashContent: { padding: 10 },
  crashTitle: { fontSize: 16, fontWeight: "700", color: "#222" },
  crashDesc: { fontSize: 13, color: "#666", marginTop: 4 },

//   subjectCard: {
//     flex: 1,
//     padding: 18,
//     backgroundColor: "#f9f9f9",
//     borderRadius: 12,
//     marginBottom: 14,
//     marginHorizontal: 4,
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.06,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   subjectTitle: { fontSize: 15, fontWeight: "600", color: "#333" },
   subjectCard: {
    width: CARD_WIDTH,
    height: 130,
    borderRadius: 16,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff", // solid card color
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  },
  subjectIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#e8f0fe", // soft accent background
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  iconText: { fontSize: 20, fontWeight: "bold", color: "#3B82F6" },
  subjectTitle: { fontSize: 16, fontWeight: "600", color: "#333" },
});

export default StudentHome;