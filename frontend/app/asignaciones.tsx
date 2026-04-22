import { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, FlatList, Alert, ActivityIndicator, Pressable, StyleSheet, ScrollView } from "react-native";
import { getAsignaciones, updateAsignacion, deleteAsignacion } from "../services/api";
import { Asignacion } from "../types";
import NeonInput from "../components/NeonInput";
import NeonButton from "../components/NeonButton";
import NeonBackground from "../components/NeonBackground";

const BG = "#f5f7fa";
const SURFACE = "#ffffff";
const BORDER = "#e0e5ec";
const ACCENT = "#d97706";
const WHITE = "#1a1a2e";
const MUTED = "#6b7280";
const INPUT_BG = "#f0f4f8";
const CYAN = "#0088cc";
const GREEN = "#059669";
const PERIODOS = ["Todos", "2023-1", "2023-2", "2024-1", "2024-2", "2025-1", "2025-2", "2026-1"];

export default function AsignacionesScreen() {
  const [asignaciones, setAsignaciones] = useState<Asignacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [filterPeriodo, setFilterPeriodo] = useState("");
  const timer = useRef<any>(null);

  const [editId, setEditId] = useState<number | null>(null);
  const [editPeriodo, setEditPeriodo] = useState("");

  const fetchAsignaciones = async (p = 1, q?: string, per?: string) => {
    try {
      setLoading(true);
      const res = await getAsignaciones(p, 20, q || undefined, per || undefined);
      setAsignaciones(res.data);
      setPage(res.page);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar las asignaciones");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAsignaciones(); }, []);

  const onSearch = (text: string) => {
    setSearch(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fetchAsignaciones(1, text, filterPeriodo), 400);
  };

  const onFilterPeriodo = (per: string) => {
    const val = per === "Todos" ? "" : per;
    setFilterPeriodo(val);
    fetchAsignaciones(1, search, val);
  };

  const startEdit = (a: Asignacion) => {
    setEditId(a.id); setEditPeriodo(a.periodo);
  };

  const handleUpdate = async () => {
    if (!editId) return;
    try {
      await updateAsignacion(editId, { periodo: editPeriodo });
      setEditId(null);
      fetchAsignaciones(page, search, filterPeriodo);
    } catch (error) { Alert.alert("Error", "No se pudo actualizar"); }
  };

  const handleDelete = (id: number) => {
    Alert.alert("Eliminar", "¿Eliminar esta asignación?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: async () => {
        try { await deleteAsignacion(id); fetchAsignaciones(page, search, filterPeriodo); }
        catch { Alert.alert("Error", "No se pudo eliminar"); }
      }},
    ]);
  };

  return (
    <View style={s.container}>
      <NeonBackground />
      <NeonInput accentColor={ACCENT} style={s.searchInput} placeholder="// BUSCAR ASIGNACION..." placeholderTextColor={MUTED} value={search} onChangeText={onSearch} />

      <View style={s.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterContent}>
          {PERIODOS.map((p) => {
            const active = filterPeriodo === p || (p === "Todos" && !filterPeriodo);
            return (
              <Pressable key={p} style={[s.filterChip, active && s.filterActive]} onPress={() => onFilterPeriodo(p)}>
                <View style={[s.filterDot, active && { backgroundColor: ACCENT }]} />
                <Text style={[s.filterText, active && s.filterTextActive]}>{p.toUpperCase()}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={s.listHeader}>
        <Text style={s.listTitle}>{"REGISTROS"}</Text>
        <View style={s.counterBox}><Text style={s.counter}>{total}</Text></View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={ACCENT} style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={asignaciones}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={s.card}>
              <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
              <View style={s.cardContent}>
                <View style={s.row}>
                  <View style={[s.avatar, { backgroundColor: CYAN + "15", borderColor: CYAN + "30" }]}><Text style={[s.avatarText, { color: CYAN }]}>{(item.docente?.nombre || "?").charAt(0)}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={s.name}>{item.docente?.nombre || "Sin docente"}</Text>
                    <Text style={s.sub}>{item.docente?.departamento}</Text>
                  </View>
                </View>
                <View style={s.divider} />
                <View style={s.row}>
                  <View style={[s.avatar, { backgroundColor: GREEN + "15", borderColor: GREEN + "30" }]}><Text style={[s.avatarText, { color: GREEN }]}>{"M"}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={s.matName}>{item.materia?.nombre || "Sin materia"}</Text>
                    <Text style={s.sub}>{item.materia?.horas} hrs · {item.materia?.nivel}</Text>
                  </View>
                </View>
                {editId === item.id ? (
                  <View style={s.editRow}>
                    <NeonInput accentColor={ACCENT} style={s.editInput} value={editPeriodo} onChangeText={setEditPeriodo} placeholderTextColor={MUTED} placeholder="Periodo" />
                    <NeonButton title="OK" color={ACCENT} onPress={handleUpdate} />
                    <Pressable style={s.cancelBtnSmall} onPress={() => setEditId(null)}><Text style={s.cancelBtnText}>{"\u2715"}</Text></Pressable>
                  </View>
                ) : (
                  <View style={s.cardBottom}>
                    <View style={[s.badge, { backgroundColor: ACCENT + "10", borderColor: ACCENT + "20" }]}><Text style={[s.badgeText, { color: ACCENT }]}>{item.periodo}</Text></View>
                    <View style={s.actions}>
                      <Pressable style={s.actBtn} onPress={() => startEdit(item)}><Text style={s.actIcon}>{"\u270F"}</Text></Pressable>
                      <Pressable style={[s.actBtn, s.actDel]} onPress={() => handleDelete(item.id)}><Text style={s.actIconDel}>{"\u2715"}</Text></Pressable>
                    </View>
                  </View>
                )}
              </View>
            </View>
          )}
          ListEmptyComponent={<Text style={s.empty}>{"// SIN REGISTROS"}</Text>}
          ListFooterComponent={
            <View style={s.pager}>
              <Pressable style={[s.pgBtn, page <= 1 && s.pgDisabled]} onPress={() => page > 1 && fetchAsignaciones(page - 1, search, filterPeriodo)} disabled={page <= 1}>
                <Text style={[s.pgText, page <= 1 && { color: "#222" }]}>{"\u276E  ANT"}</Text>
              </Pressable>
              <Text style={s.pgInfo}>{`${page}/${totalPages}`}</Text>
              <Pressable style={[s.pgBtn, page >= totalPages && s.pgDisabled]} onPress={() => page < totalPages && fetchAsignaciones(page + 1, search, filterPeriodo)} disabled={page >= totalPages}>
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
  filterChip: { flexDirection: "row", alignItems: "center", backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, paddingHorizontal: 10, paddingVertical: 7, gap: 5 },
  filterActive: { borderColor: ACCENT, backgroundColor: ACCENT + "10" },
  filterDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: MUTED },
  filterText: { color: MUTED, fontSize: 10, fontWeight: "700", letterSpacing: 0.5 },
  filterTextActive: { color: ACCENT },
  listHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10, paddingHorizontal: 2 },
  listTitle: { color: MUTED, fontSize: 11, fontWeight: "800", letterSpacing: 2 },
  counterBox: { backgroundColor: ACCENT + "18", borderRadius: 2, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, borderColor: ACCENT + "40" },
  counter: { color: ACCENT, fontSize: 11, fontWeight: "900", fontFamily: "monospace" },
  card: { flexDirection: "row", backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, marginBottom: 8, overflow: "hidden" },
  cardContent: { flex: 1, padding: 14 },
  row: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 2 },
  avatar: { width: 32, height: 32, borderRadius: 2, borderWidth: 1, justifyContent: "center", alignItems: "center" },
  avatarText: { fontSize: 13, fontWeight: "900", textShadowRadius: 5 },
  name: { color: WHITE, fontSize: 13, fontWeight: "700", letterSpacing: 0.5 },
  matName: { color: "#c0c0d0", fontSize: 12, fontWeight: "600" },
  sub: { color: MUTED, fontSize: 10, marginTop: 1, fontFamily: "monospace" },
  divider: { height: 1, backgroundColor: BORDER, marginVertical: 6 },
  cardBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
  badge: { borderRadius: 2, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1 },
  badgeText: { fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  actions: { flexDirection: "row", gap: 4 },
  actBtn: { width: 28, height: 28, borderRadius: 2, backgroundColor: BORDER, justifyContent: "center", alignItems: "center" },
  actDel: { backgroundColor: "#200810" },
  actIcon: { color: MUTED, fontSize: 11 },
  actIconDel: { color: "#ff0055", fontSize: 11, fontWeight: "700" },
  editRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 8 },
  editInput: { flex: 1, borderWidth: 1, borderColor: BORDER, borderRadius: 4, padding: 10, backgroundColor: INPUT_BG, color: WHITE, fontSize: 12 },
  cancelBtnSmall: { borderWidth: 1, borderColor: BORDER, borderRadius: 2, paddingVertical: 10, paddingHorizontal: 12 },
  cancelBtnText: { color: MUTED, fontWeight: "700", fontSize: 11 },
  empty: { color: MUTED, textAlign: "center", marginTop: 30, fontSize: 12, fontFamily: "monospace" },
  pager: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 16 },
  pgBtn: { paddingVertical: 8, paddingHorizontal: 14 },
  pgDisabled: { opacity: 0.3 },
  pgText: { color: ACCENT, fontSize: 11, fontWeight: "800", letterSpacing: 1 },
  pgInfo: { color: MUTED, fontSize: 11, fontWeight: "800", fontFamily: "monospace" },
});
