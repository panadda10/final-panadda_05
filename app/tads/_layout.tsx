import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        // ปรับสีหลักให้ดูสดใส (สีส้ม Coral สื่อถึงความสดชื่น)
        tabBarActiveTintColor: "#FF6B6B",
        tabBarInactiveTintColor: "#999",
        
        // ตกแต่งส่วนหัว (Header)
        headerStyle: {
          backgroundColor: "#FF6B6B",
        },
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
          color: "#fff",
        },
        headerTitleAlign: "center",

        // ตกแต่งแถบด้านล่าง (Tab Bar)
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          elevation: 10, // เงาสำหรับ Android
          shadowOpacity: 0.1, // เงาสำหรับ iOS
          height: 65,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "สูตรน้ำปั่น",
          tabBarLabel: "หน้าแรก",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "fast-food" : "fast-food-outline"} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />

      {/* เพิ่มหน้าตัวอย่างเพื่อให้เห็นความเป็น Tab Bar มากขึ้น */}
      <Tabs.Screen
        name="favorites"
        options={{
          title: "เมนูโปรด",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "heart" : "heart-outline"} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}