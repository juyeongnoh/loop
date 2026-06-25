import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={{ width: 46, height: 32 }}
        />
      </View>
      <Text style={styles.text}>
        Edit src/app/index.tsx to edit this screen.ㅋㅋ
      </Text>

      <Pressable
        onPress={async () => {
          await AsyncStorage.removeItem("hasSeenOnboarding");
        }}
      >
        <Text style={styles.text}>async storage 초기화</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  text: {
    color: "#fff",
  },
});
