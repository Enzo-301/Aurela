import { useState } from "react";
import { View, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Chips } from "../components/Chips";
import { CourseRow } from "../components/CourseRow";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";

export default function Favorites() {
  const { courses, favorites } = useCourses();
  const [filter, setFilter] = useState("Todas");
  const saved = courses.filter((c) => favorites.includes(c.id) && (filter === "Todas" || c.category === filter));

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <View style={{ paddingLeft: 24 }}>
        <Text style={g.title}>Favoritos</Text>
        <Text style={[g.text, { marginTop: -10, marginBottom: 16 }]}>Seus momentos favoritos, sempre por perto.</Text>
        <Chips options={["Todas", "Yoga", "Meditação"]} value={filter} onChange={setFilter} />
        <Text style={[g.muted, { marginVertical: 14 }]}>{favorites.length} aulas salvas</Text>
      </View>
      <FlatList data={saved} keyExtractor={(c) => c.id} contentContainerStyle={{ paddingHorizontal: 24 }}
        renderItem={({ item }) => <CourseRow course={item} showHeart />} />
    </SafeAreaView>
  );
}
