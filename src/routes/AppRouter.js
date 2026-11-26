import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { useCourses } from "../context/CourseContext";
import { colors, fonts } from "../styles/theme";

import Welcome from "../pages/Welcome";
import Register from "../pages/Register";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Home from "../pages/Home";
import Explore from "../pages/Explore";
import Classes from "../pages/Classes";
import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";
import ClassDetails from "../pages/ClassDetails";
import Player from "../pages/Player";
import Favorites from "../pages/Favorites";
import Settings from "../pages/Settings";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const icons = { Home: "home", Explorar: "compass", Aulas: "book-open", Perfil: "user" };

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: fonts.regular, fontSize: 11 },
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.border, height: 64, paddingBottom: 8, paddingTop: 6 },
        tabBarIcon: ({ color, size }) => <Feather name={icons[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Explorar" component={Explore} />
      <Tab.Screen name="Aulas" component={Classes} />
      <Tab.Screen name="Perfil" component={Profile} />
    </Tab.Navigator>
  );
}

export function AppRouter() {
  const { isLogged, ready } = useCourses();
  if (!ready) return null;
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      {isLogged ? (
        <>
          <Stack.Screen name="Tabs" component={Tabs} />
          <Stack.Screen name="Classes" component={Classes} />
          <Stack.Screen name="ClassDetails" component={ClassDetails} />
          <Stack.Screen name="Player" component={Player} />
          <Stack.Screen name="Favorites" component={Favorites} />
          <Stack.Screen name="Settings" component={Settings} />
          <Stack.Screen name="EditProfile" component={EditProfile} />
          <Stack.Screen name="ResetPassword" component={ResetPassword} />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="Register" component={Register} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
          <Stack.Screen name="ResetPassword" component={ResetPassword} />
        </>
      )}
    </Stack.Navigator>
  );
}
