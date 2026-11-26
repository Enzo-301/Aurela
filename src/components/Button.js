import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, fonts } from "../styles/theme";

export function Button({ title, onPress, variant = "primary", light, style }) {
  const outline = variant === "outline";
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[s.btn, outline ? s.outline : s.primary, light && s.light, style]}
    >
      <Text style={[s.text, outline && { color: light ? "#fff" : colors.primary }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn: { height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  primary: { backgroundColor: colors.primary, shadowColor: colors.primary, shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  outline: { backgroundColor: "#fff", borderWidth: 1, borderColor: colors.border },
  light: { backgroundColor: "transparent", borderColor: "#fff", borderWidth: 1.5 },
  text: { fontFamily: fonts.medium, fontSize: 16, color: "#fff" },
});
