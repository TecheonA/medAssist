import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#0A84FF",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: { backgroundColor: "#fff", height: 70, paddingBottom: 8 },
      }}
    >
      {/* Home / Dashboard */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Medications */}
      <Tabs.Screen
        name="medicationList"
        options={{
          title: "Medications",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="medkit-outline" color={color} size={size} />
          ),
        }}
      />
      
      <Tabs.Screen
  name="adherence"
  options={{
    title: "Adherence",
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="stats-chart" size={size} color={color} />
    ),
  }}
/>


      {/* Profile / Settings */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
