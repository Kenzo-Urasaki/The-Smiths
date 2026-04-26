import { Text, View, StyleSheet, Image } from "react-native";
import { useFonts } from "expo-font";

export default function Index() {
  const [loaded] = useFonts({
    Montserrat: require("../../assets/fonts/Montserrat-Regular.ttf"),
    MontserratBold: require("../../assets/fonts/Montserrat-Bold.ttf"),
  });

  if (!loaded) return null;

  return (
<View style={styles.screen}>
  <Text style={styles.title}></Text>
  <View style={styles.centerBox}>
    <Image
      source={require("../../assets/image/smiths.jpg")}
      style={styles.image}
    />
  </View>
</View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#4A5D45",
    alignItems: "center",
    justifyContent: "flex-start",
  },

  title: {
    marginTop: 60,
    fontSize: 28,
    color: "#000",
    fontFamily: "Montserrat",
  },

  centerBox: {
    width: 300,
    height: 300,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.73)",
    boxShadow: "1px 1px 10px rgb(0, 80, 7)",
  },
  image: { width: "100%", height: "100%" },
});
