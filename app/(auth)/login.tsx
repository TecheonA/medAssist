import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ImageBackground, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { styles } from '@/hooks/useAuth';
import { useAuthStore } from "@/store/useAuthStore"; // your login logic
import { useRememberStore } from '@/store/useRememberStore';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { sendPasswordResetEmail } from "firebase/auth";

import { Ionicons } from '@expo/vector-icons';
import { auth } from "../../config/firebaseConfig"; // your Firebase config


const COLORS = {
  primary: '#5085d4ff',
  white: '#ffffff',
};

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);


 const {remember,savedEmail,savedPassword,toggleRemember,
    loadRemembered,saveCredentials,clearCredentials} = useRememberStore();
 const login = useAuthStore((state) => state.login);

 useEffect(() => {
    loadRemembered();
  }, []);

 useEffect(() => {
  if (remember && savedEmail && savedPassword) {
    setEmail(savedEmail);
    setPassword(savedPassword);
  }
}, [remember]);


 const handleLogin = async () => {
  if (!email || !password) {
    alert("Email and password are required");
    return;
  }

  setLoading(true);

  try {
    const result = await login(email.trim(), password);

    if (result.success) {
      if (remember) {
        await saveCredentials(email, password);
      } else {
        await clearCredentials();
      }

      router.replace('/(tabs)/dashboard');
    } else {
      alert(result.error || "Login failed");
    }
  } catch (err) {
    alert("Something went wrong");
  } finally {
    setLoading(false);
  }
};


  const handleForgotPassword = async () => {
    if (!email) return alert("Enter email to reset password");

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset link sent to your email");
    } catch (err: any) {
      alert(err.message);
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
               color:'#191414ff'}}>Welcome</Text>
            </LinearGradient>
            <Text style={{marginLeft:22, marginBottom:-10}}>Email</Text>
   <TextInput
  placeholder="Input your Email"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  autoCapitalize="none"
  autoCorrect={false}
  style={styles.signup}
/>
    <Text style={{marginLeft:22, marginBottom:-10, marginTop:5}}>Password</Text>
    <View //style={styles.passwordWrapper}
    >
    <TextInput
  placeholder="Input your Password"
  value={password}                 // ✅ bind state
  onChangeText={setPassword}        // ✅ updates state
  secureTextEntry ={!passwordVisible}                 // ✅ hides password
  autoCapitalize="none"
  autoCorrect={false}
  style={styles.signup}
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
    <View style={{flexDirection:'row',}}>
     <TouchableOpacity
        onPress={toggleRemember}
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12,marginLeft:14 }}
      >
        <View
          style={{
            height: 15,
            width: 15,
            borderRadius: 5,
            borderWidth: 1,
            borderColor: "#555",
            marginRight: 3,
            marginTop:15,
            backgroundColor: remember ? "#0066CC" : "transparent",
          }}
        />
        <Text style={{marginTop:15, fontSize:13, marginLeft:0}}>Remember Me</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleForgotPassword}>
        <Text style={{ color: "#0066CC", marginBottom: 10, marginLeft:35, fontSize:12,
            marginTop:15
         }}>
          Forgot Password?
        </Text>
      </TouchableOpacity>
      </View>
  <Pressable
  onPress={handleLogin}
  disabled={loading}
  style={[
    styles.signInButton,
    { opacity: loading ? 0.7 : 1 }
  ]}
>
  {loading ? (
    <ActivityIndicator color="#fff" />
  ) : (
    <Text>Sign In</Text>
  )}
</Pressable>

     <Text style={styles.signUpPrompt}>
      Don{"'"}t have an account? <Text onPress={() => router.push('/signup')} style={{color: COLORS.primary}}>Sign up</Text>
    </Text>
    <LinearGradient 
      colors={[COLORS.primary, COLORS.white]}
      start={{x: 0, y: 1}}
      end={{x: 1, y: 0}}
      style={styles.bottomCurve} 
    />
   </View>
  </View>
    </ImageBackground>
  );
}