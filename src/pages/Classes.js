import { useState } from "react";
import { View, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Chips } from "../components/Chips";
import { CourseRow } from "../components/CourseRow";
import { useCourses } from "../context/CourseContext";
import { styles } from "../styles/Classes.styles";
import { g } from "../styles/global";

const FILTERS = ["Todas", "Yoga", "Meditação", "Respiração"];

export default function Classes() {
  const { courses } = useCourses();
  const [filter, setFilter] = useState("Todas");
  const data = filter === "Todas" ? courses : courses.filter((c) => c.category === filter);

  return (
    <SafeAreaView style={g.screen} edges={["top"]}>
      <Header />
      <View style={styles.head}>
        <Text style={g.title}>Aulas</Text>
        <Chips options={FILTERS} value={filter} onChange={setFilter} />
      </View>
      <FlatList data={data} keyExtractor={(c) => c.id} contentContainerStyle={styles.list}
        renderItem={({ item }) => <CourseRow course={item} />} showsVerticalScrollIndicator={false} />
    </SafeAreaView>
  );
}
