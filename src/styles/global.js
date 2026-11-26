import { StyleSheet } from "react-native";
import { colors, fonts } from "./theme";

export const g = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: 24 },
  title: { fontFamily: fonts.heading, fontSize: 32, color: colors.primaryDark, marginTop: 16, marginBottom: 20 },
  h2: { fontFamily: fonts.heading, fontSize: 20, color: colors.primaryDark },
  text: { fontFamily: fonts.regular, fontSize: 14, color: colors.text, lineHeight: 21 },
  muted: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  link: { fontFamily: fonts.medium, color: colors.primary, textDecorationLine: "underline" },
  centerRow: { flexDirection: "row", justifyContent: "center", marginTop: 16 },
  footer: { paddingHorizontal: 24, paddingBottom: 24 },
  card: { backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, shadowColor: '#7A5A1E', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  row: { flexDirection: "row", alignItems: "center" },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20, marginBottom: 12 },
});
