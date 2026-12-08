"use client";

import Home from "@/utils/home.json";
import Settings from "@/utils/settings.json";
import Games from "@/utils/games.json";
import CustomDrill from "@/utils/settingsDrill.json";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useSettings } from "./SettingsContext";
import { getKanji } from "../services/kantankanji-services";
import { useNavigation } from "./NavigationContext";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const { settings } = useSettings();
  const { currentRoute } = useNavigation();
  const [textArray, setTextArray] = useState([]);
  const [kanji, setKanji] = useState([]);
  const [isJp, setIsJp] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadKanji = async () => {
      try {
        setKanji(await getKanji());
      } catch (error) {
        console.error(error);
      } finally {
        setIsHydrated(true);
      }
    };
    loadKanji();
  }, []);

  const checkTab = (tab) => {
    switch (tab) {
      case "settings":
        return Settings;
      case "games":
        return Games;
      case "customDrill":
        return CustomDrill;
      default:
        return Home;
    }
  };

  useEffect(() => {
    const checkLanguage = () => {
      if (settings.general["language"] === "english") {
        setTextArray(checkTab(currentRoute).english);
        setIsJp(false);
      } else if (settings.general["language"] === "japanese") {
        setTextArray(checkTab(currentRoute).japanese);
        setIsJp(true);
      }
    };
    checkLanguage();
  }, [settings, currentRoute]);

  return (
    <LanguageContext.Provider
      value={{ textArray, setTextArray, kanji, isJp, isHydrated }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used in LanguageContext");
  }

  return context;
}
