import {generateTodayDoses,getTodayMedications,markMedicationAsTaken,Medication,
} from "@/store/medications";

import { useAuthStore } from "@/store/useAuthStore";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "expo-router";
import {Copilot, CopilotStep} from "react-native-copilot"



export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [todayMeds, setTodayMeds] = useState<Medication[]>([]);

  const loadMedications = async () => {
    await generateTodayDoses(); // 🔥 critical
    const meds = await getTodayMedications();
    setTodayMeds(meds);
  };

  useFocusEffect(
    useCallback(() => {
      loadMedications();
    }, [])
  );

  const renderMed = ({ item }: { item: Medication }) => (
    <View
      style={{
        backgroundColor: "#5c6c9fff",
        padding: 16,
        borderRadius: 12,
        marginVertical: 8,
        elevation: 2,
      }}
    >
      <Text style={{ fontWeight: "700", fontSize: 16 }}>{item.name}</Text>
      <Text>Dose: {item.dose}</Text>
      <Text>Time: {item.time}</Text>

      <TouchableOpacity
        disabled={item.taken === 1}
        onPress={async () => {
          await markMedicationAsTaken(item.doseId);
          loadMedications();
        }}
        style={{
          marginTop: 10,
          padding: 12,
          backgroundColor: item.taken === 1 ? "#A0A0A0" : "#0A84FF",
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "600" }}>
          {item.taken === 1 ? "Taken ✓" : "Mark as Taken"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#ededecf6", padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: "800", marginTop: 20 }}>
        Hello, {user?.email?.split("@")[0]}
      </Text>

      <View style={{ flexDirection: "row", gap: 12, marginVertical: 20 }}>
        <TouchableOpacity
          onPress={() => router.push("/addMedication")}
          style={{
            backgroundColor: "#0A84FF",
            padding: 16,
            borderRadius: 12,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Ionicons name="add-circle-outline" size={22} color="#fff" />
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            Add Medication
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/medicationList")}
          style={{
            backgroundColor: "#fff",
            padding: 16,
            borderRadius: 12,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Ionicons name="list-outline" size={22} color="#0A84FF" />
          <Text style={{ color: "#0A84FF", fontWeight: "600" }}>
            All Meds
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 10 }}>
        Today’s Schedule
      </Text>

      {todayMeds.length === 0 ? (
        <Text style={{ color: "#777" }}>
          No medications scheduled today.
        </Text>
      ) : (
        <FlatList
          data={todayMeds}
          renderItem={renderMed}
          keyExtractor={(item) => item.doseId.toString()}
        />
      )}
    </View>
  );
}
