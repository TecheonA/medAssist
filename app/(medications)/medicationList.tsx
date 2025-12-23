import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getActiveMedications } from "@/store/medications";
import {Copilot, CopilotStep} from "react-native-copilot"

export default function MedicationList() {
  const router = useRouter();
  const [meds, setMeds] = useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const rows = await getActiveMedications();
    setMeds(rows);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {/* 🔹 Header actions */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: "700", marginTop:18 }}>
          Active Medications
        </Text>
         <CopilotStep
                   text="Tap here to view your medication history"
                   order={2}
                   name="history"
                 >
        <TouchableOpacity
          onPress={() => router.push("/(medications)/medicationHistory")}
        >
          <Text style={{ color: "#0A84FF", fontWeight: "700", marginTop:23 }}>
            History
          </Text>
        </TouchableOpacity>
        </CopilotStep>
      </View>

      {/* 🔹 Medication list */}
      <FlatList
        data={meds}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={{ color: "#777" }}>
            No active medications
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(medications)/editMedication",
                params: { id: item.id },
              })
            }
            style={{
              padding: 16,
              borderRadius: 12,
              backgroundColor: "#fff",
              marginBottom: 12,
            }}
          >
            <Text style={{ fontWeight: "700", fontSize: 16 }}>
              {item.name}
            </Text>
            <Text style={{ color: "#555" }}>
              Dose: {item.dose}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
