import * as SQLite from "expo-sqlite";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

// Open database using NEW Expo API
const db = SQLite.openDatabaseSync("medassist.db");

// Medication adherence type
interface AdherenceItem {
  id: number;
  medication: string;
  totalDoses: number;
  takenDoses: number;
  percentage: number;
}

export default function AdherenceScreen() {
  const [data, setData] = useState<AdherenceItem[]>([]);

  useEffect(() => {
    loadAdherenceData();
  }, []);

  const loadAdherenceData = async () => {
    try {
      // Create table (if not exists)
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS adherence (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          medication TEXT NOT NULL,
          totalDoses INTEGER,
          takenDoses INTEGER
        );
      `);

      // Fetch all adherence rows
      const rows = await db.getAllAsync(
        "SELECT id, medication, totalDoses, takenDoses FROM adherence"
      );

      // Format results
      const formatted = rows.map((row: any) => {
        const percent =
          row.totalDoses > 0 ? (row.takenDoses / row.totalDoses) * 100 : 0;

        return {
          id: row.id,
          medication: row.medication,
          totalDoses: row.totalDoses,
          takenDoses: row.takenDoses,
          percentage: percent,
        };
      });

      setData(formatted);
    } catch (error) {
      console.log("Error loading adherence: ", error);
    }
  };

  const renderItem = ({ item }: { item: AdherenceItem }) => (
    <View style={styles.card}>
      <Text style={styles.medName}>{item.medication}</Text>

      <Text style={styles.text}>
        Doses Taken: {item.takenDoses} / {item.totalDoses}
      </Text>

      <Text style={styles.percent}>
        {item.percentage.toFixed(1)}% adherence
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Adherence</Text>

      {data.length === 0 ? (
        <Text style={{ textAlign: "center", color: "#777", marginTop: 30 }}>
          No adherence data available yet.
        </Text>
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    marginTop:20,
    textAlign: 'center'
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  medName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
  percent: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "700",
    color: "#0066CC",
  },
});
