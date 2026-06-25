import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Onboaring() {
  const router = useRouter();

  return (
    <SafeAreaView>
      <View>
        <Text>Welcome</Text>
        <Text>Welcome</Text>
        <Text>Welcome</Text>
        <Text>Welcome</Text>
        <Text>Welcome</Text>
        <Text>Welcome</Text>

        <Pressable
          style={styles.button}
          onPress={async () => {
            await AsyncStorage.removeItem("hasSeenOnboarding");
          }}
        >
          <Text style={styles.asyncStorageButtonText}>AsyncStorage 초기화</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => router.replace("/")}>
          <Text style={styles.asyncStorageButtonText}>홈으로</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 5,
  },

  asyncStorageButtonText: {
    color: "#fff",
  },
});
