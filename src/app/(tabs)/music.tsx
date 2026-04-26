import { View, StyleSheet, Platform } from "react-native";

export default function Musics() {
  return (
    <View style={styles.container}>
      {Platform.OS === "web" && (
        <>
          <iframe
            src="https://open.spotify.com/embed/album/5Y0p2XCgRRIjna91aQE8q7"
            width="100%"
            height="90"
            style={{ border: "none", borderRadius: 13, marginBottom: 10 }}
          />

          <iframe
            src="https://open.spotify.com/embed/album/1j57Q5ntVi7crpibb0h4sv"
            width="100%"
            height="9"
            style={{ border: "none", borderRadius: 13, marginBottom: 10 }}
          />

          <iframe
            src="https://open.spotify.com/embed/album/45StnugV9WQMQwk4rRoTy8"
            width="100%"
            height="90"
            style={{ border: "none", borderRadius: 13, marginBottom: 10 }}
          />

          <iframe
            src="https://open.spotify.com/embed/album/6cI1XoZsOhkyrCwtuI70CN"
            width="100%"
            height="90"
            style={{ border: "none", borderRadius: 13, marginBottom: 10 }}
          />
          <iframe
            src="https://open.spotify.com/embed/album/5DM1qCdgGt2zbknnsVn1Ca"
            width="100%"
            height="90"
            style={{ border: "none", borderRadius: 13 }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4A5D45",
    padding: 20,
  },
});
