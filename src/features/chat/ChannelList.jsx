import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  selectChannels,
  selectActiveChannelId,
  setActiveChannel,
} from "./chatSlice";
import { closeMobileChannels } from "../navigation/navigationSlice";
import MimirPulse from "../../components/MimirPulse";
import { PinIcon } from "../../components/icons";
import NordicPatternLayer from "../../components/NordicPatternLayer";

function Avatar({ channel }) {
  if (channel.avatarType === "mimir") {
    return (
      <div className="w-[34px] h-[34px] rounded-[9px] overflow-hidden flex-shrink-0">
        <MimirPulse size="avatar" />
      </div>
    );
  }
  return (
    <div
      className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center font-display font-semibold text-[13px] text-ink flex-shrink-0"
      style={{ background: channel.color }}
    >
      {channel.initials}
    </div>
  );
}

export default function ChannelList() {
  const dispatch = useAppDispatch();
  const channels = useAppSelector(selectChannels);
  const activeChannelId = useAppSelector(selectActiveChannelId);
  const mobileOpen = useAppSelector((s) => s.navigation.mobileChannelsOpen);

  const pinned = channels.filter((c) => c.pinned);
  const regular = channels.filter((c) => !c.pinned);

  function renderChannel(channel) {
    const isActive = channel.id === activeChannelId;
    return (
      <button
        key={channel.id}
        onClick={() => {
          dispatch(setActiveChannel(channel.id));
          dispatch(closeMobileChannels());
        }}
        className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-[10px] text-left transition-colors ${
          channel.pinned
            ? "border border-bronze/30 bg-bronze-dim hover:bg-bronze/20 mb-2"
            : isActive
            ? "bg-panel-2"
            : "hover:bg-panel-2"
        }`}
      >
        <Avatar channel={channel} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-[13.5px] font-medium text-stone truncate">
            {channel.name}
            {channel.pinned && (
              <PinIcon className="w-[10px] h-[10px] text-bronze flex-shrink-0" />
            )}
          </div>
          <div className="text-[11.5px] text-mist-dim truncate mt-px">
            {channel.preview}
          </div>
        </div>
      </button>
    );
  }

  return (
    <>
      {/* backdrop — mobile only, shown while the drawer is open */}
      {mobileOpen && (
        <div
          onClick={() => dispatch(closeMobileChannels())}
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-24 z-30 w-[250px]
          md:relative md:inset-y-auto md:left-auto md:z-auto
          transform transition-transform duration-200 md:transform-none
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          flex-shrink-0 bg-panel border-r border-hairline-soft flex flex-col overflow-hidden
        `}
      >
        <NordicPatternLayer opacity={0.07} />
        <div className="relative z-10 px-[18px] pt-5 pb-3.5 font-display font-semibold text-[17px]">
          Мимир
        </div>
        <div className="relative z-10 flex-1 overflow-y-auto scroll-thin px-2 pb-2">
          {pinned.map(renderChannel)}
          {regular.map(renderChannel)}
        </div>
      </aside>
    </>
  );
}
