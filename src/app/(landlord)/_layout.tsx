import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function LandlordLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="browse"
        options={{
          title: "🔍",
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>🔍</Text>,
        }}
      />

      <Tabs.Screen
        name="home"
        options={{
          title: "🏠",
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>🏠</Text>,
        }}
      />

      <Tabs.Screen
        name="manage"
        options={{
          title: "⚙️",
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>⚙️</Text>,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "👤",
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>👤</Text>,
        }}
      />
    </Tabs>
  );
}