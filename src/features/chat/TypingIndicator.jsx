export default function TypingIndicator({ author = "Мимир" }) {
  return (
    <div className="flex flex-col max-w-[66%] self-start">
      <div className="font-mono text-[10px] text-mist-dim mb-1 px-1">{author}</div>
      <div className="flex items-center gap-[5px] bg-panel-2 rounded-2xl rounded-tl-[4px] px-3.5 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-[5px] h-[5px] rounded-full bg-mist animate-bounce"
            style={{ animationDelay: `${i * 0.2}s`, animationDuration: "1.2s" }}
          />
        ))}
      </div>
    </div>
  );
}
