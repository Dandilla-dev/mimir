import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  selectActiveChannel,
  selectActiveMessages,
  selectIsActiveTyping,
  sendMessage,
} from "./chatSlice";
import ChannelList from "./ChannelList";
import MessageBubble from "./MessageBubble";
import { SendIcon } from "../../components/icons";

export default function ChatPage() {
  const dispatch = useAppDispatch();
  const channel = useAppSelector(selectActiveChannel);
  const messages = useAppSelector(selectActiveMessages);
  const isTyping = useAppSelector(selectIsActiveTyping);
  const [draft, setDraft] = useState("");
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  function handleSend(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !channel) return;
    dispatch(sendMessage(channel.id, text));
    setDraft("");
  }

  return (
    <div className="flex flex-1 min-w-0">
      <ChannelList />

      <section className="flex-1 min-w-0 flex flex-col">
        <header className="flex items-center justify-between px-[26px] py-4 border-b border-hairline-soft">
          <div>
            <div className="font-display font-semibold text-base">
              {channel?.name}
            </div>
            <div className="font-mono text-[10px] text-mist-dim mt-0.5 tracking-wide">
              {channel?.role}
            </div>
          </div>
        </header>

        <div
          ref={logRef}
          className="flex-1 overflow-y-auto scroll-thin px-[26px] pt-6 pb-2.5 flex flex-col gap-3.5"
        >
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}

          {isTyping && (
            <div className="font-mono text-[10px] text-mist-dim tracking-wide">
              Мимир печатает…
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="flex items-center gap-3 px-[22px] py-3.5 border-t border-hairline-soft"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Сообщение…"
            className="flex-1 bg-panel-2 border border-hairline rounded-xl px-[15px] py-2.5 text-stone text-sm outline-none placeholder:text-mist-dim focus:border-bronze transition-colors"
          />
          <button
            type="submit"
            aria-label="Отправить"
            className="w-[38px] h-[38px] rounded-[10px] bg-bronze-dim text-bronze flex items-center justify-center flex-shrink-0 hover:bg-bronze-hover transition-colors"
          >
            <SendIcon className="w-[15px] h-[15px]" />
          </button>
        </form>
      </section>
    </div>
  );
}
