import { Title } from "./Text";

export default function PageLayout({ title, small = false, children }) {
  return (
    <div className="flex flex-col flex-1 bg-gray-300 p-2 min-h-0 overflow-y-hidden">
      <div className="flex flex-1 flex-col min-h-0">
        <Title text={title} />
        <div
          className={`${small ? "grid grid-cols-1" : "flex flex-row justify-evenly"} gap-2 flex-1 my-auto min-h-0`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
