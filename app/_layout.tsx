import { Drawer } from "expo-router/drawer";
import { StyleSheet } from "react-native";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: "#020617" },
        headerTintColor: "#22c55e",
        drawerStyle: {          
          backgroundColor: "#020617",
        },
        drawerLabelStyle: {
          color: "#fff",
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{ title: "Главная" }}
      />
      <Drawer.Screen
        name="profile"
        options={{ title: "Профиль" }}
      />
    </Drawer>
  );
}