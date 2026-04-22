import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import NeonBackground from "../components/NeonBackground";

const BG = "#f5f7fa";
const SURFACE = "#ffffff";
const BORDER = "#e0e5ec";
const CYAN = "#0088cc";
const WHITE = "#1a1a2e";
const MUTED = "#6b7280";

const MENU = [
  { route: "/docentes", tag: "01", label: "DOCENTES", desc: "Profesores y departamentos", color: "#0088cc" },
  { route: "/materias", tag: "02", label: "MATERIAS", desc: "Asignaturas y niveles", color: "#059669" },
  { route: "/asignaciones", tag: "03", label: "ASIGNACIONES", desc: "Relaciones docente-materia", color: "#d97706" },
  { route: "/crear-asignacion", tag: "04", label: "NUEVA ASIGNACION", desc: "Registrar relacion", color: "#dc2626" },
  { route: "/laplace", tag: "05", label: "ANALISIS LAPLACE", desc: "Transformada discreta", color: "#7c3aed" },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={s.safe}>
      <NeonBackground />
      <ScrollView style={s.scroll} contentContainerStyle={s.content}>
        <View style={s.header}>
          <View style={s.hexBadge}>
            <View style={s.hexInner}>
              <Text style={s.hexText}>{"SYS"}</Text>
            </View>
          </View>
          <Text style={s.title}>{"SISTEMA ACADEMICO"}</Text>
          <View style={s.tagRow}>
            <View style={s.tagDot} />
            <Text style={s.subtitle}>{"PLATAFORMA DE GESTION DOCENTE"}</Text>
            <View style={s.tagDot} />
          </View>
          <View style={s.divLine} />
        </View>

        {MENU.map((item, idx) => (
          <Pressable key={item.route} style={({ pressed }) => [s.card, pressed && s.cardPressed]} onPress={() => router.push(item.route as any)}>
            <View style={[s.cardAccent, { backgroundColor: item.color }]} />
            <View style={s.cardInner}>
              <View style={s.cardTop}>
                <Text style={[s.cardTag, { color: item.color }]}>{item.tag}</Text>
                <View style={[s.cardLine, { backgroundColor: item.color + "30" }]} />
                <Text style={s.cardLabel}>{item.label}</Text>
              </View>
              <Text style={s.cardDesc}>{item.desc}</Text>
            </View>
            <View style={[s.cardArrow, { borderColor: item.color + "40" }]}>
              <Text style={[s.arrowTxt, { color: item.color }]}>{"\u276F"}</Text>
            </View>
          </Pressable>
        ))}

        <View style={s.footer}>
          <View style={s.footerDash} />
          <Text style={s.footerTxt}>{"SYS.v2.0 // EXAMEN FINAL"}</Text>
          <View style={s.footerDash} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1 },
  content: { padding: 20, paddingTop: 30 },
  header: { alignItems: "center", marginBottom: 30 },
  hexBadge: { width: 56, height: 56, borderRadius: 4, transform: [{ rotate: "45deg" }], borderWidth: 1.5, borderColor: CYAN, justifyContent: "center", alignItems: "center", marginBottom: 18, shadowColor: CYAN, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 },
  hexInner: { transform: [{ rotate: "-45deg" }] },
  hexText: { color: CYAN, fontSize: 16, fontWeight: "900", letterSpacing: 3, textShadowColor: CYAN, textShadowRadius: 10 },
  title: { color: WHITE, fontSize: 22, fontWeight: "900", letterSpacing: 4 },
  tagRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8 },
  tagDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: CYAN },
  subtitle: { color: MUTED, fontSize: 10, fontWeight: "700", letterSpacing: 3 },
  divLine: { width: 60, height: 1, backgroundColor: CYAN + "30", marginTop: 16 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, marginBottom: 10, overflow: "hidden" },
  cardPressed: { opacity: 0.6, transform: [{ scale: 0.98 }] },
  cardAccent: { width: 3, alignSelf: "stretch" },
  cardInner: { flex: 1, paddingVertical: 14, paddingHorizontal: 14 },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 4 },
  cardTag: { fontSize: 10, fontWeight: "900", fontFamily: "monospace", letterSpacing: 2 },
  cardLine: { flex: 1, height: 1 },
  cardLabel: { color: WHITE, fontSize: 13, fontWeight: "800", letterSpacing: 1.5 },
  cardDesc: { color: MUTED, fontSize: 11, letterSpacing: 0.5 },
  cardArrow: { width: 36, alignSelf: "stretch", justifyContent: "center", alignItems: "center", borderLeftWidth: 1 },
  arrowTxt: { fontSize: 14, fontWeight: "700" },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 28, paddingBottom: 24 },
  footerDash: { width: 20, height: 1, backgroundColor: MUTED + "40" },
  footerTxt: { color: MUTED + "80", fontSize: 9, fontWeight: "700", letterSpacing: 2 },
});
