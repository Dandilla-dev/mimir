import { ShieldIcon } from "../../components/icons";

export default function MessageBubble({ message }) {
  if (message.dir === "notice") {
    return (
      <div className="self-center flex items-center gap-2 font-mono text-[10.5px] text-mist bg-panel-2 border border-hairline rounded-full px-3.5 py-1.5 max-w-[85%] text-center">
        <ShieldIcon className="w-3 h-3 text-bronze flex-shrink-0" />
        {message.text}
      </div>
    );
  }

  const isOut = message.dir === "out";

  return (
    <div className={`flex flex-col max-w-[85%] md:max-w-[66%] ${isOut ? "self-end items-end" : "self-start"}`}>
      <div className="font-mono text-[10px] text-mist-dim mb-1 px-1">
        {message.author} · {message.time}
      </div>
      <div
        className={`text-[14.5px] leading-relaxed px-3.5 py-2.5 rounded-2xl ${
          isOut
            ? "bg-fjord-dim border border-fjord/30 text-stone rounded-tr-[4px]"
            : "bg-panel-2 text-stone rounded-tl-[4px]"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
