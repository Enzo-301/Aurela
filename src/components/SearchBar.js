import { View, TextInput, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors, fonts } from "../styles/theme";

export function SearchBar({ value, onChangeText }) {
  return (
    <View style={s.box}>
      <Feather name="search" size={18} color={colors.primaryDark} />
      <TextInput style={s.input} placeholder="Buscar aulas, instrutores..." placeholderTextColor="#9AA19A"
        value={value} onChangeText={onChangeText} />
    </View>
  );
}

const s = StyleSheet.create({
  box: { flexDirection: "row", alignItems: "center", gap: 12, height: 52, borderRadius: 26, backgroundColor: "#fff",
    borderWidth: 1, borderColor: colors.border, paddingHorizontal: 20 },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 15, color: colors.text },
});
