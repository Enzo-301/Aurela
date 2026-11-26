import { View, Text, Switch, ScrollView, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";
import { colors, fonts } from "../styles/theme";

export default function Settings({ navigation }) {
  const { settings, toggleSetting, signOut } = useCourses();
  const soon = () => Alert.alert("Em breve", "Esta função estará disponível em breve.");

  const Row = ({ icon, label, right, onPress, first }) => (
    <TouchableOpacity activeOpacity={onPress ? 0.7 : 1} onPress={onPress} style={[s.item, !first && s.sep]}>
      <Feather name={icon} size={20} color={colors.primary} />
      <Text style={s.label}>{label}</Text>
      {right}
    </TouchableOpacity>
  );
  const Chev = <Feather name="chevron-right" size={18} color={colors.primaryDark} />;
  const Sw = (key) => (
    <Switch value={settings[key]} onValueChange={() => toggleSetting(key)}
      trackColor={{ true: colors.primary, false: colors.track }} thumbColor="#fff" />
  );

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <ScrollView contentContainerStyle={[g.pad, { paddingBottom: 24 }]}>
        <Text style={g.title}>Configurações</Text>

        <Text style={s.section}>Preferências</Text>
        <View style={g.card}>
          <Row first icon="bell" label="Lembretes de prática" right={Sw("reminders")} />
          <Row icon="mail" label="Novidades da Aurela" right={Sw("news")} />
        </View>

        <Text style={s.section}>Conta e segurança</Text>
        <View style={g.card}>
          <Row first icon="lock" label="Alterar senha" right={Chev} onPress={() => navigation.navigate("ResetPassword")} />
          <Row icon="globe" label="Idioma" right={<><Text style={g.muted}>Português (BR)</Text>{Chev}</>} onPress={soon} />
        </View>

        <Text style={s.section}>Sobre a Aurela</Text>
        <View style={g.card}>
          <Row first icon="shield" label="Privacidade e termos" right={Chev} onPress={soon} />
          <Row icon="help-circle" label="Ajuda e suporte" right={Chev} onPress={soon} />
        </View>

        <Button title="Sair da conta" variant="outline" style={{ marginTop: 24 }} onPress={signOut} />
        <Text style={[g.muted, { textAlign: "center", marginTop: 12 }]}>Aurela • Versão 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  section: { fontFamily: fonts.heading, fontSize: 20, color: colors.primaryDark, marginTop: 20, marginBottom: 10 },
  item: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16 },
  sep: { borderTopWidth: 1, borderTopColor: colors.border },
  label: { flex: 1, fontFamily: fonts.medium, fontSize: 14, color: colors.primaryDark },
});
