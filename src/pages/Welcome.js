import { View, Text, ImageBackground, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../components/Button";
import { fonts } from "../styles/theme";

export default function Welcome({ navigation }) {
  return (
    <ImageBackground source={{ uri: "https://picsum.photos/seed/aurela-forest/800/1600" }} style={{ flex: 1 }}>
      <View style={s.overlay}>
        <SafeAreaView style={{ flex: 1, justifyContent: "space-between" }}>
          <View style={s.center}>
            <View style={s.logo}><Feather name="aperture" size={30} color="#fff" /></View>
            <Text style={s.brand}>Aurela</Text>
            <Text style={s.tag}>Descubra o seu melhor momento.</Text>
          </View>
          <View style={s.buttons}>
            <Button title="Criar conta" onPress={() => navigation.navigate("Register")} />
            <Button title="Entrar" variant="outline" light onPress={() => navigation.navigate("Login")} />
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(8,80,50,0.42)" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  logo: { width: 68, height: 68, borderRadius: 34, backgroundColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center" },
  brand: { fontFamily: fonts.heading, fontSize: 44, color: "#fff", marginTop: 20 },
  tag: { fontFamily: fonts.regular, fontSize: 16, color: "#fff", marginTop: 12 },
  buttons: { paddingHorizontal: 24, paddingBottom: 24, gap: 16 },
});
