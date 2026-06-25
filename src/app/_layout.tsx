import { colors } from "@/styles/tokens";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Tabs, useRouter } from "expo-router";
import { Calendar, ChartNoAxesColumn, UserRound } from "lucide-react-native";
import { useEffect } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const router = useRouter();

  const checkOnboardingStatus = async () => {
    const hasSeenOnboarding = await AsyncStorage.getItem("hasSeenOnboarding");
    if (hasSeenOnboarding !== "true") {
      router.replace("/onboarding");
      await AsyncStorage.setItem("hasSeenOnboarding", "true");
    }
  };

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Tabs
          screenOptions={{
            sceneStyle: { backgroundColor: colors.background },
            tabBarStyle: {
              backgroundColor: colors.background,
              borderTopColor: "#1E1E1E",
              borderTopWidth: 1,
            },
            tabBarIconStyle: {
              marginBottom: 4,
            },
            tabBarLabelStyle: {
              fontSize: 10,
            },
            tabBarActiveTintColor: colors.lime,
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "오늘",
              tabBarIcon: ({ color, size }) => (
                <Calendar size={size} color={color} />
              ),
              headerShown: false,
            }}
          />
          <Tabs.Screen
            name="statistics"
            options={{
              title: "통계",
              tabBarIcon: ({ color, size }) => (
                <ChartNoAxesColumn size={size} color={color} />
              ),
              headerShown: false,
            }}
          />
          <Tabs.Screen
            name="my"
            options={{
              title: "MY",
              tabBarIcon: ({ color, size }) => (
                <UserRound size={size} color={color} />
              ),
              headerShown: false,
            }}
          />
          <Tabs.Screen name="onboarding" options={{ href: null }} />
        </Tabs>
      </View>
    </SafeAreaProvider>
  );
}
