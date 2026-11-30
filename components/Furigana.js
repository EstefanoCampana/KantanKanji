export default function Furigana({ kana, reading, size }) {
  const checkSize = (size) => {
    switch (size) {
      case "xl":
        return "text-[75px]";
      default:
        return "text-4xl";
    }
  };
  const checkFuriganaSize = (size) => {
    switch (size) {
      case "xl":
        return "text-[25px]";
      default:
        return "text-sm";
    }
  };
  return (
    <div className="flex-1 text-center relative">
      <p
        className={`${checkFuriganaSize(size)} font-light text-black tracking-[2px] absolute left-0 right-0 top-[-20]`}
      >
        {reading}
      </p>
      <p className={`${checkSize(size)} text-black font-bold`}>{kana}</p>
    </div>
  );
}
