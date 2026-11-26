import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { AppRouter } from "./src/routes/AppRouter";
import {
  Poppins_600SemiBold,
  Poppins_500Medium,
  Poppins_400Regular,
  useFonts,
} from "@expo-google-fonts/poppins";
import { PlayfairDisplay_600SemiBold } from "@expo-google-fonts/playfair-display";
import { CourseProvider } from "./src/context/CourseContext";

export default function App() {
  const [fontsLoaded] = useFonts({
    poppinsSemiBold: Poppins_600SemiBold,
    poppinsMedium: Poppins_500Medium,
    poppinsRegular: Poppins_400Regular,
    playfair: PlayfairDisplay_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <CourseProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <AppRouter />
        </NavigationContainer>
      </CourseProvider>
    </SafeAreaProvider>
  );
}
