import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";
import { colors, fonts } from "../styles/theme";

export default function ClassDetails({ route, navigation }) {
  const { courses, favorites, toggleFavorite } = useCourses();
  const course = courses.find((c) => c.id === route.params.id);
  const pct = Math.round(course.progress * 100);
  const resumeAt = Math.round(course.progress * course.minutes);

  return (
    <SafeAreaView style={g.screen}>
      <Header title="Detalhes da aula" heart={favorites.includes(course.id)} onHeart={() => toggleFavorite(course.id)} />
      <ScrollView contentContainerStyle={[g.pad, { paddingTop: 16 }]} showsVerticalScrollIndicator={false}>
        <Image source={course.image} style={s.img} />
        <View style={s.tag}><Text style={s.tagText}>{course.category.toUpperCase()}</Text></View>
        <Text style={s.title}>{course.title}</Text>
        <Text style={g.text}>Por {course.instructor}</Text>
        <View style={[g.row, { gap: 8, marginTop: 10 }]}>
          <Feather name="clock" size={16} color={colors.muted} />
          <Text style={g.text}>{course.minutes} min  •  Todos os níveis</Text>
        </View>
        {pct > 0 && (
          <>
            <View style={s.track}><View style={[s.fill, { width: `${pct}%` }]} /></View>
            <Text style={g.muted}>{pct}% concluído • Continue aos {resumeAt}:00</Text>
          </>
        )}
        <Text style={[g.h2, { marginTop: 20, marginBottom: 8 }]}>Uma pausa no meio do caos</Text>
        <Text style={g.text}>{course.description}</Text>
        <View style={s.tip}>
          <Feather name="headphones" size={22} color={colors.primary} />
          <Text style={[g.text, { flex: 1, fontSize: 13 }]}>Encontre um lugar tranquilo e, se puder, use fones de ouvido.</Text>
        </View>
      </ScrollView>
      <View style={g.footer}>
        <Button title={pct > 0 ? "Continuar aula" : "Começar aula"} onPress={() => navigation.navigate("Player", { id: course.id })} />
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  img: { width: "100%", height: 176, borderRadius: 16, marginBottom: 16 },
  tag: { alignSelf: "flex-start", backgroundColor: colors.chip, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2, marginBottom: 8 },
  tagText: { fontFamily: fonts.medium, fontSize: 9, color: colors.primary },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.primaryDark, marginBottom: 4 },
  track: { height: 4, borderRadius: 2, backgroundColor: colors.track, marginTop: 14, marginBottom: 6 },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.primary },
  tip: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: colors.chip, borderRadius: 14, padding: 16, marginTop: 20 },
});
