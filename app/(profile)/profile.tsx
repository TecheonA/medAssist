
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { getProfile, saveProfile } from "@/store/profile";
import { useEffect } from "react";

export default function Profile () {
  const [editing, setEditing] = useState(false);
  const router = useRouter();



  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    avatar: null as string | null,
  });

useEffect(() => {
  loadProfile();
}, []);

const loadProfile = async () => {
  const profile = await getProfile();

  if (!profile) return;

  setUser((prev) => ({
    ...prev,
    name: profile.name ?? "User",
    avatar: profile.avatar ?? null,
  }));
};

const pickAvatar = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });

  if (!result.canceled) {
    updateField("avatar", result.assets[0].uri);
  }
};


  const updateField = (key:any, value:any) => {
    setUser(prev => ({ ...prev, [key]: value }));
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F5F6FA" }}>
      
      {/* HEADER */}
      <View style={{ backgroundColor: "#4A90E2", paddingVertical: 40, alignItems: "center" }}>
       <TouchableOpacity onPress={editing ? pickAvatar : undefined}>
         <Image
           source={
             user.avatar
               ? { uri: user.avatar }
               : require("@/assets/images/profilepic.jpg")
           }
           style={{
             width: 130,
             height: 130,
             borderRadius: 65,
             borderWidth: 4,
             borderColor: "white",
           }}
         />
       </TouchableOpacity>


        {editing ? (
          <TextInput
            value={user.name}
            onChangeText={(t) => updateField("name", t)}
            style={{
              fontSize: 26,
              fontWeight: "700",
              color: "white",
              marginTop: 15,
              backgroundColor: "rgba(255,255,255,0.2)",
              paddingHorizontal: 15,
              paddingVertical: 8,
              borderRadius: 8,
            }}
          />
        ) : (
          <Text style={{ fontSize: 26, fontWeight: "700", color: "white", marginTop: 15 }}>
            {user.name}
          </Text>
        )}

        <Text style={{ color: "white", opacity: 0.8, marginTop: 5 }}>{user.email}</Text>
      </View>

      {/* USER INFO */}
      <View style={{ padding: 20 }}>

        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 10 }}>User Information</Text>

        {/* Email */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Email</Text>
          {editing ? (
            <TextInput
              value={user.email}
              onChangeText={(t) => updateField("email", t)}
              style={styles.input}
            />
          ) : (
            <Text style={styles.value}>{user.email}</Text>
          )}
        </View>

        {/* Phone */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Phone</Text>
          {editing ? (
            <TextInput
              value={user.phone}
              onChangeText={(t) => updateField("phone", t)}
              style={styles.input}
            />
          ) : (
            <Text style={styles.value}>{user.phone}</Text>
          )}
        </View>

        {/* Bio */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Bio</Text>
          {editing ? (
            <TextInput
              value={user.bio}
              onChangeText={(t) => updateField("bio", t)}
              multiline
              style={[styles.input, { height: 80 }]}
            />
          ) : (
            <Text style={styles.value}>{user.bio}</Text>
          )}
        </View>

        {/* ACTION BUTTON */}
        <TouchableOpacity
          onPress={async () => {
            if (editing) {
              await saveProfile({
                name: user.name,
                avatar: user.avatar,
              });
            }
            setEditing(!editing);
          }}

          style={{
            backgroundColor: editing ? "#2ECC71" : "#4A90E2",
            padding: 15,
            borderRadius: 10,
            marginTop: 20,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>
            {editing ? "Save Changes" : "Edit Profile"}
          </Text>
        </TouchableOpacity>

        {/* SECTIONS */}
        <Text style={{ fontSize: 20, fontWeight: "700", marginTop: 30, marginBottom: 10 }}>
          Settings
        </Text>

        <TouchableOpacity style={styles.sectionItem}>
          <Text style={styles.sectionText}>Privacy Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.sectionItem}>
          <Text style={styles.sectionText}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={()=>router.push('../(auth)/login')} style={[styles.sectionItem, { borderColor: "#E74C3C" }]}>
          <Text style={[styles.sectionText, { color: "#E74C3C" }]}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = {
  fieldContainer: {
    marginBottom: 15,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    elevation: 1,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 3,
  },
  value: {
    fontSize: 16,
    color: "#222",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: "white",
  },
  sectionItem: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: "#333",
  },
};
