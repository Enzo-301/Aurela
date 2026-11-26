import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCourses } from "../context/CourseContext";
import { colors, fonts } from "../styles/theme";

export function CourseRow({ course, showHeart }) {
  const navigation = useNavigation();
  const { favorites, toggleFavorite } = useCourses();
  return (
    <TouchableOpacity activeOpacity={0.9} style={s.card}
      onPress={() => navigation.navigate("ClassDetails", { id: course.id })}>
      <Image source={course.image} style={s.img} />
      <View style={{ flex: 1 }}>
        <View style={s.tag}><Text style={s.tagText}>{course.category.toUpperCase()}</Text></View>
        <Text style={s.title} numberOfLines={1}>{course.title}</Text>
        <Text style={s.sub}>{course.instructor} • {course.minutes} min</Text>
      </View>
      {showHeart && (
        <TouchableOpacity onPress={() => toggleFavorite(course.id)} style={{ alignSelf: "flex-start" }}>
          <Ionicons name={favorites.includes(course.id) ? "heart" : "heart-outline"} size={20} color={favorites.includes(course.id) ? colors.heart : colors.primaryDark} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 16, borderWidth: 1,
    borderColor: colors.border, padding: 12, marginBottom: 12, gap: 14, shadowColor: '#7A5A1E', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  img: { width: 84, height: 84, borderRadius: 12 },
  tag: { alignSelf: "flex-start", backgroundColor: colors.chip, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2, marginBottom: 6 },
  tagText: { fontFamily: fonts.medium, fontSize: 9, color: colors.primary, letterSpacing: 0.4 },
  title: { fontFamily: fonts.semiBold, fontSize: 15, color: colors.primaryDark },
  sub: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 4 },
});
