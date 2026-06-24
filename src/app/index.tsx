import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  const checkOnboardingStatus = async () => {
    const hasSeenOnboarding = await AsyncStorage.getItem("hasSeenOnboarding");
    if (hasSeenOnboarding === "false") {
      router.replace("/onboaring");
      await AsyncStorage.setItem("hasSeenOnboarding", "true");
    }
  };

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  return (
    <View>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
