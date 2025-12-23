import { db } from "@/store/database";
import { canEditMedication } from "@/store/medications";   // ✅ ADD
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native"; // ✅ ADD Alert

export default function EditMedication() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [name, setName] = useState("");
  const [dose, setDose] = useState("");

  const updateMedication = async () => {
    const allowed = await canEditMedication(Number(id));

    if (!allowed) {
      Alert.alert(
        "Editing Disabled",
        "This medication can no longer be edited because its reminder time has passed or it has already been taken."
      );
      return;
    }

    // ✅ ACTUAL UPDATE
    await db.runAsync(
      `UPDATE medications SET name = ?, dose = ? WHERE id = ?`,
      [name, dose, Number(id)]
    );

    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Edit Medication</Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ color: "black" }}
      />

      <TextInput
        placeholder="Dose"
        value={dose}
        onChangeText={setDose}
      />

      <TouchableOpacity onPress={updateMedication}>
        <Text>Update</Text>
      </TouchableOpacity>
    </View>
  );
}
