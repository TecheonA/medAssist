import { db } from "@/store/database";
import { scheduleDailyReminderAtTime } from "@/store/reminder";
import { generateTodayDoses } from "@/store/medications";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
  ActivityIndicator,
} from "react-native";

export default function AddMedication() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [days, setDays] = useState("");
  const [times, setTimes] = useState<Date[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const formatTime = (d: Date) =>
    `${d.getHours().toString().padStart(2, "0")}:${d
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  const handleSave = async () => {
    if (saving) return;

    if (!name.trim() || !days) {
      Alert.alert("Error", "Name and duration are required");
      return;
    }

    if (times.length === 0) {
      Alert.alert("Error", "Please add at least one reminder time");
      return;
    }

    const duration = parseInt(days, 10);
    if (isNaN(duration) || duration <= 0) {
      Alert.alert("Error", "Invalid duration");
      return;
    }

    setSaving(true);

    try {
      const start = new Date();
      const end = new Date();
      end.setDate(start.getDate() + duration - 1);

      // 🔹 Remove duplicate times
      const timesFormatted = Array.from(
        new Set(times.map(formatTime))
      );

      const notificationIds: string[] = [];

      // 1️⃣ Save medication
      const result = await db.runAsync(
        `
        INSERT INTO medications
          (name, dose, times, startDate, endDate, notificationIds)
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
          name.trim(),
          dose.trim(),
          JSON.stringify(timesFormatted),
          start.toISOString().split("T")[0],
          end.toISOString().split("T")[0],
          JSON.stringify([]),
        ]
      );

      // 2️⃣ Generate today's doses
      await generateTodayDoses();

      // 3️⃣ Schedule notifications (kept as-is)
      for (const t of timesFormatted) {
        const [hour, minute] = t.split(":").map(Number);
        if (Number.isNaN(hour) || Number.isNaN(minute)) continue;

        const id = await scheduleDailyReminderAtTime(
          hour,
          minute,
          "Medication Reminder",
          `Take ${name}`
        );

        notificationIds.push(id);
      }

      // 4️⃣ Save notification IDs
      await db.runAsync(
        `UPDATE medications SET notificationIds = ? WHERE id = ?`,
        [JSON.stringify(notificationIds), result.lastInsertRowId]
      );

      router.back();
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Failed to save medication");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="e.g. Paracetamol"
      />

      <Text style={{ marginTop: 10 }}>Dose</Text>
      <TextInput
        value={dose}
        onChangeText={setDose}
        placeholder="e.g. 500mg"
      />

      <Text style={{ marginTop: 10 }}>Duration (days)</Text>
      <TextInput
        value={days}
        onChangeText={setDays}
        keyboardType="number-pad"
        placeholder="e.g. 5"
      />

      <Text style={{ marginTop: 20 }}>Reminder Times</Text>

      {times.length === 0 && (
        <Text style={{ color: "#777", marginTop: 6 }}>
          No times added yet
        </Text>
      )}

      {times.map((t, i) => (
        <View
          key={i}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 8,
          }}
        >
          <TouchableOpacity onPress={() => setActiveIndex(i)}>
            <Text>{formatTime(t)}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              setTimes(times.filter((_, idx) => idx !== i))
            }
          >
            <Text style={{ color: "red" }}>✕</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity
        style={{ marginTop: 12, marginBottom:10 }}
        onPress={() => setTimes([...times, new Date()])}
      >
        <Text style={{ color: "#0A84FF" }}>+ Add time</Text>
      </TouchableOpacity>

      {activeIndex !== null && (
        <DateTimePicker
          value={times[activeIndex]}
          mode="time"
          is24Hour
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_, d) => {
            if (d) {
              const copy = [...times];
              copy[activeIndex] = d;
              setTimes(copy);
            }
            setActiveIndex(null);
          }}
        />
      )}

      <TouchableOpacity
        onPress={handleSave}
        disabled={saving}
        style={{
          backgroundColor: saving ? "#999" : "#0A84FF",
          padding: 16,
          marginTop: 28,
          borderRadius: 24,
        }}
      >
        {saving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={{ color: "white", textAlign: "center" }}>
            Save Medication
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
