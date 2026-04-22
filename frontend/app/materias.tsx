import { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, Pressable, FlatList, Alert, ActivityIndicator, StyleSheet, ScrollView } from "react-native";
import { getMaterias, createMateria, updateMateria, deleteMateria } from "../services/api";
import { Materia } from "../types";
import NeonInput from "../components/NeonInput";
import NeonButton from "../components/NeonButton";
import NeonBackground from "../components/NeonBackground";

const BG = "#f5f7fa";
const SURFACE = "#ffffff";
const BORDER = "#e0e5ec";
const ACCENT = "#059669";
const WHITE = "#1a1a2e";
const MUTED = "#6b7280";
const INPUT_BG = "#f0f4f8";
const NIVELES = ["Todos", "B\u00e1sico", "Intermedio", "Avanzado", "Especializaci\u00f3n"];

export default function MateriasScreen() {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [filterNivel, setFilterNivel] = useState("");
  const timer = useRef<any>(null);

  const [nombre, setNombre] = useState("");
  const [horas, setHoras] = useState("");
  const [nivel, setNivel] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [editNombre, setEditNombre] = useState("");
  const [editHoras, setEditHoras] = useState("");
  const [editNivel, setEditNivel] = useState("");

  const fetchMaterias = async (p = 1, q?: string, niv?: string) => {
    try {
      setLoading(true);
      const res = await getMaterias(p, 20, q || undefined, niv || undefined);
      setMaterias(res.data);
      setPage(res.page);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar las materias");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMaterias(); }, []);

  const onSearch = (text: string) => {
    setSearch(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fetchMaterias(1, text, filterNivel), 400);
  };

  const onFilterNivel = (niv: string) => {
    const val = niv === "Todos" ? "" : niv;
    setFilterNivel(val);
    fetchMaterias(1, search, val);
  };

  const handleCreate = async () => {
    if (!nombre || !horas || !nivel) { Alert.alert("Error", "Todos los campos son obligatorios"); return; }
    try {
      await createMateria({ nombre, horas: parseInt(horas), nivel });
      setNombre(""); setHoras(""); setNivel("");
      fetchMaterias(1, search, filterNivel);
      Alert.alert("Éxito", "Materia creada correctamente");
    } catch (error) { Alert.alert("Error", "No se pudo crear la materia"); }
  };

  const startEdit = (m: Materia) => {
    setEditId(m.id); setEditNombre(m.nombre); setEditHoras(String(m.horas)); setEditNivel(m.nivel);
  };

  const handleUpdate = async () => {
    if (!editId) return;
    try {
      await updateMateria(editId, { nombre: editNombre, horas: parseInt(editHoras), nivel: editNivel });
      setEditId(null);
      fetchMaterias(page, search, filterNivel);
    } catch (error) { Alert.alert("Error", "No se pudo actualizar"); }
  };

  const handleDelete = (id: number) => {
    Alert.alert("Eliminar", "¿Eliminar esta materia?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: async () => {
        try { await deleteMateria(id); fetchMaterias(page, search, filterNivel); }
        catch { Alert.alert("Error", "No se pudo eliminar"); }
      }},
    ]);
  };

  return (
    <View style={s.container}>
      <NeonBackground />
      <NeonInput accentColor={ACCENT} style={s.searchInput} placeholder="// BUSCAR MATERIA..." placeholderTextColor={MUTED} value={search} onChangeText={onSearch} />

      <View style={s.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterContent}>
          {NIVELES.map((n) => {
            const active = filterNivel === n || (n === "Todos" && !filterNivel);
            return (
              <Pressable key={n} style={[s.filterChip, active && s.filterActive]} onPress={() => onFilterNivel(n)}>
                <View style={[s.filterDot, active && { backgroundColor: ACCENT }]} />
                <Text style={[s.filterText, active && s.filterTextActive]}>{n.toUpperCase()}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={s.form}>
        <View style={s.formHeader}>
          <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
          <Text style={s.formTitle}>{"+ NUEVA MATERIA"}</Text>
        </View>
        <NeonInput accentColor={ACCENT} style={s.input} placeholder="Nombre" placeholderTextColor={MUTED} value={nombre} onChangeText={setNombre} />
        <NeonInput accentColor={ACCENT} style={s.input} placeholder="Horas semanales" placeholderTextColor={MUTED} value={horas} onChangeText={setHoras} keyboardType="numeric" />
        <NeonInput accentColor={ACCENT} style={s.input} placeholder="Nivel" placeholderTextColor={MUTED} value={nivel} onChangeText={setNivel} />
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
          data={materias}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={s.card}>
              <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
              {editId === item.id ? (
                <View style={s.cardContent}>
                  <NeonInput accentColor={ACCENT} style={s.editInput} value={editNombre} onChangeText={setEditNombre} placeholderTextColor={MUTED} placeholder="Nombre" />
                  <NeonInput accentColor={ACCENT} style={s.editInput} value={editHoras} onChangeText={setEditHoras} placeholderTextColor={MUTED} placeholder="Horas" keyboardType="numeric" />
                  <NeonInput accentColor={ACCENT} style={s.editInput} value={editNivel} onChangeText={setEditNivel} placeholderTextColor={MUTED} placeholder="Nivel" />
                  <View style={s.editActions}>
                    <NeonButton title="GUARDAR" color={ACCENT} onPress={handleUpdate} style={{ flex: 1 }} />
                    <Pressable style={s.cancelBtn} onPress={() => setEditId(null)}><Text style={s.cancelBtnText}>{"CANCELAR"}</Text></Pressable>
                  </View>
                </View>
              ) : (
                <View style={s.cardContent}>
                  <View style={s.cardTop}>
                    <View style={s.avatar}><Text style={s.avatarText}>{"M"}</Text></View>
                    <View style={{ flex: 1 }}>
                      <Text style={s.name}>{item.nombre}</Text>
                      <Text style={s.sub}>{item.horas} hrs/semana</Text>
                    </View>
                    <View style={s.actions}>
                      <Pressable style={s.actBtn} onPress={() => startEdit(item)}><Text style={s.actIcon}>{"\u270F"}</Text></Pressable>
                      <Pressable style={[s.actBtn, s.actDel]} onPress={() => handleDelete(item.id)}><Text style={s.actIconDel}>{"\u2715"}</Text></Pressable>
                    </View>
                  </View>
                  <View style={s.badge}><Text style={s.badgeText}>{item.nivel.toUpperCase()}</Text></View>
                </View>
              )}
            </View>
          )}
          ListEmptyComponent={<Text style={s.empty}>{"// SIN REGISTROS"}</Text>}
          ListFooterComponent={
            <View style={s.pager}>
              <Pressable style={[s.pgBtn, page <= 1 && s.pgDisabled]} onPress={() => page > 1 && fetchMaterias(page - 1, search, filterNivel)} disabled={page <= 1}>
                <Text style={[s.pgText, page <= 1 && { color: "#222" }]}>{"\u276E  ANT"}</Text>
              </Pressable>
              <Text style={s.pgInfo}>{`${page}/${totalPages}`}</Text>
              <Pressable style={[s.pgBtn, page >= totalPages && s.pgDisabled]} onPress={() => page < totalPages && fetchMaterias(page + 1, search, filterNivel)} disabled={page >= totalPages}>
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
  filterRow: { marginBottom: 12 },
  filterContent: { flexDirection: "row", alignItems: "center", paddingVertical: 2, gap: 6 },
  filterChip: { flexDirection: "row", alignItems: "center", backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, paddingHorizontal: 12, paddingVertical: 8, gap: 6 },
  filterActive: { borderColor: ACCENT, backgroundColor: ACCENT + "10" },
  filterDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: MUTED },
  filterText: { color: MUTED, fontSize: 10, fontWeight: "700", letterSpacing: 1 },
  filterTextActive: { color: ACCENT },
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
  sub: { color: MUTED, fontSize: 11, marginTop: 2, fontFamily: "monospace" },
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
