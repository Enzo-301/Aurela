import { useState } from "react";
import { View, Text, ScrollView, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";

export default function Register({ navigation }) {
  const { signUp } = useCourses();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleRegister() {
    if (!name || !email.includes("@")) return Alert.alert("Atenção", "Preencha nome e e-mail válidos.");
    if (pass.length < 8) return Alert.alert("Atenção", "A senha deve ter pelo menos 8 caracteres.");
    if (pass !== confirm) return Alert.alert("Atenção", "As senhas não conferem.");
    signUp(name, email);
  }

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <ScrollView contentContainerStyle={g.pad} keyboardShouldPersistTaps="handled">
        <Text style={g.title}>Criar conta</Text>
        <Input label="Nome completo" placeholder="Ex: Ana Silva" value={name} onChangeText={setName} />
        <Input label="E-mail" placeholder="ana.silva@gmail.com" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <Input label="Senha" placeholder="Escolha uma senha forte" secure value={pass} onChangeText={setPass} />
        <Input label="Confirmar senha" placeholder="Digite a senha novamente" secure value={confirm} onChangeText={setConfirm} />
      </ScrollView>
      <View style={g.footer}>
        <Button title="Cadastrar" onPress={handleRegister} />
        <View style={g.centerRow}>
          <Text style={g.text}>Já tem conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}><Text style={g.link}>Entrar</Text></TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
