import { useEffect, useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { getAsignaciones, getDocentes, getMaterias, getDocentesPorDepartamento } from "../services/api";
import NeonButton from "../components/NeonButton";
import NeonBackground from "../components/NeonBackground";

const BG = "#f5f7fa";
const SURFACE = "#ffffff";
const BORDER = "#e0e5ec";
const ACCENT = "#7c3aed";
const CYAN = "#0088cc";
const GREEN = "#059669";
const YELLOW = "#d97706";
const WHITE = "#1a1a2e";
const MUTED = "#6b7280";


function laplaceDiscreta(signal: number[], sigma: number, omega: number): { real: number; imag: number } {
  let real = 0, imag = 0;
  for (let n = 0; n < signal.length; n++) {
    const mag = Math.exp(-sigma * n);
    real += signal[n] * mag * Math.cos(-omega * n);
    imag += signal[n] * mag * Math.sin(-omega * n);
  }
  return { real, imag };
}

function predecirFuturo(signal: number[], pasos: number): number[] {
  const n = signal.length;
  if (n < 2) return [];
  let bestFreq = 0, bestMag = 0;
  for (let k = 1; k <= n / 2; k++) {
    const omega = (2 * Math.PI * k) / n;
    const r = laplaceDiscreta(signal, 0, omega);
    const mag = Math.sqrt(r.real ** 2 + r.imag ** 2);
    if (mag > bestMag) { bestMag = mag; bestFreq = omega; }
  }
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) { sumX += i; sumY += signal[i]; sumXY += i * signal[i]; sumX2 += i * i; }
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  const amplitude = (2 * bestMag) / n;
  const preds: number[] = [];
  for (let i = 0; i < pasos; i++) {
    const t = n + i;
    preds.push(parseFloat((slope * t + intercept + amplitude * Math.cos(bestFreq * t)).toFixed(0)));
  }
  return preds;
}

function analizarComportamiento(signal: number[]) {
  const n = signal.length;
  const mean = signal.reduce((a, b) => a + b, 0) / n;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) { sumX += i; sumY += signal[i]; sumXY += i * signal[i]; sumX2 += i * i; }
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const energy = signal.reduce((a, b) => a + b * b, 0);
  let bestFreq = 0, bestMag = 0;
  const poles: { real: number; imag: number }[] = [];
  for (let k = 1; k <= n / 2; k++) {
    const omega = (2 * Math.PI * k) / n;
    const r = laplaceDiscreta(signal, 0, omega);
    const mag = Math.sqrt(r.real ** 2 + r.imag ** 2);
    if (mag > bestMag) { bestMag = mag; bestFreq = omega; }
    if (mag > (energy / n) * 0.5) {
      const sigma = -Math.log(mag / n) / n;
      poles.push({ real: parseFloat(sigma.toFixed(4)), imag: parseFloat(omega.toFixed(4)) });
    }
  }
  const allStable = poles.every((p) => p.real < 0);
  const trend = slope > 0.1 ? "Creciente" : slope < -0.1 ? "Decreciente" : "Estable";
  return {
    trend, slope: parseFloat(slope.toFixed(4)),
    mean: parseFloat(mean.toFixed(2)),
    energy: parseFloat(energy.toFixed(2)),
    dominantFreq: parseFloat(bestFreq.toFixed(4)),
    dominantPeriod: bestFreq > 0 ? parseFloat(((2 * Math.PI) / bestFreq).toFixed(2)) : Infinity,
    amplitude: parseFloat(((2 * bestMag) / n).toFixed(2)),
    stability: poles.length === 0 ? "Constante" : allStable ? "Estable" : "Inestable",
    poles: poles.slice(0, 5),
  };
}

const PERIODOS_ORD = ["2023-1", "2023-2", "2024-1", "2024-2", "2025-1", "2025-2", "2026-1"];
const PERIODOS_FUTUROS = ["2026-2", "2027-1", "2027-2"];

