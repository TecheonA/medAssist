import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { getMedicationHistory } from "@/store/medications";
import {getMedicationHistoryWithTimes} from "@/store/medications";


export default function MedicationHistory() {
const router = useRouter();
const [history, setHistory] = useState<any[]>([]);


useEffect(() => {
loadHistory();
}, []);


const loadHistory = async () => {
  const rows = await getMedicationHistoryWithTimes();
  setHistory(rows);
};

return (
<View style={{ flex: 1, padding: 20, backgroundColor: "#F5F8FF" }}>
<Text style={{ fontSize: 24, fontWeight: "800", marginBottom: 16 }}>
Medication History
</Text>


{history.length === 0 ? (
<Text style={{ color: "#777" }}>
No medication history yet.
</Text>
) : (
<FlatList
data={history}
keyExtractor={(item) => item.id.toString()}
renderItem={({ item }) => (
<View
style={{
backgroundColor: "#fff",
padding: 16,
borderRadius: 12,
marginBottom: 12,
opacity: 0.7,
}}
>
<Text style={{ fontSize: 16, fontWeight: "700" }}>
{item.name}
</Text>
<Text>Dose: {item.dose}</Text>
<Text style={{ color: "#777", marginTop: 4 }}>
  Taken on {item.takenDate} at {item.takenTime}
</Text>

</View>
)}
/>
)}


<TouchableOpacity
onPress={() => router.back()}
style={{ marginTop: 20 }}
>
<Text style={{ color: "#0A84FF", fontWeight: "600" }}>
← Back
</Text>
</TouchableOpacity>
</View>
);
}