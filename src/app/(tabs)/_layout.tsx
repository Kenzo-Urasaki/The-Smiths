import { Tabs } from "expo-router";
import {Text} from "react-native";
import {useFonts} from "expo-font";

export default function RootLayout(){
    const [loaded] = useFonts({
    Montserrat: require("../../assets/fonts/Montserrat-Regular.ttf"),
    MontserratBold: require("../../assets/fonts/Montserrat-Bold.ttf"),
  });

  if (!loaded) return null;
    return(
        <Tabs
        screenOptions={{
            headerStyle:{backgroundColor:"#4A5D45"},
            headerTitleAlign: "center",
            headerTitleStyle:{fontSize: 30, fontFamily:"Montserat"},
            tabBarStyle: {
                backgroundColor: 'trasnparent',
                borderTopWidth:0,
                elevation:0,
                shadowOpacity:0,
                height:70,
                paddingBottom:12,
                position:"absolute"
            },
            tabBarActiveTintColor: '1e90ff',
            tabBarInactiveTintColor: 'a0a0a0',
            tabBarShowLabel: true,
        }}
        >
          <Tabs.Screen
        name="index"
        options={{
          title: "THE SMITHS",
          tabBarIcon: () => <Text style={{ fontSize: 28}}>🏠︎</Text>,
        }}
      />

          <Tabs.Screen
        name="music"
        options={{
          title: "MUSICS",
          tabBarIcon: () => <Text style={{ fontSize: 28}}>♫</Text>,
        }}
      />
    </Tabs>
    )
}