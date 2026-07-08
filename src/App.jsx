import { useAppSelector } from "./app/hooks";
import NavRail from "./components/NavRail";
import NordicDefs from "./components/NordicDefs";
import NordicPatternLayer from "./components/NordicPatternLayer";
import GreenGlow from "./components/GreenGlow";
import ChatPage from "./features/chat/ChatPage";
import SystemPage from "./features/system/SystemPage";
import ProfilePage from "./features/profile/ProfilePage";
import SettingsPage from "./features/settings/SettingsPage";
import LoginModal from "./features/system/LoginModal";
import EraseModal from "./features/erase/EraseModal";

function ActiveSection() {
  const activeSection = useAppSelector((s) => s.navigation.activeSection);
  const systemUnlocked = useAppSelector((s) => s.navigation.systemUnlocked);

  if (activeSection === "system" && systemUnlocked) return <SystemPage />;
  if (activeSection === "profile") return <ProfilePage />;
  if (activeSection === "settings") return <SettingsPage />;
  return <ChatPage />;
}

export default function App() {
  return (
    <div className="relative flex h-screen max-w-[1120px] mx-auto bg-ink">
      <NordicDefs />
      <GreenGlow />
      <NordicPatternLayer opacity={0.07} />

      <NavRail />

      <div className="relative z-10 flex flex-1 min-w-0">
        <ActiveSection />
      </div>

      <LoginModal />
      <EraseModal />
    </div>
  );
}