export default function LaplaceScreen() {
  const [loading, setLoading] = useState(false);
  const [asigPorPeriodo, setAsigPorPeriodo] = useState<{ periodo: string; total: number }[]>([]);
  const [depStats, setDepStats] = useState<{ departamento: string; total: number }[]>([]);
  const [signal, setSignal] = useState<number[]>([]);
  const [depSignal, setDepSignal] = useState<number[]>([]);
  const [transform, setTransform] = useState<{ real: number; imag: number } | null>(null);
  const [preds, setPreds] = useState<number[]>([]);
  const [analysis, setAnalysis] = useState<ReturnType<typeof analizarComportamiento> | null>(null);
  const [depAnalysis, setDepAnalysis] = useState<ReturnType<typeof analizarComportamiento> | null>(null);
  const [ran, setRan] = useState(false);

  const fetchAndAnalyze = async () => {
    try {
      setLoading(true);
      const counts: { periodo: string; total: number }[] = [];
      for (const per of PERIODOS_ORD) {
        const res = await getAsignaciones(1, 1, undefined, per);
        counts.push({ periodo: per, total: res.total });
      }
      setAsigPorPeriodo(counts);
      const sig = counts.map((c) => c.total);
      setSignal(sig);

      const deps: { departamento: string; total: number }[] = await getDocentesPorDepartamento();
      const sortedDeps = deps.sort((a, b) => b.total - a.total).slice(0, 8);
      setDepStats(sortedDeps);
      const dSig = sortedDeps.map((d) => d.total);
      setDepSignal(dSig);

      // Transformada sobre la señal de asignaciones por periodo
      if (sig.length >= 2) {
        const t = laplaceDiscreta(sig, 0.1, 0.5);
        setTransform(t);
        const p = predecirFuturo(sig, 3);
        setPreds(p);
        const a = analizarComportamiento(sig);
        setAnalysis(a);
      }

      // Análisis de distribución docente
      if (dSig.length >= 2) {
        const da = analizarComportamiento(dSig);
        setDepAnalysis(da);
      }

      setRan(true);
    } catch (e) {
      Alert.alert("Error", "No se pudieron obtener los datos del sistema");
    } finally {
      setLoading(false);
    }
  };

  const maxSig = Math.max(...signal, 1);
  const maxDep = Math.max(...depSignal, 1);

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <NeonBackground />
      <ScrollView style={s.container} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={s.header}>
          <View style={s.headerBar} />
          <Text style={s.title}>{"ANALISIS LAPLACE"}</Text>
          <View style={s.headerBar} />
        </View>
        <Text style={s.subtitle}>{"Transformada de Laplace Discreta aplicada al sistema academico"}</Text>

        <View style={s.card}>
          <View style={s.cardHeader}>
            <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
            <Text style={s.cardHeaderTitle}>{"IMPLEMENTACION"}</Text>
          </View>
          <Text style={s.implItem}>{"> Señal de entrada: Se toma la cantidad de asignaciones registradas en cada periodo academico (2023-1 a 2026-1) como una señal discreta x[n], donde cada muestra n representa un semestre."}</Text>
          <Text style={s.implItem}>{"> Transformada: Se evalua X(s) = Σ x[n] · e^(-s·n) con s = σ + jω para obtener la representacion en el dominio de frecuencia compleja."}</Text>
          <Text style={s.implItem}>{"> Prediccion: Mediante analisis espectral se extraen la frecuencia dominante y la pendiente de tendencia lineal."}</Text>
          <Text style={s.implItem}>{"> Estabilidad: Se calculan los polos del sistema en el plano s. Si todos tienen parte real negativa (σ < 0), el sistema es estable."}</Text>
          <Text style={s.implItem}>{"> Carga docente: Se aplica la transformada a la distribucion de docentes por departamento."}</Text>
          <View style={{ marginTop: 14 }}>
            <NeonButton title={loading ? "ANALIZANDO..." : "EJECUTAR ANALISIS"} color={ACCENT} onPress={fetchAndAnalyze} />
          </View>
        </View>

        {loading && <ActivityIndicator size="large" color={ACCENT} style={{ marginTop: 30 }} />}

        {ran && !loading && (
          <>
            <View style={s.card}>
              <View style={s.cardHeader}>
                <View style={[s.accentBar, { backgroundColor: CYAN }]} />
                <Text style={s.cardHeaderTitle}>{"ASIGNACIONES POR PERIODO"}</Text>
              </View>
              <Text style={s.formula}>{"X(s) = Σ x[n] · e^(-s·n)"}</Text>
              {asigPorPeriodo.map((item, i) => (
                <View key={i} style={s.barRow}>
                  <Text style={s.barLabel}>{item.periodo}</Text>
                  <View style={s.barTrack}>
                    <View style={[s.barFill, { width: `${(item.total / maxSig) * 100}%`, backgroundColor: CYAN }]} />
                  </View>
                  <Text style={[s.barVal, { color: CYAN }]}>{item.total.toLocaleString()}</Text>
                </View>
              ))}
            </View>

            {transform && (
              <View style={s.card}>
                <View style={s.cardHeader}>
                  <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
                  <Text style={s.cardHeaderTitle}>{"TRANSFORMADA DE LAPLACE"}</Text>
                </View>
                <Text style={s.desc}>{"Evaluada en s = 0.1 + 0.5j sobre la señal de asignaciones"}</Text>
                <Row label="PARTE REAL" value={transform.real.toFixed(2)} />
                <Row label="PARTE IMAGINARIA" value={transform.imag.toFixed(2)} />
                <Row label="|X(s)| MAGNITUD" value={Math.sqrt(transform.real ** 2 + transform.imag ** 2).toFixed(2)} />
                <Row label="FASE" value={`${(Math.atan2(transform.imag, transform.real) * 180 / Math.PI).toFixed(1)}°`} />
              </View>
            )}

            {preds.length > 0 && (
              <View style={s.card}>
                <View style={s.cardHeader}>
                  <View style={[s.accentBar, { backgroundColor: GREEN }]} />
                  <Text style={s.cardHeaderTitle}>{"PREDICCION FUTURA"}</Text>
                </View>
                <Text style={s.desc}>{"Analisis espectral para extraer tendencia y componentes periodicas"}</Text>
                {preds.map((val, i) => (
                  <View key={i} style={s.barRow}>
                    <Text style={[s.barLabel, { color: GREEN }]}>{PERIODOS_FUTUROS[i] || `FUTURO ${i + 1}`}</Text>
                    <View style={s.barTrack}>
                      <View style={[s.barFill, { width: `${Math.min((Math.abs(val) / maxSig) * 100, 100)}%`, backgroundColor: GREEN }]} />
                    </View>
                    <Text style={[s.barVal, { color: GREEN }]}>{Math.round(val).toLocaleString()}</Text>
                  </View>
                ))}
              </View>
            )}

            {analysis && (
              <View style={s.card}>
                <View style={s.cardHeader}>
                  <View style={[s.accentBar, { backgroundColor: YELLOW }]} />
                  <Text style={s.cardHeaderTitle}>{"COMPORTAMIENTO DE ASIGNACIONES"}</Text>
                </View>
                <Row label="TENDENCIA" value={`${analysis.trend} (m=${analysis.slope})`} color={analysis.trend === "Creciente" ? GREEN : analysis.trend === "Decreciente" ? "#ff0055" : CYAN} />
                <Row label="PROMEDIO ASIG/PERIODO" value={analysis.mean.toString()} />
                <Row label="ENERGIA DE SEÑAL" value={analysis.energy.toString()} />
                <Row label="FREC. DOMINANTE" value={`${analysis.dominantFreq} rad`} />
                <Row label="PERIODO DOMINANTE" value={`${analysis.dominantPeriod} muestras`} />
                <Row label="AMPLITUD" value={analysis.amplitude.toString()} />
                <Row label="ESTABILIDAD" value={analysis.stability} color={analysis.stability === "Estable" || analysis.stability === "Constante" ? GREEN : "#ff0055"} />
                {analysis.poles.length > 0 && (
                  <View style={{ marginTop: 10 }}>
                    <Text style={s.label}>{"// POLOS EN EL PLANO S"}</Text>
                    {analysis.poles.map((p, i) => (
                      <Text key={i} style={s.poleText}>{`s${i + 1} = ${p.real} + ${p.imag}j`}</Text>
                    ))}
                  </View>
                )}
              </View>
            )}

            {depStats.length > 0 && (
              <View style={s.card}>
                <View style={s.cardHeader}>
                  <View style={[s.accentBar, { backgroundColor: YELLOW }]} />
                  <Text style={s.cardHeaderTitle}>{"DISTRIBUCION DOCENTE POR DEPARTAMENTO"}</Text>
                </View>
                <Text style={s.desc}>{"Señal discreta: cantidad de docentes por departamento"}</Text>
                {depStats.map((d, i) => (
                  <View key={i} style={s.barRow}>
                    <Text style={[s.barLabel, { flex: 2 }]} numberOfLines={1}>{d.departamento}</Text>
                    <View style={s.barTrack}>
                      <View style={[s.barFill, { width: `${(d.total / maxDep) * 100}%`, backgroundColor: YELLOW }]} />
                    </View>
                    <Text style={[s.barVal, { color: YELLOW }]}>{d.total.toLocaleString()}</Text>
                  </View>
                ))}
              </View>
            )}

            {depAnalysis && (
              <View style={s.card}>
                <View style={s.cardHeader}>
                  <View style={[s.accentBar, { backgroundColor: ACCENT }]} />
                  <Text style={s.cardHeaderTitle}>{"ANALISIS DE CARGA DOCENTE"}</Text>
                </View>
                <Text style={s.desc}>{"Transformada de Laplace aplicada a la distribucion de docentes"}</Text>
                <Row label="TENDENCIA" value={depAnalysis.trend} color={depAnalysis.trend === "Creciente" ? GREEN : depAnalysis.trend === "Decreciente" ? "#ff0055" : CYAN} />
                <Row label="PROMEDIO DOC/DEPTO" value={depAnalysis.mean.toString()} />
                <Row label="ENERGIA" value={depAnalysis.energy.toString()} />
                <Row label="ESTABILIDAD" value={depAnalysis.stability} color={depAnalysis.stability === "Estable" || depAnalysis.stability === "Constante" ? GREEN : "#ff0055"} />
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

function Row({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={s.resultRow}>
      <Text style={s.resultLabel}>{label}</Text>
      <Text style={[s.resultValue, color ? { color } : null]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 8, marginBottom: 4 },
  headerBar: { flex: 1, height: 1, backgroundColor: ACCENT + "30" },
  title: { color: ACCENT, fontSize: 16, fontWeight: "900", textShadowColor: ACCENT, textShadowRadius: 10, letterSpacing: 3 },
  subtitle: { color: MUTED, fontSize: 11, textAlign: "center", marginBottom: 18, marginTop: 4, fontFamily: "monospace" },
  card: { backgroundColor: SURFACE, borderRadius: 2, borderWidth: 1, borderColor: BORDER, padding: 16, marginBottom: 12 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 },
  accentBar: { width: 3, height: 18, borderRadius: 1 },
  cardHeaderTitle: { color: WHITE, fontSize: 11, fontWeight: "900", letterSpacing: 2 },
  desc: { color: MUTED, fontSize: 10, marginBottom: 12, lineHeight: 14, fontFamily: "monospace" },
  label: { color: MUTED, fontSize: 10, fontWeight: "800", marginBottom: 6, letterSpacing: 1 },
  formula: { color: CYAN, fontSize: 12, fontFamily: "monospace", marginBottom: 12, letterSpacing: 0.5 },
  implItem: { color: MUTED, fontSize: 11, lineHeight: 17, marginBottom: 8, paddingLeft: 0 },
  resultRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: BORDER },
  resultLabel: { color: MUTED, fontSize: 10, flex: 1, fontFamily: "monospace", letterSpacing: 0.5 },
  resultValue: { color: WHITE, fontSize: 12, fontWeight: "800", fontFamily: "monospace" },
  barRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  barLabel: { color: WHITE, fontSize: 10, fontWeight: "600", width: 50 },
  barTrack: { flex: 1, height: 8, backgroundColor: BORDER, borderRadius: 2, marginHorizontal: 6, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 2 },
  barVal: { fontSize: 10, fontWeight: "900", width: 45, textAlign: "right", fontFamily: "monospace" },
  poleText: { color: CYAN, fontSize: 11, fontFamily: "monospace", marginBottom: 2 },
});
