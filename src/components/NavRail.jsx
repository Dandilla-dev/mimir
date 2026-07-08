import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  setActiveSection,
  openLoginModal,
  openEraseModal,
} from "../features/navigation/navigationSlice";
import MimirPulse from "./MimirPulse";
import { ChatIcon, TreeIcon, ProfileIcon, BranchWeaveIcon, SkullIcon } from "./icons";

const NAV_ITEMS = [
  { id: "chat", label: "ЧАТ", Icon: ChatIcon },
  { id: "system", label: "СИСТЕМА", Icon: TreeIcon, gated: true },
  { id: "profile", label: "ПРОФИЛЬ", Icon: ProfileIcon },
  { id: "settings", label: "НАСТРОЙКИ", Icon: BranchWeaveIcon },
];

export default function NavRail() {
  const dispatch = useAppDispatch();
  const activeSection = useAppSelector((s) => s.navigation.activeSection);

  function handleClick(item) {
    if (item.gated) {
      dispatch(openLoginModal());
      return;
    }
    dispatch(setActiveSection(item.id));
  }

  return (
    <nav className="relative z-20 w-24 flex-shrink-0 bg-rail-bg border-r border-hairline-soft flex flex-col items-center py-5">
      <div className="mb-6">
        <MimirPulse size="rail" />
      </div>

      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => handleClick(item)}
            className={`w-[72px] mt-1 first:mt-0 px-1 pt-2.5 pb-3 flex flex-col items-center gap-1.5 rounded-xl transition-colors ${
              isActive
                ? "bg-panel text-bronze"
                : "text-mist-dim hover:bg-panel"
            }`}
          >
            <item.Icon className="w-[19px] h-[19px]" />
            <span className="font-mono text-[9.5px] tracking-wide text-center">
              {item.label}
            </span>
          </button>
        );
      })}

      <button
        onClick={() => dispatch(openEraseModal())}
        className="mt-auto w-[72px] px-1 pt-2.5 pb-3 flex flex-col items-center gap-1.5 rounded-xl text-[#B8756B] hover:bg-danger-hover hover:text-[#D98787] transition-colors"
      >
        <SkullIcon className="w-[19px] h-[19px]" />
        <span className="font-mono text-[9.5px] tracking-wide">СТЕРЕТЬ</span>
      </button>
    </nav>
  );
}
