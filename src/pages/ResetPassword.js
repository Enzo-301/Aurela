import { useState } from "react";
import { View, Text, ScrollView, Alert, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { g } from "../styles/global";
import { colors } from "../styles/theme";

export default function ResetPassword({ navigation }) {
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSave() {
    const strong = pass.length >= 8 && /[A-Za-z]/.test(pass) && /\d/.test(pass);
    if (!strong) return Alert.alert("Atenção", "Use pelo menos 8 caracteres, incluindo letras e números.");
    if (pass !== confirm) return Alert.alert("Atenção", "As senhas não conferem.");
    Alert.alert("Pronto!", "Senha alterada com sucesso.", [{ text: "OK", onPress: () => navigation.navigate("Login") }]);
  }

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <ScrollView contentContainerStyle={g.pad}>
        <Text style={g.title}>Redefinir senha</Text>
        <Text style={[g.text, { marginBottom: 28 }]}>Crie uma nova senha para voltar ao seu momento de bem-estar.</Text>
        <Input label="Nova senha" placeholder="Escolha uma senha forte" secure value={pass} onChangeText={setPass} />
        <Input label="Confirmar nova senha" placeholder="Digite a senha novamente" secure value={confirm} onChangeText={setConfirm} />
        <View style={[g.row, { gap: 10, marginBottom: 28 }]}>
          <Feather name="shield" size={18} color={colors.primary} />
          <Text style={[g.muted, { flex: 1, fontSize: 13 }]}>Use pelo menos 8 caracteres, incluindo letras e números.</Text>
        </View>
        <Button title="Salvar nova senha" onPress={handleSave} />
        <TouchableOpacity style={g.centerRow} onPress={() => navigation.navigate("Login")}>
          <Text style={g.link}>Voltar para entrar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
