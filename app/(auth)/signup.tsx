import { styles } from "@/hooks/useAuth";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ActivityIndicator, Alert, ImageBackground, Pressable, Text, TextInput, View } from "react-native";
import { auth } from "../../config/firebaseConfig"; // adjust path

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from 'react';

 

const COLORS = {
  primary: '#5085d4ff',
  white: '#ffffff',
};

export default function Signup ()  {
  const [loading, setLoading] = useState(false);
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
 const [passwordVisible, setPasswordVisible] = useState(false);

const router = useRouter();
const handleSignup = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Email and password are required");
    return;
  }

  setLoading(true);

  try {
    await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    Alert.alert("Success", "Account created!");
    router.replace("/login");
  } catch (error:any) {
    Alert.alert("Signup Error", error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <ImageBackground
    source={require('@/assets/images/backview.jpg')}
    style={{flex:1, }}
    resizeMode="cover"
    >
    <View style={styles.overlay} >
      <View style={styles.BackView}>
            <LinearGradient colors={['#5085d4ff','#ffffff']}
            style={styles.topCurve} >
              <Text style={{textAlign:'center', fontSize:20, fontWeight:'bold', marginTop:40,
               color:'#191414ff'}}>Create Account</Text>
            </LinearGradient>
            <Text style={{marginLeft:22, marginBottom:-10}}>Email</Text>
  <TextInput
  placeholder="Input your Email"
  placeholderTextColor="#b6b3b3ff"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  autoCapitalize="none"
  autoCorrect={false}
  style={[styles.signup, { color: "#000" }]}   // ★ FIXED
/>
    <Text style={{marginLeft:22, marginBottom:-10, marginTop:5}}>Password</Text>
    <View  >
   <TextInput
  placeholder="Input your Password"
  placeholderTextColor="#b6b3b3ff"
  value={password}
  onChangeText={setPassword}
  secureTextEntry={!passwordVisible}
  autoCapitalize="none"
  autoCorrect={false}
  style={[styles.signup, { color: "#000", paddingRight:45 }]}
/>
<Pressable
    onPress={() => setPasswordVisible(!passwordVisible)}
    style={styles.eyeIcon}
  >
    <Ionicons
      name={passwordVisible ? 'eye-off' : 'eye'}
      size={22}
      color="#5085d4ff"
    />
  </Pressable>
</View>
    <Pressable
  disabled={loading}
  style={{
    backgroundColor: loading ? "#9bb6e3" : "#5085d4ff",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 13,
    margin: 10,
    marginHorizontal: 20,
    flexDirection: "row",
  }}
  onPress={handleSignup}
>
  {loading ? (
    <ActivityIndicator color="#fff" />
  ) : (
    <Text style={{ color: "#fff", fontWeight: "bold" }}>
      Sign Up
    </Text>
  )}
</Pressable>

    <Text
    style={{textAlign:'center', marginTop:5, color:'#191414ff'}}
    >Already have an account? <Text onPress={() => router.push('/login')} style={{color: COLORS.primary}}>Sign In</Text>
        </Text>
        
    <LinearGradient colors={['#5085d4ff','#ffffff']}
    start={{x:0, y:1}}
    end={{x:1,y:0}}
            style={styles.bottomCurve} />
   </View>
  </View>
    </ImageBackground>
  )
}

 
