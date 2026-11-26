import { useState } from "react";
import { View, Text, ScrollView, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";

export default function Login({ navigation }) {
  const { signIn } = useCourses();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  function handleLogin() {
    if (!email.includes("@") || !pass) return Alert.alert("Atenção", "Informe e-mail e senha.");
    signIn();
  }

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <ScrollView contentContainerStyle={g.pad} keyboardShouldPersistTaps="handled">
        <Text style={g.title}>Entrar</Text>
        <Input label="E-mail" placeholder="Seu e-mail cadastrado" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input label="Senha" placeholder="Sua senha" secure value={pass} onChangeText={setPass} />
        <TouchableOpacity style={{ alignSelf: "flex-end" }} onPress={() => navigation.navigate("ForgotPassword")}>
          <Text style={g.link}>Esqueceu a senha?</Text>
        </TouchableOpacity>
      </ScrollView>
      <View style={g.footer}>
        <Button title="Entrar" onPress={handleLogin} />
        <View style={g.centerRow}>
          <Text style={g.text}>Não tem conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}><Text style={g.link}>Criar conta</Text></TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
