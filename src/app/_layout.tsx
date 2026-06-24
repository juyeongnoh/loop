import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    // <SafeAreaView>
    <Stack>
      <Stack.Screen name="onboaring" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ headerShown: true }} />
    </Stack>
    // </SafeAreaView>
  );
}
