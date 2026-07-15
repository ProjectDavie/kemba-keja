import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />

      <Stack.Screen name="(tenant)" />
      <Stack.Screen name="(agent)" />
      <Stack.Screen name="(landlord)" />
    </Stack>
  );
}