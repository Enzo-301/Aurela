import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { courses as initialCourses } from "../data/courses";

const CourseContext = createContext();
const STORAGE_KEY = "@aurela:state";

export function CourseProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState({
    name: "Ana Silva",
    email: "ana.silva@gmail.com",
    birth: "12/05/1994",
    photo: "https://picsum.photos/seed/aurela-ana/200/200",
  });
  const [courses, setCourses] = useState(initialCourses);
  const [favorites, setFavorites] = useState(["1", "2", "3", "5"]);
  const [settings, setSettings] = useState({ reminders: true, news: false });

  // Carrega os dados salvos quando o app abre
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          if (saved.isLogged !== undefined) setIsLogged(saved.isLogged);
          if (saved.user) setUser(saved.user);
          if (saved.favorites) setFavorites(saved.favorites);
          if (saved.settings) setSettings(saved.settings);
          if (saved.progress) {
            setCourses((list) =>
              list.map((c) => ({ ...c, progress: saved.progress[c.id] ?? c.progress }))
            );
          }
        }
      } catch (e) {
        console.log("Erro ao carregar dados:", e);
      }
      setReady(true);
    })();
  }, []);

  // Salva sempre que algo importante muda
  useEffect(() => {
    if (!ready) return;
    const progress = Object.fromEntries(courses.map((c) => [c.id, c.progress]));
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ isLogged, user, favorites, settings, progress })
    ).catch((e) => console.log("Erro ao salvar dados:", e));
  }, [ready, isLogged, user, favorites, settings, courses]);

  const signIn = () => setIsLogged(true);
  const signUp = (name, email) => {
    setUser((u) => ({ ...u, name: name || u.name, email: email || u.email }));
    setIsLogged(true);
  };
  const signOut = () => setIsLogged(false);
  const updateUser = (data) => setUser((u) => ({ ...u, ...data }));

  const toggleFavorite = (id) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const setProgress = (id, progress) =>
    setCourses((list) => list.map((c) => (c.id === id ? { ...c, progress } : c)));

  const toggleSetting = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));

  return (
    <CourseContext.Provider
      value={{ ready, isLogged, user, courses, favorites, settings, signIn, signUp, signOut,
        updateUser, toggleFavorite, setProgress, toggleSetting }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export const useCourses = () => useContext(CourseContext);
