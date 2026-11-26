import { ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, fonts } from "../styles/theme";

export function Chips({ options, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingRight: 24 }} style={{ flexGrow: 0 }}>
      {options.map((o) => (
        <TouchableOpacity key={o} onPress={() => onChange(o)} style={[s.chip, value === o && s.active]}>
          <Text style={[s.text, value === o && { color: "#fff", fontFamily: fonts.medium }]}>{o}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  chip: { paddingHorizontal: 18, height: 38, borderRadius: 19, backgroundColor: "#fff", borderWidth: 1,
    borderColor: colors.border, justifyContent: "center" },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { fontFamily: fonts.regular, fontSize: 14, color: colors.text },
});
