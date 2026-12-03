import { useMenuNavigation } from "@/app/hooks/useMenuNavigation";
import KanaDrill from "./KanaDrill/KanaDrill";
import PageLayout from "./PageLayout";
import { useKeyboard } from "@/app/context/KeyboardContext";
import { useNavigation } from "@/app/context/NavigationContext";
import { useCallback } from "react";
import { useSettings } from "@/app/context/SettingsContext";
import { useMediaQuery } from "./UseMediaQuery";
import Settings from "./Settings";
import { useLanguage } from "@/app/context/LanguageContext";
import Loading from "./Loading";

export default function GeneralSettings() {
  const { textArray, isHydrated } = useLanguage();
  const OPTIONS = [
    {
      label: textArray[1],
      setting: "language",
      values: [
        { label: textArray[2], value: "english" },
        { label: textArray[3], value: "japanese" },
      ],
    },
    {
      label: textArray[4],
      setting: "furigana",
      values: [
        { label: textArray[5], value: "true" },
        { label: textArray[6], value: "false" },
      ],
    },
    {
      label: textArray[7],
      setting: "input",
      values: [
        { label: textArray[8], value: "text" },
        { label: textArray[9], value: "selection" },
      ],
    },
  ];
  const { selected, setSelected, moveSelection } = useMenuNavigation(
    OPTIONS.length,
  );

  const currentOption = OPTIONS[selected];

  const {
    selected: selectedButton,
    setSelected: setSelectedButton,
    moveSelection: moveButtonSelection,
  } = useMenuNavigation(currentOption.values.length);

  const { currentRoute, navigate } = useNavigation();

  const { settings, updateGeneralSetting } = useSettings();

  const small = useMediaQuery("(max-width: 768px)");

  const moveSection = useCallback(
    (direction) => {
      moveSelection(direction);
      setSelectedButton(0);
    },
    [moveSelection, setSelectedButton],
  );

  const handleButtonAction = useCallback(
    (option, button) => {
      switch (button.value) {
        default:
          updateGeneralSetting(option.setting, button.value);
          break;
      }
    },
    [updateGeneralSetting],
  );

  const buttonActions = (id, index, option, button) => {
    setSelected(id);
    setSelectedButton(index);
    handleButtonAction(option, button);
  };

  const handleKeyboard = useCallback(
    (event) => {
      switch (event.key.toLowerCase()) {
        case "arrowleft":
          moveButtonSelection("left");
          break;

        case "arrowright":
          moveButtonSelection("right");
          break;

        case "arrowup":
          moveSection("up");
          break;

        case "arrowdown":
          moveSection("down");
          break;

        case "enter":
          handleButtonAction(
            currentOption,
            currentOption.values[selectedButton],
          );
          break;

        default:
          break;
      }
    },
    [
      currentOption,
      selectedButton,
      moveButtonSelection,
      handleButtonAction,
      moveSection,
    ],
  );

  useKeyboard(handleKeyboard, currentRoute === "settings");

  if (!isHydrated) return <Loading />;

  return (
    <Settings
      options={OPTIONS}
      source="general"
      settings={settings}
      selectedSection={selected}
      selectedButton={selectedButton}
      small={small}
      buttonActions={buttonActions}
    />
  );
}
