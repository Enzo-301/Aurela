import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";
import { colors, fonts } from "../styles/theme";

export default function Profile({ navigation }) {
  const { user, courses, favorites } = useCourses();
  const done = courses.filter((c) => c.progress >= 1).length + 12;

  const items = [
    { icon: "heart", label: "Favoritos", extra: `${favorites.length} aulas`, to: "Favorites" },
    { icon: "settings", label: "Configurações", to: "Settings" },
    { icon: "help-circle", label: "Ajuda e suporte", to: "Settings" },
  ];

  return (
    <SafeAreaView style={g.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={[g.pad, { paddingBottom: 24 }]} showsVerticalScrollIndicator={false}>
        <Text style={g.title}>Perfil</Text>
        <View style={{ alignItems: "center" }}>
          <Image source={{ uri: user.photo }} style={s.avatar} />
          <Text style={s.name}>{user.name}</Text>
          <Text style={g.text}>{user.email}</Text>
        </View>
        <Button title="Editar perfil" variant="outline" style={{ marginTop: 20, height: 50 }} onPress={() => navigation.navigate("EditProfile")} />

        <Text style={[g.h2, { marginTop: 28, marginBottom: 12 }]}>Sua jornada de bem-estar</Text>
        <View style={[g.card, s.stats]}>
          {[[done, "Aulas concluídas"], [180, "Minutos de paz"], [5, "Dias seguidos"]].map(([n, l]) => (
            <View key={l} style={{ alignItems: "center", flex: 1 }}>
              <Text style={s.num}>{n}</Text>
              <Text style={g.muted}>{l}</Text>
            </View>
          ))}
        </View>

        <View style={[g.card, { marginTop: 16 }]}>
          {items.map((it, i) => (
            <TouchableOpacity key={it.label} style={[s.item, i > 0 && s.sep]} onPress={() => navigation.navigate(it.to)}>
              <Feather name={it.icon} size={20} color={colors.primary} />
              <Text style={s.itemText}>{it.label}</Text>
              {it.extra && <Text style={g.muted}>{it.extra}</Text>}
              <Feather name="chevron-right" size={18} color={colors.primaryDark} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  avatar: { width: 92, height: 92, borderRadius: 46, marginBottom: 12 },
  name: { fontFamily: fonts.heading, fontSize: 24, color: colors.primaryDark },
  stats: { flexDirection: "row", paddingVertical: 18 },
  num: { fontFamily: fonts.heading, fontSize: 26, color: colors.primary },
  item: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16 },
  sep: { borderTopWidth: 1, borderTopColor: colors.border },
  itemText: { flex: 1, fontFamily: fonts.regular, fontSize: 15, color: colors.primaryDark },
});
