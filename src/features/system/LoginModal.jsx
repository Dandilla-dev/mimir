import { useState, useRef, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  closeLoginModal,
  loginFailed,
  loginSucceeded,
} from "../navigation/navigationSlice";
import { LockIcon } from "../../components/icons";
import useFocusTrap from "../../components/useFocusTrap";

// Demo credentials — replace with real auth before shipping.
const DEMO_USER = "admin";
const DEMO_PASS = "admin";

export default function LoginModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.navigation.loginModalOpen);
  const error = useAppSelector((s) => s.navigation.loginError);

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const userRef = useRef(null);
  const trapRef = useFocusTrap(open);

  useEffect(() => {
    if (open) {
      setUser("");
      setPass("");
      setTimeout(() => userRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && open) dispatch(closeLoginModal());
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dispatch]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (user.trim() === DEMO_USER && pass === DEMO_PASS) {
      dispatch(loginSucceeded());
    } else {
      dispatch(loginFailed());
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) dispatch(closeLoginModal());
      }}
    >
      <form
        ref={trapRef}
        onSubmit={handleSubmit}
        className="w-[340px] max-w-[90vw] bg-panel border border-hairline rounded-2xl p-7 pb-6 shadow-2xl animate-modal-in"
      >
        <div className="w-11 h-11 rounded-xl bg-bronze-dim text-bronze flex items-center justify-center mb-3.5">
          <LockIcon className="w-5 h-5" />
        </div>
        <div className="font-display font-semibold text-[17px] text-stone mb-1">
          Раздел «Система»
        </div>
        <div className="font-mono text-[10.5px] text-mist-dim mb-5">
          Требуется вход с правами администратора
        </div>

        <div className="mb-3.5">
          <label className="block font-mono text-[10px] uppercase tracking-wide text-mist mb-1.5">
            Логин
          </label>
          <input
            ref={userRef}
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="admin"
            autoComplete="username"
            className={`w-full bg-panel-2 border rounded-lg px-3 py-2.5 text-stone text-sm outline-none transition-colors placeholder:text-mist-dim focus:border-bronze ${
              error ? "border-danger" : "border-hairline"
            }`}
          />
        </div>
        <div className="mb-1">
          <label className="block font-mono text-[10px] uppercase tracking-wide text-mist mb-1.5">
            Пароль
          </label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            className={`w-full bg-panel-2 border rounded-lg px-3 py-2.5 text-stone text-sm outline-none transition-colors placeholder:text-mist-dim focus:border-bronze ${
              error ? "border-danger" : "border-hairline"
            }`}
          />
        </div>
        {error && (
          <div className="font-mono text-[11px] text-danger-soft mt-2 mb-2">
            Неверный логин или пароль
          </div>
        )}

        <div className="flex justify-end gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => dispatch(closeLoginModal())}
            className="border border-hairline text-mist rounded-lg px-4 py-2 text-[13px] hover:border-mist hover:text-stone transition-colors"
          >
            Отмена
          </button>
          <button
            type="submit"
            className="bg-bronze text-[#1A1409] font-semibold rounded-lg px-[18px] py-2 text-[13px] hover:brightness-110 transition-[filter]"
          >
            Войти
          </button>
        </div>
      </form>
    </div>
  );
}
