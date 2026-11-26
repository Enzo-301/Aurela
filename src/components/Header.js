import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors, fonts } from "../styles/theme";

export function Header({ title, heart, onHeart }) {
  const navigation = useNavigation();
  return (
    <View style={s.row}>
      <TouchableOpacity style={s.circle} onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={20} color={colors.primaryDark} />
      </TouchableOpacity>
      {title && <Text style={s.title}>{title}</Text>}
      {onHeart ? (
        <TouchableOpacity style={s.circle} onPress={onHeart}>
          <Ionicons name={heart ? "heart" : "heart-outline"} size={20} color={heart ? colors.heart : colors.primaryDark} />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 40 }} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 24, paddingTop: 8 },
  circle: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#fff", borderWidth: 1,
    borderColor: colors.border, alignItems: "center", justifyContent: "center" },
  title: { fontFamily: fonts.regular, fontSize: 14, color: colors.text },
});
