import { Pressable, Text, StyleSheet, PressableProps, ViewStyle, TextStyle } from "react-native";

interface NeonButtonProps extends PressableProps {
  title: string;
  color: string;
  textColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

// Simplified button - no animations to prevent keyboard lag
export default function NeonButton({ title, color, style, textStyle, ...props }: NeonButtonProps) {
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        s.btn,
        { borderColor: color },
        style,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[s.text, { color }, textStyle]}>{title}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: {
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderWidth: 2,
    backgroundColor: "#ffffff",
  },
  text: {
    textAlign: "center",
    fontWeight: "800",
    fontSize: 13,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});
