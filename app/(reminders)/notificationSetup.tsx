import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function NotificationSetup() {
  const router = useRouter();

  const requestPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status === "granted") {
      router.replace("/(tabs)/dashboard");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 20 }}>
        Enable Medication Reminders
      </Text>
      <Text style={{ color: "#555", marginBottom: 30 }}>
        MedAssist will remind you when it’s time to take your medication.
      </Text>
      <Button title="Enable Notifications" onPress={requestPermission} />
    </View>
  );
}
