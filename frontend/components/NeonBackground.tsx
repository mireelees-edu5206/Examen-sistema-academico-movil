import { View, StyleSheet } from "react-native";

const COLORS = ["#00e5ff", "#ff0055", "#00ff9d", "#a855f7", "#ffb800"];

// Hex shape component
function Hex({ size, color, style }: { size: number; color: string; style?: any }) {
  return (
    <View style={[{ width: size, height: size, justifyContent: "center", alignItems: "center" }, style]}>
      <View style={{ width: size, height: size * 0.58, borderWidth: 1.5, borderColor: color }} />
      <View style={{ position: "absolute", top: -size * 0.14, width: 0, height: 0, borderLeftWidth: size / 2, borderRightWidth: size / 2, borderBottomWidth: size * 0.14, borderLeftColor: "transparent", borderRightColor: "transparent", borderBottomColor: color }} />
      <View style={{ position: "absolute", bottom: -size * 0.14, width: 0, height: 0, borderLeftWidth: size / 2, borderRightWidth: size / 2, borderTopWidth: size * 0.14, borderLeftColor: "transparent", borderRightColor: "transparent", borderTopColor: color }} />
    </View>
  );
}

// Diamond shape
function Diamond({ size, color, style }: { size: number; color: string; style?: any }) {
  return (
    <View style={[{ width: size, height: size, transform: [{ rotate: "45deg" }], borderWidth: 1.5, borderColor: color }, style]} />
  );
}

// Static neon particles - NO animations to prevent keyboard lag
export default function NeonBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Ambient neon orbs - static */}
      <View style={[st.orb, { top: "10%", left: "5%", backgroundColor: "#00e5ff" }]} />
      <View style={[st.orb, { top: "40%", right: "10%", backgroundColor: "#ff0055" }]} />
      <View style={[st.orb, { bottom: "20%", left: "15%", backgroundColor: "#a855f7" }]} />
      <View style={[st.orb, { bottom: "30%", right: "20%", backgroundColor: "#00ff9d" }]} />

      {/* Static grid lines */}
      <View style={st.gridH1} />
      <View style={st.gridH2} />
      <View style={st.gridH3} />
      <View style={st.gridH4} />
      <View style={st.gridV1} />
      <View style={st.gridV2} />
      <View style={st.gridV3} />

      {/* Static neon particles - hexagons */}
      <Hex size={20} color={COLORS[0]} style={[st.particle, { top: "15%", left: "20%", opacity: 0.6 }]} />
      <Hex size={16} color={COLORS[1]} style={[st.particle, { top: "25%", left: "70%", opacity: 0.5 }]} />
      <Hex size={22} color={COLORS[2]} style={[st.particle, { top: "45%", left: "30%", opacity: 0.55 }]} />
      <Hex size={18} color={COLORS[3]} style={[st.particle, { top: "60%", left: "80%", opacity: 0.5 }]} />
      <Hex size={14} color={COLORS[4]} style={[st.particle, { top: "75%", left: "25%", opacity: 0.6 }]} />

      {/* Static diamonds */}
      <Diamond size={12} color={COLORS[0]} style={[st.particle, { top: "20%", left: "50%", opacity: 0.5 }]} />
      <Diamond size={10} color={COLORS[2]} style={[st.particle, { top: "50%", left: "15%", opacity: 0.4 }]} />
      <Diamond size={14} color={COLORS[1]} style={[st.particle, { top: "70%", left: "60%", opacity: 0.5 }]} />
      <Diamond size={8} color={COLORS[4]} style={[st.particle, { top: "35%", left: "85%", opacity: 0.45 }]} />

      {/* Static dots with glow */}
      <View style={[st.dot, { top: "30%", left: "35%", backgroundColor: COLORS[0] }]} />
      <View style={[st.dot, { top: "55%", left: "75%", backgroundColor: COLORS[2] }]} />
      <View style={[st.dot, { top: "80%", left: "45%", backgroundColor: COLORS[3] }]} />
      <View style={[st.dot, { top: "40%", left: "10%", backgroundColor: COLORS[1] }]} />
    </View>
  );
}

const st = StyleSheet.create({
  orb: { position: "absolute", width: 200, height: 200, borderRadius: 100, opacity: 0.08 },
  gridH1: { position: "absolute", left: 0, right: 0, top: "20%", height: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  gridH2: { position: "absolute", left: 0, right: 0, top: "40%", height: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  gridH3: { position: "absolute", left: 0, right: 0, top: "60%", height: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  gridH4: { position: "absolute", left: 0, right: 0, top: "80%", height: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  gridV1: { position: "absolute", top: 0, bottom: 0, left: "25%", width: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  gridV2: { position: "absolute", top: 0, bottom: 0, left: "50%", width: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  gridV3: { position: "absolute", top: 0, bottom: 0, left: "75%", width: 1, backgroundColor: "#00e5ff", opacity: 0.06 },
  particle: { position: "absolute" },
  dot: { position: "absolute", width: 8, height: 8, borderRadius: 4, opacity: 0.7, shadowColor: "#00e5ff", shadowRadius: 8, shadowOpacity: 0.8, elevation: 4 },
});
