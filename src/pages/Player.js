import { useEffect, useRef, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";
import { colors, fonts } from "../styles/theme";

const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const SPEEDS = [1, 1.25, 1.5, 2];

export default function Player({ route, navigation }) {
  const { courses, favorites, toggleFavorite, setProgress } = useCourses();
  const course = courses.find((c) => c.id === route.params.id);
  const total = course.minutes * 60;

  const [pos, setPos] = useState(course.progress * total);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [captions, setCaptions] = useState(false);
  const posRef = useRef(pos);
  posRef.current = pos;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setPos((p) => Math.min(total, p + speed)), 1000);
    return () => clearInterval(id);
  }, [playing, speed, total]);

  useEffect(() => () => setProgress(course.id, Math.min(1, posRef.current / total)), []);

  const skip = (d) => setPos((p) => Math.max(0, Math.min(total, p + d)));
  const finish = () => { setProgress(course.id, 1); navigation.popToTop ? navigation.goBack() : navigation.goBack(); };

  return (
    <SafeAreaView style={g.screen}>
      <Header title="Sua prática" heart={favorites.includes(course.id)} onHeart={() => toggleFavorite(course.id)} />
      <View style={[g.pad, { flex: 1, paddingTop: 16 }]}>
        <Image source={course.image} style={s.img} />
        <View style={s.tag}><Text style={s.tagText}>{course.category.toUpperCase()}</Text></View>
        <Text style={s.title}>{course.title}</Text>
        <Text style={g.text}>Por {course.instructor}</Text>

        <View style={s.track}><View style={[s.fill, { width: `${(pos / total) * 100}%` }]} /></View>
        <View style={s.times}><Text style={g.muted}>{fmt(pos)}</Text><Text style={g.muted}>{fmt(total)}</Text></View>

        <View style={s.controls}>
          <TouchableOpacity style={s.skip} onPress={() => skip(-15)}>
            <Ionicons name="reload-outline" size={26} color={colors.primaryDark} style={{ transform: [{ scaleX: -1 }] }} />
            <Text style={g.muted}>15 s</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.play} onPress={() => setPlaying(!playing)}>
            <Ionicons name={playing ? "pause" : "play"} size={32} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={s.skip} onPress={() => skip(15)}>
            <Ionicons name="reload-outline" size={26} color={colors.primaryDark} />
            <Text style={g.muted}>15 s</Text>
          </TouchableOpacity>
        </View>

        <View style={s.bottom}>
          <TouchableOpacity onPress={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}>
            <Text style={g.text}>{speed}× Velocidade</Text>
          </TouchableOpacity>
          <TouchableOpacity style={g.row} onPress={() => setCaptions(!captions)}>
            <Feather name="type" size={16} color={captions ? colors.primary : colors.primaryDark} />
            <Text style={[g.text, { marginLeft: 6, color: captions ? colors.primary : colors.text }]}>Legendas</Text>
          </TouchableOpacity>
        </View>
        {captions && <Text style={[g.text, { textAlign: "center", marginTop: 16 }]}>Observe a respiração e acolha seus pensamentos.</Text>}
      </View>
      <View style={g.footer}><Button title="Concluir aula" variant="outline" onPress={finish} /></View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  img: { width: "100%", height: 200, borderRadius: 16, marginBottom: 16 },
  tag: { alignSelf: "flex-start", backgroundColor: colors.chip, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2, marginBottom: 8 },
  tagText: { fontFamily: fonts.medium, fontSize: 9, color: colors.primary },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.primaryDark },
  track: { height: 4, borderRadius: 2, backgroundColor: colors.track, marginTop: 22 },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.primary },
  times: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  controls: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 36, marginTop: 24 },
  skip: { alignItems: "center" },
  play: { width: 66, height: 66, borderRadius: 33, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  bottom: { flexDirection: "row", justifyContent: "space-between", marginTop: 28 },
});
