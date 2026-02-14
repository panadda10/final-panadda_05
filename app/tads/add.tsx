import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from "react-native"
import { useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"

type Item = {
  id: string
  brand: string
  size: string
  status: string
}

export default function Add() {
  const [brand, setBrand] = useState("")
  const [size, setSize] = useState("")
  const router = useRouter()

  const saveData = async () => {
    if (!brand || !size) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วนนะคะ 🥤");
      return;
    }

    const newItem: Item = {
      id: Date.now().toString(),
      brand,
      size,
      status: "ยังไม่ได้กดยืนยัน",
    }

    const oldData = await AsyncStorage.getItem("items")
    const items: Item[] = oldData ? JSON.parse(oldData) : []

    await AsyncStorage.setItem("items", JSON.stringify([...items, newItem]))

    setBrand("")
    setSize("")
    
    // กลับไปหน้าก่อนหน้า
    router.back();
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.headerIcon}>
          <Ionicons name="color-filter" size={40} color="#FF6B6B" />
        </View>
        
        <Text style={styles.title}>เพิ่มเมนูน้ำปั่นใหม่</Text>
        <Text style={styles.subtitle}>สร้างสรรค์สูตรพิเศษของคุณได้ที่นี่</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>ชื่อแบรนด์/ผลไม้</Text>
          <TextInput
            placeholder="เช่น สตรอว์เบอร์รี่โยเกิร์ต"
            placeholderTextColor="#999"
            value={brand}
            onChangeText={setBrand}
            style={styles.input}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>ขนาด (Size)</Text>
          <TextInput
            placeholder="เช่น 16oz / แก้วใหญ่"
            placeholderTextColor="#999"
            value={size}
            onChangeText={setSize}
            style={styles.input}
          />
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
          ]} 
          onPress={saveData}
        >
          <Ionicons name="checkmark-circle" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.buttonText}>บันทึกสูตรน้ำปั่น</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: "#FFF5F5", // พื้นหลังชมพูอ่อนๆ ให้ดูหวาน
    justifyContent: "center" 
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 24,
    shadowColor: "#FF6B6B",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5, // สำหรับ Android
  },
  headerIcon: {
    alignSelf: "center",
    marginBottom: 10,
    backgroundColor: "#FFE3E3",
    padding: 15,
    borderRadius: 50,
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    color: "#444", 
    textAlign: "center",
    marginBottom: 4 
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B6B",
    marginBottom: 6,
    marginLeft: 4,
  },
  input: { 
    backgroundColor: "#F9F9F9",
    borderWidth: 1, 
    borderColor: "#EEE",
    borderRadius: 12,
    padding: 14, 
    fontSize: 16,
    color: "#333",
  },
  button: {
    backgroundColor: "#FF6B6B", // สีส้ม Coral
    padding: 16,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 18 
  },
})