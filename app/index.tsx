import { router } from "expo-router";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../firebaseConfig";


export default function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async (type: "login" | "register") => {
    if (!email || !password) {
      Alert.alert("Hata", "Email ve şifre gir");
      return;
    }
  
    setLoading(true);
  
    try {
      if (type === "login") {
        await signInWithEmailAndPassword(auth, email, password);
        Alert.alert("Başarılı", "Giriş yapıldı");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        Alert.alert("Başarılı", "Kayıt olundu");
      }
  
      // İşlem başarılıysa History sayfasına git
      router.replace("/history");
    } catch (error: any) {
      Alert.alert("Hata", error.message);
    }
  
    setLoading(false);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 25,
        backgroundColor: "#F5F1E8",
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "#6C5CE7",
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        KPSS Voice
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{
          borderBottomWidth: 1,
          marginBottom: 20,
          fontSize: 16,
        }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderBottomWidth: 1,
          marginBottom: 40,
          fontSize: 16,
        }}
      />

      {/* LOGIN */}
      <Pressable
        onPress={() => handleAuth("login")}
        style={{
          backgroundColor: "#6C5CE7",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 15,
        }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>
          Login
        </Text>
      </Pressable>

      {/* REGISTER */}
      <Pressable
        onPress={() => handleAuth("register")}
        style={{
          backgroundColor: "#6C5CE7",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>
          Register
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}