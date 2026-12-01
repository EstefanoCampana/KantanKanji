export default function Furigana({ kana, reading, size }) {
  const checkSize = (size) => {
    switch (size) {
      case "xl":
        return "text-[75px] font-black";
      case "l":
        return "text-[50px] font-bold";
      default:
        return "text-4xl";
    }
  };
  const checkFuriganaSize = (size) => {
    switch (size) {
      case "xl":
        return "text-[25px]";
      case "l":
        return "text-[20px]";
      default:
        return "text-sm";
    }
  };
  return (
    <ruby className={`${checkSize(size)} text-black`}>
      {kana}
      <rt
        className={`${checkFuriganaSize(size)} font-light text-black text-center`}
      >
        {reading}
      </rt>
    </ruby>
  );
}
