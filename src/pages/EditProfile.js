import { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { useCourses } from "../context/CourseContext";
import { g } from "../styles/global";

export default function EditProfile({ navigation }) {
  const { user, updateUser } = useCourses();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [birth, setBirth] = useState(user.birth);

  function handleSave() {
    if (!name || !email.includes("@")) return Alert.alert("Atenção", "Verifique nome e e-mail.");
    updateUser({ name, email, birth });
    navigation.goBack();
  }

  return (
    <SafeAreaView style={g.screen}>
      <Header />
      <ScrollView contentContainerStyle={[g.pad, { paddingBottom: 24 }]} keyboardShouldPersistTaps="handled">
        <Text style={g.title}>Editar perfil</Text>
        <View style={{ alignItems: "center", marginBottom: 24 }}>
          <Image source={{ uri: user.photo }} style={{ width: 92, height: 92, borderRadius: 46, marginBottom: 10 }} />
          <TouchableOpacity><Text style={g.link}>Alterar foto</Text></TouchableOpacity>
        </View>
        <Input label="Nome completo" value={name} onChangeText={setName} />
        <Input label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Input label="Data de nascimento" value={birth} onChangeText={setBirth} rightIcon="calendar" />
        <Text style={[g.muted, { marginBottom: 28, fontSize: 13 }]}>Seus dados são privados e ajudam a personalizar sua experiência.</Text>
        <Button title="Salvar alterações" onPress={handleSave} />
        <TouchableOpacity style={g.centerRow} onPress={() => navigation.goBack()}><Text style={g.link}>Cancelar</Text></TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
