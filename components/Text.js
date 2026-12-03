import { useLanguage } from "@/app/context/LanguageContext";
import Furigana from "./Furigana";
import { renderFurigana } from "@/utils/functions";

const REGEX = new RegExp("[一-龠]+|[々〆〤ヶ]", "g");

export function MainTitle({ text, small }) {
  const { kanji, isJp, isHydrated } = useLanguage();

  return (
    <>
      {isJp &&
        renderFurigana(text, kanji, isHydrated, REGEX).map((kanji, id) => {
          return (
            <Furigana
              key={id}
              kana={kanji?.character}
              reading={kanji?.reading}
              size={small ? "" : "xl"}
            />
          );
        })}
      <p className={`${small ? "text-4xl" : "text-[75px]"} text-black`}>
        {isJp
          ? text.split(REGEX)[1]
          : text.slice(0, Array.from(text.matchAll(REGEX))[0]?.index)}
        &nbsp;
      </p>
      {!isJp &&
        renderFurigana(text, kanji, isHydrated, REGEX).map((kanji, id) => {
          return (
            <Furigana
              key={id}
              kana={kanji?.character}
              reading={kanji?.reading}
              size={small ? "" : "xl"}
            />
          );
        })}
    </>
  );
}

export function Title({ text }) {
  const { kanji, isJp, isHydrated } = useLanguage();
  return (
    <div className="text-black text-center font-black text-4xl">
      {isJp
        ? renderFurigana(text, kanji, isHydrated, REGEX).map((kanji, id) => {
            return (
              <Furigana
                key={id}
                kana={kanji?.character}
                reading={kanji?.reading}
              />
            );
          })
        : text}
    </div>
  );
}

export function SubTitle({ text }) {
  const { kanji, isJp, isHydrated } = useLanguage();
  const furiganaToRender = renderFurigana(text, kanji, isHydrated, REGEX);
  return (
    <div className="text-black text-center font-semibold text-xl">
      {furiganaToRender?.length > 0 ? (
        furiganaToRender.map((kanji, id) => {
          return (
            <Furigana
              key={id}
              kana={kanji?.character}
              reading={kanji?.reading}
              size="sm"
            />
          );
        })
      ) : (
        <p className="text-center">{text}</p>
      )}
    </div>
  );
}

export function Text({ text, size }) {
  const { kanji, isJp, isHydrated } = useLanguage();

  const furiganaToRender = renderFurigana(text, kanji, isHydrated, REGEX);

  const checkSize = (size) => {
    switch (size) {
      case "sm":
        return "text-xl";
      case "l":
        return "text-4xl";
      case "xl":
        return "text-[25px]";
      default:
        return "text-md";
    }
  };
  return (
    <div
      className={`${checkSize(size)} flex flex-col justify-center text-black text-center`}
    >
      {furiganaToRender?.length > 0 ? (
        furiganaToRender.map((kanji, id) => {
          return (
            <Furigana
              key={id}
              kana={kanji?.character}
              reading={kanji?.reading}
              size={size}
            />
          );
        })
      ) : (
        <p className="text-center">{text}</p>
      )}
    </div>
  );
}
