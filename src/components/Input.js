import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors, fonts } from "../styles/theme";

export function Input({ label, secure, rightIcon, ...props }) {
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={s.wrap}>
      <Text style={s.label}>{label}</Text>
      <View style={s.box}>
        <TextInput
          style={s.input}
          placeholderTextColor="#9AA19A"
          secureTextEntry={hidden}
          autoCapitalize="none"
          {...props}
        />
        {secure && (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Feather name={hidden ? "eye-off" : "eye"} size={20} color={colors.primaryDark} />
          </TouchableOpacity>
        )}
        {rightIcon && <Feather name={rightIcon} size={20} color={colors.primaryDark} />}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginBottom: 18 },
  label: { fontFamily: fonts.medium, fontSize: 13, color: colors.primaryDark, marginBottom: 8 },
  box: { flexDirection: "row", alignItems: "center", height: 54, borderRadius: 27, backgroundColor: "#fff",
    borderWidth: 1, borderColor: colors.border, paddingHorizontal: 20 },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 15, color: colors.text },
});
