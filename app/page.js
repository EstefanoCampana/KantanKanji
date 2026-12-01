"use client";

import { useCallback } from "react";
import { useNavigation } from "./context/NavigationContext";
import { useKeyboard } from "./context/KeyboardContext";
import { useMenuNavigation } from "./hooks/useMenuNavigation";
import { useMediaQuery } from "@/components/UseMediaQuery";
import { useLanguage } from "./context/LanguageContext";
import { useSettings } from "./context/SettingsContext";

import BackButton from "@/components/BackButton";
import KanaDrill from "@/components/KanaDrill/KanaDrill";
import KanaDrillMenu from "@/components/KanaDrill/KanaDrillMenu";
import KanaDrillSettings from "@/components/KanaDrill/KanaDrillSettings";

import Help from "@/components/Help";
import Game from "@/components/Games";
import GeneralSettings from "@/components/GeneralSettings";

import SentenceStructure from "@/components/SentenceStructure";
import ParticlePractice from "@/components/ParticlePractice";

import { MainTitle, Text, Title } from "@/components/Text";
import Loading from "@/components/Loading";
import {
  LetterE,
  LetterN,
  LetterR,
  LetterT,
  MouseLeft,
  RectangleHorizontal,
  SquareChevronDown,
  SquareChevronLeft,
  SquareChevronRight,
  SquareChevronUp,
} from "lucide-react";

const OPTIONS = ["Start", "Settings", "Help"];

export default function Home() {
  const { currentRoute, navigate } = useNavigation();
  const small = useMediaQuery("(max-width: 768px)");
  const { textArray, isHydrated } = useLanguage();

  const { selected, setSelected, moveSelection } = useMenuNavigation(
    OPTIONS.length,
  );

  const selectOption = useCallback(
    (option) => {
      console.log("Selected:", option);
      const routes = {
        0: "games",
        1: "settings",
        2: "help",
      };

      if (routes[option]) {
        navigate(routes[option]);
      }
    },
    [navigate],
  );
  const handleKeyboard = useCallback(
    (event) => {
      switch (event.key.toLowerCase()) {
        case "enter":
          selectOption(selected);
          break;

        case "arrowup":
          moveSelection("up");
          break;

        case "arrowdown":
          moveSelection("down");
          break;

        default:
          break;
      }
    },
    [selected, selectOption, moveSelection],
  );

  useKeyboard(handleKeyboard, currentRoute === "home");
  if (!isHydrated) return <Loading />;
  return (
    <main className="flex flex-col items-center min-h-screen p-2 overflow-hidden">
      <div className="flex flex-1 w-full flex-col bg-amber-50 p-10 rounded-2xl overflow-hidden">
        {currentRoute === "home" && (
          <div className="flex flex-1 flex-col justify-evenly items-center">
            <div className="flex flex-row text-center mt-10 md:mt-0">
              <MainTitle text={textArray[0]} small={small} />
            </div>
            <div className="w-full h-full md:w-1/2 my-auto">
              <Option
                text={textArray[1]}
                selected={selected === 0}
                action={() => {
                  setSelected(0);
                  selectOption(0);
                }}
              />
              <Option
                text={textArray[2]}
                selected={selected === 1}
                action={() => {
                  setSelected(1);
                  selectOption(1);
                }}
              />
              <Option
                text={textArray[3]}
                selected={selected === 2}
                action={() => {
                  setSelected(2);
                  selectOption(2);
                }}
              />
            </div>
            {/* Bottom instructions */}
            <div className="flex-row w-full mt-auto hidden md:flex text-lg text-black">
              {/*Keyboard Controls*/}
              <div className="flex flex-row gap-2 mr-auto">
                <div className="flex border-2 border-black p-2 text-[50px] gap-5">
                  <div className="flex flex-row items-baseline">
                    <SquareChevronLeft size={35} />
                    <div>
                      <SquareChevronUp size={35} />
                      <SquareChevronDown size={35} />
                    </div>
                    <SquareChevronRight size={35} />
                  </div>
                  <p className="ml-auto self-center font-bold">
                    {textArray[4]}
                  </p>
                </div>
                <div className="flex border-2 border-black p-2 text-[50px] gap-5">
                  <div className="flex flex-row items-center">
                    <RectangleHorizontal className="relative" size={50} />
                    <div className="flex flex-row ml-1 absolute">
                      <LetterE size={8} />
                      <LetterN size={8} />
                      <LetterT size={8} />
                      <LetterE size={8} />
                      <LetterR size={8} />
                    </div>
                  </div>
                  <p className="ml-auto self-center font-bold">
                    {textArray[5]}
                  </p>
                </div>
              </div>

              {/*Mouse Controls*/}
              <div className="flex border-2 border-black p-2 text-[50px] gap-5">
                <div className="flex flex-row items-center">
                  <MouseLeft size={50} />
                </div>
                <p className="ml-auto self-center font-bold">{textArray[5]}</p>
              </div>
            </div>

            <div></div>
          </div>
        )}
        <div
          className={
            currentRoute === "games" ? "flex flex-1 min-h-0" : "hidden"
          }
        >
          <div className="flex flex-col flex-1 min-h-0">
            <BackButton />
            <Game />
          </div>
        </div>

        {currentRoute === "settings" && (
          <div className="flex flex-col flex-1">
            <BackButton />
            <GeneralSettings />
          </div>
        )}

        {currentRoute === "help" && (
          <div className="flex flex-col flex-1">
            <BackButton />
            <Help />
          </div>
        )}
        <div
          className={
            currentRoute === "drill" ? "flex flex-1 min-h-0" : "hidden"
          }
        >
          <div className="flex flex-col flex-1 min-h-0">
            <BackButton />
            <KanaDrillMenu />
          </div>
        </div>

        {currentRoute === "hiragana" && (
          <div className="flex flex-col flex-1 min-h-0">
            {small && <BackButton />}
            <KanaDrill kana={"hiragana"} />
          </div>
        )}

        {currentRoute === "katakana" && (
          <div className="flex flex-col flex-1 min-h-0">
            {small && <BackButton />}
            <KanaDrill kana={"katakana"} />
          </div>
        )}

        {currentRoute === "customDrill" && (
          <div className="flex flex-col flex-1 min-h-0">
            {small && <BackButton />}
            <KanaDrillSettings />
          </div>
        )}

        {currentRoute === "customDrillGame" && (
          <div className="flex flex-col flex-1 min-h-0">
            {small && <BackButton />}
            <KanaDrill kana={"custom"} />
          </div>
        )}

        {currentRoute === "particle" && (
          <div className="flex flex-col flex-1 min-h-0">
            <BackButton />
            <ParticlePractice />
          </div>
        )}
      </div>
    </main>
  );
}

function Option({ text, selected = false, action }) {
  return (
    <button
      className={`text-black border border-black p-6 my-2 w-full text-center ${selected ? `bg-white ring-4 ring-cyan-600` : `bg-gray-300`}`}
      onClick={action}
    >
      <Text text={text} />
    </button>
  );
}
