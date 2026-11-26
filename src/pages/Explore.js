import { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SearchBar } from "../components/SearchBar";
import { CourseRow } from "../components/CourseRow";
import { useCourses } from "../context/CourseContext";
import { categories } from "../data/courses";
import { g } from "../styles/global";
import { colors, fonts } from "../styles/theme";

export default function Explore({ navigation }) {
  const { courses } = useCourses();
  const [query, setQuery] = useState("");
  const q = query.toLowerCase();
  const results = courses.filter((c) => c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q));

  return (
    <SafeAreaView style={g.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={[g.pad, { paddingBottom: 24 }]} showsVerticalScrollIndicator={false}>
        <Text style={g.title}>Explorar</Text>
        <SearchBar value={query} onChangeText={setQuery} />

        {query ? (
          <View style={{ marginTop: 20 }}>{results.map((c) => <CourseRow key={c.id} course={c} />)}</View>
        ) : (
          <>
            <Text style={[g.h2, { marginTop: 24, marginBottom: 12 }]}>Encontre seu momento</Text>
            <View style={s.grid}>
              {categories.map((c) => (
                <TouchableOpacity key={c.id} activeOpacity={0.9} style={s.cat} onPress={() => navigation.navigate("Aulas")}>
                  <Image source={c.image} style={s.catImg} />
                  <Text style={s.catTitle}>{c.id}</Text>
                  <Text style={g.muted} numberOfLines={1}>{c.subtitle}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={[g.h2, { marginTop: 24, marginBottom: 12 }]}>Para você</Text>
            <CourseRow course={courses[0]} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  cat: { width: "48%", backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 8 },
  catImg: { width: "100%", height: 80, borderRadius: 10, marginBottom: 8 },
  catTitle: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.primaryDark },
});
