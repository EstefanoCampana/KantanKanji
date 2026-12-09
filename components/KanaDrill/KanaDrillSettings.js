import { useMenuNavigation } from "@/app/hooks/useMenuNavigation";
import PageLayout from "@/components/PageLayout";
import { useKeyboard } from "@/app/context/KeyboardContext";
import { useNavigation } from "@/app/context/NavigationContext";
import { useCallback } from "react";
import { useSettings } from "@/app/context/SettingsContext";
import { useMediaQuery } from "@/components/UseMediaQuery";
import Settings from "../Settings";
import { useLanguage } from "@/app/context/LanguageContext";

const CATEGORY_ROWS = {
  gojuon: [
    "arow",
    "karow",
    "sarow",
    "tarow",
    "narow",
    "harow",
    "marow",
    "yarow",
    "rarow",
    "warow",
  ],
  dakuon: ["karow", "sarow", "tarow", "harow"],
  handakuon: ["harow"],
  yoon: ["karow", "sarow", "tarow", "narow", "harow", "marow", "rarow"],
};

function getAvailableRows(selectedCategories) {
  const availableRows = new Set();

  selectedCategories.forEach((category) => {
    CATEGORY_ROWS[category]?.forEach((row) => {
      availableRows.add(row);
    });
  });

  return availableRows;
}

export default function KanaDrillSettings() {
  const { textArray, isHydrated } = useLanguage();
  const OPTIONS = [
    {
      label: "",
      setting: "quick",
      values: [
        { label: textArray[1], value: "selectAll" },
        { label: textArray[2], value: "deselectAll" },
      ],
    },
    {
      label: textArray[3],
      setting: "kanaTypes",
      values: [
        { label: textArray[4], value: "hiragana" },
        { label: textArray[5], value: "katakana" },
      ],
    },
    {
      label: textArray[6],
      setting: "kanaRows",
      values: [
        { label: textArray[7], value: "arow" },
        { label: textArray[8], value: "karow" },
        { label: textArray[9], value: "sarow" },
        { label: textArray[10], value: "tarow" },
        { label: textArray[11], value: "narow" },
        { label: textArray[12], value: "harow" },
        { label: textArray[13], value: "marow" },
        { label: textArray[14], value: "yarow" },
        { label: textArray[15], value: "rarow" },
        { label: textArray[16], value: "warow" },
      ],
    },
    {
      label: textArray[17],
      setting: "kanaCategories",
      values: [
        { label: textArray[18], value: "gojuon" },
        { label: textArray[19], value: "dakuon" },
        { label: textArray[20], value: "handakuon" },
        { label: textArray[21], value: "yoon" },
      ],
    },
    {
      label: "",
      setting: "start",
      values: [{ label: textArray[22], value: "start" }],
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

  const { settings, toggleDrillSetting, updateDrillSettings } = useSettings();

  const availableRows = getAvailableRows(settings.customDrill.kanaCategories);

  const small = useMediaQuery("(max-width: 768px)");

  const moveSection = useCallback(
    (direction) => {
      moveSelection(direction);
      setSelectedButton(0);
    },
    [moveSelection, setSelectedButton],
  );

  const selectAllSettings = useCallback(() => {
    updateDrillSettings({
      kanaTypes: ["hiragana", "katakana"],
      kanaRows: [
        "arow",
        "karow",
        "sarow",
        "tarow",
        "narow",
        "harow",
        "marow",
        "yarow",
        "rarow",
        "warow",
      ],
      kanaCategories: ["gojuon", "dakuon", "handakuon", "yoon"],
    });
  }, [updateDrillSettings]);

  const deselectAllSettings = useCallback(() => {
    updateDrillSettings({
      kanaTypes: ["hiragana"],
      kanaRows: ["arow"],
      kanaCategories: ["gojuon"],
    });
  }, [updateDrillSettings]);

  const startDrill = useCallback(() => {
    navigate("customDrillGame");
  }, [navigate]);

  const buttonActions = (id, index, option, button) => {
    setSelected(id);
    setSelectedButton(index);
    handleButtonAction(option, button);
  };

  const handleButtonAction = useCallback(
    (option, button) => {
      switch (button.value) {
        case "selectAll":
          selectAllSettings();
          break;
        case "deselectAll":
          deselectAllSettings();
          break;
        case "start":
          startDrill();
          break;
        default:
          toggleDrillSetting(option.setting, button.value);
          break;
      }
    },
    [toggleDrillSetting, selectAllSettings, deselectAllSettings, startDrill],
  );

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

  useKeyboard(handleKeyboard, currentRoute === "customDrill");

  if (!isHydrated) return null;

  return (
    <Settings
      options={OPTIONS}
      source="customDrill"
      settings={settings}
      availableRows={availableRows}
      selectedSection={selected}
      selectedButton={selectedButton}
      small={small}
      buttonActions={buttonActions}
    />
  );
}
