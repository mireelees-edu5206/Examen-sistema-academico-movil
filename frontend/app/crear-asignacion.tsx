import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, Alert, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { getAllDocentes, getAllMaterias, createAsignacion } from "../services/api";
import { Docente, Materia } from "../types";
import NeonInput from "../components/NeonInput";
import NeonButton from "../components/NeonButton";
import NeonBackground from "../components/NeonBackground";

const BG = "#f5f7fa";
const SURFACE = "#ffffff";
const BORDER = "#e0e5ec";
const ACCENT = "#dc2626";
const BLUE = "#0088cc";
const GREEN = "#059669";
const WHITE = "#1a1a2e";
const MUTED = "#6b7280";
const INPUT_BG = "#f0f4f8";

export default function CrearAsignacionScreen() {
  const router = useRouter();
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(true);

  const [docenteId, setDocenteId] = useState<number | null>(null);
  const [materiaId, setMateriaId] = useState<number | null>(null);
  const [periodo, setPeriodo] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [d, m] = await Promise.all([getAllDocentes(), getAllMaterias()]);
        setDocentes(d.slice(0, 50));
        setMaterias(m.slice(0, 50));
      } catch (error) {
        Alert.alert("Error", "No se pudieron cargar los datos");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCreate = async () => {
    if (!docenteId || !materiaId || !periodo) {
      Alert.alert("Error", "Selecciona un docente, una materia e ingresa el periodo");
      return;
    }
    try {
      await createAsignacion({ docenteId, materiaId, periodo });
      Alert.alert("Éxito", "Asignación creada correctamente", [
        { text: "OK", onPress: () => router.push("/asignaciones") },
      ]);
    } catch (error) {
      Alert.alert("Error", "No se pudo crear la asignación");
    }
  };

  if (loading) {
    return (
      <View style={s.loadingContainer}>
        <ActivityIndicator size="large" color={ACCENT} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <NeonBackground />
      <ScrollView style={s.container} contentContainerStyle={{ padding: 16 }}>
        <View style={s.formCard}>
          <View style={s.formHeader}>
            <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
            <Text style={s.formTitle}>{"NUEVA ASIGNACION"}</Text>
          </View>
          <Text style={s.formSub}>{"Selecciona docente, materia y periodo"}</Text>

          <Text style={[s.label, { color: BLUE }]}>{"// DOCENTE"}</Text>
          <View style={{ marginBottom: 14 }}>
            {docentes.map((d) => {
              const sel = docenteId === d.id;
              return (
                <Pressable key={d.id} style={[s.option, sel && { borderColor: BLUE, backgroundColor: BLUE + "10" }]} onPress={() => setDocenteId(d.id)}>
                  <View style={[s.optDot, { backgroundColor: sel ? BLUE : MUTED }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={[s.optionName, sel && { color: BLUE }]}>{d.nombre}</Text>
                    <Text style={s.optionSub}>{d.departamento}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Text style={[s.label, { color: GREEN }]}>{"// MATERIA"}</Text>
          <View style={{ marginBottom: 14 }}>
            {materias.map((m) => {
              const sel = materiaId === m.id;
              return (
                <Pressable key={m.id} style={[s.option, sel && { borderColor: GREEN, backgroundColor: GREEN + "10" }]} onPress={() => setMateriaId(m.id)}>
                  <View style={[s.optDot, { backgroundColor: sel ? GREEN : MUTED }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={[s.optionName, sel && { color: GREEN }]}>{m.nombre}</Text>
                    <Text style={s.optionSub}>{m.horas} hrs \u00b7 {m.nivel}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Text style={[s.label, { color: ACCENT }]}>{"// PERIODO"}</Text>
          <NeonInput accentColor={ACCENT} style={s.input} placeholder="Ej: 2026-1" placeholderTextColor={MUTED} value={periodo} onChangeText={setPeriodo} />

          <NeonButton title={"CREAR ASIGNACION"} color={ACCENT} onPress={handleCreate} />
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: BG },
  formCard: { backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, padding: 18 },
  formHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 4 },
  accentBar: { width: 4, height: 22, borderRadius: 1 },
  formTitle: { color: WHITE, fontSize: 14, fontWeight: "900", letterSpacing: 2 },
  formSub: { color: MUTED, fontSize: 11, marginBottom: 18, letterSpacing: 0.5 },
  label: { fontSize: 11, fontWeight: "800", marginBottom: 8, letterSpacing: 1.5 },
  option: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12, borderRadius: 2, marginBottom: 6, borderWidth: 1, borderColor: BORDER, backgroundColor: INPUT_BG },
  optDot: { width: 6, height: 6, borderRadius: 1 },
  optionName: { fontWeight: "700", color: WHITE, fontSize: 13, letterSpacing: 0.3 },
  optionSub: { fontSize: 10, color: MUTED, marginTop: 2, fontFamily: "monospace" },
  input: { borderWidth: 1, borderColor: BORDER, borderRadius: 4, padding: 12, marginBottom: 18, backgroundColor: INPUT_BG, color: WHITE, fontSize: 13 },
});
