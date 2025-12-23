import { getTodayReminders, Reminder } from "@/database/reminders";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

export default function TodaySchedule() {
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    getTodayReminders().then(setReminders);
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 15 }}>
        Today’s Reminders
      </Text>

      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ fontWeight: "700" }}>{item.title}</Text>
            <Text>{item.body}</Text>
            <Text style={{ color: "#666" }}>⏰ {item.time}</Text>
          </View>
        )}
      />
    </View>
  );
}
