import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import firestore from "@react-native-firebase/firestore";
import { MotiView } from "moti";

const { width } = Dimensions.get("window");

const SubjectDetailsStudent = ({ route, navigation }: any) => {
  const { subjectId } = route.params;
  const [topics, setTopics] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("subjects")
      .doc(subjectId)
      .collection("topics")
      .onSnapshot((snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setTopics(list);
      });

    return () => unsubscribe();
  }, [subjectId]);

  const getYoutubeThumbnail = (url: string) => {
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match
      ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
      : "https://via.placeholder.com/150"; // fallback thumbnail
  };

  const renderTopic = ({ item, index }: any) => (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        delay: index * 150,
        type: "timing",
        duration: 500,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.topicCard}
        onPress={() =>
          navigation.navigate("CrashCourseVideo", {
            url: item.url,
            title: item.title,
            description:item.description
          })
        }
      >
        <Image
          source={{ uri: getYoutubeThumbnail(item.url) }}
          style={styles.topicImage}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.topicTitle}>{item.title}</Text>
          <Text style={styles.topicSubtitle} numberOfLines={1}>
            {item.description || "Tap to watch this lesson"}
          </Text>
        </View>
      </TouchableOpacity>
    </MotiView>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📚 Topics</Text>
      <FlatList
        data={topics}
        renderItem={renderTopic}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#222",
  },
  topicCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#fff",
    marginBottom: 14,

    // Shadow for iOS
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,

    // Shadow for Android
    elevation: 4,
  },
  topicImage: {
    width: width * 0.25,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  topicSubtitle: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
});

export default SubjectDetailsStudent;
