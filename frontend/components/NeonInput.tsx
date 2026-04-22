import { TextInput, TextInputProps, StyleSheet, StyleProp, TextStyle } from "react-native";

interface NeonInputProps extends Omit<TextInputProps, "style"> {
  accentColor: string;
  style?: StyleProp<TextStyle>;
}

// Simplified input - no animations to prevent keyboard lag
export default function NeonInput({ accentColor, style, ...props }: NeonInputProps) {
  return (
    <TextInput
      {...props}
      style={[s.base, { borderColor: accentColor }, style]}
    />
  );
}

const s = StyleSheet.create({
  base: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#ffffff",
    color: "#1a1a2e",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 10,
  },
});
