import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#ffffff" },
          headerTintColor: "#0088cc",
          headerTitleStyle: { fontWeight: "900", fontSize: 14 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#f5f7fa" },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="docentes" options={{ title: "// DOCENTES" }} />
        <Stack.Screen name="materias" options={{ title: "// MATERIAS" }} />
        <Stack.Screen name="asignaciones" options={{ title: "// ASIGNACIONES" }} />
        <Stack.Screen name="crear-asignacion" options={{ title: "// NUEVA ASIGNACION" }} />
        <Stack.Screen name="laplace" options={{ title: "// LAPLACE" }} />
      </Stack>
    </>
  );
}
