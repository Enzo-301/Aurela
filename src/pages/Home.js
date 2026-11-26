import { useState } from "react";
import { View, Text, Image, ScrollView, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SearchBar } from "../components/SearchBar";
import { CourseRow } from "../components/CourseRow";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";
import { colors, fonts } from "../styles/theme";

export default function Home({ navigation }) {
  const { user, courses } = useCourses();
  const [query, setQuery] = useState("");
  const q = query.toLowerCase();
  const match = (c) => c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q);

  const watching = courses.filter((c) => c.progress > 0 && c.progress < 1 && match(c));
  const popular = courses.filter((c) => c.popular && match(c));

  return (
    <SafeAreaView style={g.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={[g.pad, s.top]}>
          <View>
            <Text style={s.hello}>Olá, {user.name.split(" ")[0]}</Text>
            <Text style={g.text}>Encontre sua paz interior hoje.</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("Perfil")}>
            <Image source={{ uri: user.photo }} style={s.avatar} />
          </TouchableOpacity>
        </View>

        <View style={g.pad}><SearchBar value={query} onChangeText={setQuery} /></View>

        <Text style={[g.h2, g.pad, { marginTop: 24, marginBottom: 12 }]}>Continue assistindo</Text>
        <FlatList horizontal data={watching} keyExtractor={(c) => c.id} showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24, gap: 14 }}
          renderItem={({ item }) => (
            <TouchableOpacity activeOpacity={0.9} style={s.watch}
              onPress={() => navigation.navigate("ClassDetails", { id: item.id })}>
              <Image source={item.image} style={s.watchImg} />
              <Text style={s.watchTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={g.muted}>Por {item.instructor}</Text>
              <View style={s.track}><View style={[s.fill, { width: `${item.progress * 100}%` }]} /></View>
              <Text style={g.muted}>{Math.round(item.progress * 100)}% concluído</Text>
            </TouchableOpacity>
          )} />

        <View style={[g.sectionRow, g.pad]}>
          <Text style={g.h2}>Populares da semana</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Classes")}><Text style={[g.text, { fontFamily: fonts.medium, color: colors.primary }]}>Ver tudo</Text></TouchableOpacity>
        </View>
        <View style={g.pad}>{popular.map((c) => <CourseRow key={c.id} course={c} />)}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12, marginBottom: 20 },
  hello: { fontFamily: fonts.heading, fontSize: 28, color: colors.primaryDark },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  watch: { width: 220, backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 10 },
  watchImg: { width: "100%", height: 100, borderRadius: 10, marginBottom: 10 },
  watchTitle: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.primaryDark },
  track: { height: 4, borderRadius: 2, backgroundColor: colors.track, marginTop: 10, marginBottom: 6 },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.primary },
});
