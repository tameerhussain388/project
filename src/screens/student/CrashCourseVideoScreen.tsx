// import React from "react";
// import { View, StyleSheet } from "react-native";
// import { WebView } from "react-native-webview";

// const CrashCourseVideoScreen = ({ route }: any) => {
//   const { url } = route.params;

//   return (
//     <View style={styles.container}>
//       <WebView source={{ uri: url }} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1 },
// });

// export default CrashCourseVideoScreen;

import React, { useState, useCallback, useRef } from "react";
import { View, StyleSheet, Text, ScrollView, Dimensions } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";

const { width } = Dimensions.get("window");

const CrashCourseVideoScreen = ({ route }: any) => {
  const { url, description } = route.params;
  const [playing, setPlaying] = useState(false);

  // Extract YouTube Video ID from URL
  const getVideoId = (ytUrl: string) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = ytUrl.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getVideoId(url);

  const onStateChange = useCallback((state: string) => {
    if (state === "ended") {
      setPlaying(false);
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* Video Player */}
      <YoutubePlayer
        height={220}
        width={width}
        play={playing}
        videoId={videoId || ""}
        onChangeState={onStateChange}
      />

      {/* Bottom Section with Description */}
      <ScrollView style={styles.bottomContainer}>
        <Text style={styles.heading}>📖 Topic Description</Text>
        <Text style={styles.description}>{description}</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  bottomContainer: { flex: 1, padding: 16 },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222",
  },
  description: { fontSize: 16, lineHeight: 22, color: "#555" },
});

export default CrashCourseVideoScreen;
