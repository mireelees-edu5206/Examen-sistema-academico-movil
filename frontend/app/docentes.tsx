import { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, Pressable, FlatList, Alert, ActivityIndicator, StyleSheet } from "react-native";
import { getDocentes, createDocente, updateDocente, deleteDocente, getDocentesPorDepartamento } from "../services/api";
import { Docente } from "../types";
import NeonInput from "../components/NeonInput";
import NeonButton from "../components/NeonButton";
import NeonBackground from "../components/NeonBackground";

const BG = "#f5f7fa";
const SURFACE = "#ffffff";
const BORDER = "#e0e5ec";
const ACCENT = "#0088cc";
const WHITE = "#1a1a2e";
const MUTED = "#6b7280";
const INPUT_BG = "#f0f4f8";

export default function DocentesScreen() {
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [depStats, setDepStats] = useState<{ departamento: string; total: number }[]>([]);
  const [showStats, setShowStats] = useState(false);
  const timer = useRef<any>(null);

  const [nombre, setNombre] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [email, setEmail] = useState("");

  // Edición
  const [editId, setEditId] = useState<number | null>(null);
  const [editNombre, setEditNombre] = useState("");
  const [editDep, setEditDep] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const fetchDocentes = async (p = 1, q?: string) => {
    try {
      setLoading(true);
      const res = await getDocentes(p, 20, q || undefined);
      setDocentes(res.data);
      setPage(res.page);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getDocentesPorDepartamento();
      setDepStats(data);
    } catch (_) {}
  };

  useEffect(() => { fetchDocentes(); fetchStats(); }, []);

  const onSearch = (text: string) => {
    setSearch(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fetchDocentes(1, text), 400);
  };

  const handleCreate = async () => {
    if (!nombre || !departamento || !email) { Alert.alert("Error", "Todos los campos son obligatorios"); return; }
    try {
      await createDocente({ nombre, departamento, email });
      setNombre(""); setDepartamento(""); setEmail("");
      fetchDocentes(1, search); fetchStats();
      Alert.alert("Éxito", "Docente creado correctamente");
    } catch (error) { Alert.alert("Error", "No se pudo crear el docente"); }
  };

  const startEdit = (d: Docente) => {
    setEditId(d.id); setEditNombre(d.nombre); setEditDep(d.departamento); setEditEmail(d.email);
  };

  const handleUpdate = async () => {
    if (!editId) return;
    try {
      await updateDocente(editId, { nombre: editNombre, departamento: editDep, email: editEmail });
      setEditId(null);
      fetchDocentes(page, search); fetchStats();
    } catch (error) { Alert.alert("Error", "No se pudo actualizar"); }
  };

  const handleDelete = (id: number) => {
    Alert.alert("Eliminar", "¿Estás seguro de eliminar este docente?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: async () => {
        try { await deleteDocente(id); fetchDocentes(page, search); fetchStats(); }
        catch { Alert.alert("Error", "No se pudo eliminar"); }
      }},
    ]);
  };

  return (
    <View style={s.container}>
      <NeonBackground />
      <NeonInput accentColor={ACCENT} style={s.searchInput} placeholder="// BUSCAR DOCENTE..." placeholderTextColor={MUTED} value={search} onChangeText={onSearch} />

      <Pressable style={s.statsToggle} onPress={() => setShowStats(!showStats)}>
        <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
        <Text style={s.statsToggleText}>{showStats ? "\u25B4" : "\u25BE"}{"  DEPARTAMENTOS"}</Text>
      </Pressable>
      {showStats && (
        <View style={s.statsBox}>
          {depStats.map((d, i) => (
            <View key={i} style={s.statRow}>
              <View style={[s.statDot, { backgroundColor: ACCENT }]} />
              <Text style={s.statDep}>{d.departamento}</Text>
              <Text style={s.statNum}>{d.total}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={s.form}>
        <View style={s.formHeader}>
          <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
          <Text style={s.formTitle}>{"+ NUEVO DOCENTE"}</Text>
        </View>
        <NeonInput accentColor={ACCENT} style={s.input} placeholder="Nombre completo" placeholderTextColor={MUTED} value={nombre} onChangeText={setNombre} />
        <NeonInput accentColor={ACCENT} style={s.input} placeholder="Departamento" placeholderTextColor={MUTED} value={departamento} onChangeText={setDepartamento} />
        <NeonInput accentColor={ACCENT} style={s.input} placeholder="Email" placeholderTextColor={MUTED} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <NeonButton title="REGISTRAR" color={ACCENT} onPress={handleCreate} />
      </View>

      <View style={s.listHeader}>
        <Text style={s.listTitle}>{"REGISTROS"}</Text>
        <View style={s.counterBox}><Text style={s.counter}>{total}</Text></View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={ACCENT} style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={docentes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={s.card}>
              <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
              {editId === item.id ? (
                <View style={s.cardContent}>
                  <NeonInput accentColor={ACCENT} style={s.editInput} value={editNombre} onChangeText={setEditNombre} placeholderTextColor={MUTED} placeholder="Nombre" />
                  <NeonInput accentColor={ACCENT} style={s.editInput} value={editDep} onChangeText={setEditDep} placeholderTextColor={MUTED} placeholder="Departamento" />
                  <NeonInput accentColor={ACCENT} style={s.editInput} value={editEmail} onChangeText={setEditEmail} placeholderTextColor={MUTED} placeholder="Email" />
                  <View style={s.editActions}>
                    <NeonButton title="GUARDAR" color={ACCENT} onPress={handleUpdate} style={{ flex: 1 }} />
                    <Pressable style={s.cancelBtn} onPress={() => setEditId(null)}><Text style={s.cancelBtnText}>{"CANCELAR"}</Text></Pressable>
                  </View>
                </View>
              ) : (
                <View style={s.cardContent}>
                  <View style={s.cardTop}>
                    <View style={s.avatar}><Text style={s.avatarText}>{item.nombre.charAt(0)}</Text></View>
                    <View style={{ flex: 1 }}>
                      <Text style={s.name}>{item.nombre}</Text>
                      <Text style={s.emailTxt}>{item.email}</Text>
                    </View>
                    <View style={s.actions}>
                      <Pressable style={s.actBtn} onPress={() => startEdit(item)}><Text style={s.actIcon}>{"\u270F"}</Text></Pressable>
                      <Pressable style={[s.actBtn, s.actDel]} onPress={() => handleDelete(item.id)}><Text style={s.actIconDel}>{"\u2715"}</Text></Pressable>
                    </View>
                  </View>
                  <View style={s.badge}><Text style={s.badgeText}>{item.departamento}</Text></View>
                </View>
              )}
            </View>
          )}
          ListEmptyComponent={<Text style={s.empty}>{"// SIN REGISTROS"}</Text>}
          ListFooterComponent={
            <View style={s.pager}>
              <Pressable style={[s.pgBtn, page <= 1 && s.pgDisabled]} onPress={() => page > 1 && fetchDocentes(page - 1, search)} disabled={page <= 1}>
                <Text style={[s.pgText, page <= 1 && { color: "#222" }]}>{"\u276E  ANT"}</Text>
              </Pressable>
              <Text style={s.pgInfo}>{`${page}/${totalPages}`}</Text>
              <Pressable style={[s.pgBtn, page >= totalPages && s.pgDisabled]} onPress={() => page < totalPages && fetchDocentes(page + 1, search)} disabled={page >= totalPages}>
                <Text style={[s.pgText, page >= totalPages && { color: "#222" }]}>{"SIG  \u276F"}</Text>
              </Pressable>
            </View>
          }
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG, padding: 16 },
  searchInput: { backgroundColor: INPUT_BG, borderWidth: 1, borderColor: BORDER, borderRadius: 4, padding: 13, color: WHITE, fontSize: 13, letterSpacing: 0.5 },
  accentBar: { width: 3, alignSelf: "stretch", borderRadius: 1 },
  statsToggle: { flexDirection: "row", alignItems: "center", backgroundColor: SURFACE, borderRadius: 2, paddingVertical: 10, paddingHorizontal: 14, marginBottom: 8, borderWidth: 1, borderColor: BORDER, gap: 10 },
  statsToggleText: { color: ACCENT, fontSize: 11, fontWeight: "800", letterSpacing: 1.5 },
  statsBox: { backgroundColor: SURFACE, borderRadius: 2, padding: 12, marginBottom: 14, borderWidth: 1, borderColor: BORDER },
  statRow: { flexDirection: "row", alignItems: "center", paddingVertical: 5, gap: 8 },
  statDot: { width: 4, height: 4, borderRadius: 2 },
  statDep: { color: WHITE, fontSize: 12, flex: 1, letterSpacing: 0.5 },
  statNum: { color: ACCENT, fontSize: 12, fontWeight: "900", fontFamily: "monospace" },
  form: { backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, padding: 16, marginBottom: 16 },
  formHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  formTitle: { color: WHITE, fontSize: 12, fontWeight: "900", letterSpacing: 1.5 },
  input: { borderWidth: 1, borderColor: BORDER, borderRadius: 4, padding: 12, marginBottom: 10, backgroundColor: INPUT_BG, color: WHITE, fontSize: 13 },
  listHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10, paddingHorizontal: 2 },
  listTitle: { color: MUTED, fontSize: 11, fontWeight: "800", letterSpacing: 2 },
  counterBox: { backgroundColor: ACCENT + "18", borderRadius: 2, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, borderColor: ACCENT + "40" },
  counter: { color: ACCENT, fontSize: 11, fontWeight: "900", fontFamily: "monospace" },
  card: { flexDirection: "row", backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, marginBottom: 8, overflow: "hidden" },
  cardContent: { flex: 1, padding: 14 },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: { width: 36, height: 36, borderRadius: 2, backgroundColor: ACCENT + "15", borderWidth: 1, borderColor: ACCENT + "30", justifyContent: "center", alignItems: "center" },
  avatarText: { color: ACCENT, fontSize: 15, fontWeight: "900", textShadowColor: ACCENT, textShadowRadius: 6 },
  name: { color: WHITE, fontSize: 13, fontWeight: "700", letterSpacing: 0.5 },
  emailTxt: { color: MUTED, fontSize: 11, marginTop: 2, fontFamily: "monospace" },
  badge: { backgroundColor: ACCENT + "10", borderRadius: 2, paddingHorizontal: 8, paddingVertical: 3, marginTop: 10, alignSelf: "flex-start", borderWidth: 1, borderColor: ACCENT + "20" },
  badgeText: { color: ACCENT, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  actions: { flexDirection: "row", gap: 4 },
  actBtn: { width: 30, height: 30, borderRadius: 2, backgroundColor: BORDER, justifyContent: "center", alignItems: "center" },
  actDel: { backgroundColor: "#200810" },
  actIcon: { color: MUTED, fontSize: 12 },
  actIconDel: { color: "#ff0055", fontSize: 12, fontWeight: "700" },
  editInput: { borderWidth: 1, borderColor: BORDER, borderRadius: 4, padding: 11, marginBottom: 8, backgroundColor: INPUT_BG, color: WHITE, fontSize: 12 },
  editActions: { flexDirection: "row", gap: 8 },
  cancelBtn: { flex: 1, borderWidth: 1, borderColor: BORDER, borderRadius: 2, padding: 12, justifyContent: "center" },
  cancelBtnText: { color: MUTED, textAlign: "center", fontWeight: "800", fontSize: 11, letterSpacing: 1 },
  empty: { color: MUTED, textAlign: "center", marginTop: 30, fontSize: 12, fontFamily: "monospace" },
  pager: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 16 },
  pgBtn: { paddingVertical: 8, paddingHorizontal: 14 },
  pgDisabled: { opacity: 0.3 },
  pgText: { color: ACCENT, fontSize: 11, fontWeight: "800", letterSpacing: 1 },
  pgInfo: { color: MUTED, fontSize: 11, fontWeight: "800", fontFamily: "monospace" },
});
