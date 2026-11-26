import { useState } from "react";
import { View, Text, ScrollView, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { g } from "../styles/global";

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = useState("");

  function handleSend() {
    if (!email.includes("@")) return Alert.alert("Atenção", "Informe um e-mail válido.");
    Alert.alert("Link enviado", "Confira sua caixa de entrada.", [
      { text: "OK", onPress: () => navigation.navigate("ResetPassword") },
    ]);
  }

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <ScrollView contentContainerStyle={g.pad}>
        <Text style={g.title}>Recuperar senha</Text>
        <Text style={[g.text, { marginBottom: 28 }]}>
          Tudo bem esquecer. Informe seu e-mail cadastrado e enviaremos um link para você criar uma nova senha.
        </Text>
        <Input label="E-mail" placeholder="Seu e-mail cadastrado" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Text style={g.muted}>Se não encontrar o e-mail, confira também sua caixa de spam.</Text>
        <View style={{ height: 28 }} />
        <Button title="Enviar link de recuperação" onPress={handleSend} />
        <View style={g.centerRow}>
          <Text style={g.text}>Lembrou sua senha? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}><Text style={g.link}>Entrar</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
