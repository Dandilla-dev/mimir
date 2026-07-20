import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks";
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
import AuthScreen from "./features/auth/AuthScreen";
import { selectCurrentUser } from "./features/auth/authSlice";
import { updateProfile } from "./features/profile/profileSlice";

function ActiveSection() {
  const activeSection = useAppSelector((s) => s.navigation.activeSection);
  const systemUnlocked = useAppSelector((s) => s.navigation.systemUnlocked);

  if (activeSection === "system" && systemUnlocked) return <SystemPage />;
  if (activeSection === "profile") return <ProfilePage />;
  if (activeSection === "settings") return <SettingsPage />;
  return <ChatPage />;
}

export default function App() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const currentUser = useAppSelector(selectCurrentUser);

  // Lives in App (always mounted) rather than AuthScreen, which unmounts
  // the instant isAuthenticated flips true — an effect placed there would
  // never get the chance to fire.
  useEffect(() => {
    if (isAuthenticated && currentUser) {
      dispatch(
        updateProfile({
          name: currentUser.name || "Вы",
          email: currentUser.email,
          company: currentUser.company || "",
        })
      );
    }
  }, [isAuthenticated, currentUser, dispatch]);

  return (
    <div className="relative flex h-screen max-w-[1120px] mx-auto bg-ink">
      <NordicDefs />
      <GreenGlow />
      <NordicPatternLayer opacity={0.07} />

      {isAuthenticated ? (
        <>
          <NavRail />

          <div className="relative z-10 flex flex-1 min-w-0">
            <ActiveSection />
          </div>

          <LoginModal />
          <EraseModal />
        </>
      ) : (
        <AuthScreen />
      )}
    </div>
  );
}
