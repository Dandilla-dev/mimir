import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setMode, register, login } from "./authSlice";
import MimirPulse from "../../components/MimirPulse";

export default function AuthScreen() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.auth.mode);
  const error = useAppSelector((s) => s.auth.error);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState(null);

  function switchMode(nextMode) {
    dispatch(setMode(nextMode));
  }

  function handleRegister(e) {
    e.preventDefault();
    if (password !== confirmPassword) {
      setLocalError("Пароли не совпадают");
      return;
    }
    setLocalError(null);
    dispatch(register({ name, email, password, company }));
  }

  function handleLogin(e) {
    e.preventDefault();
    dispatch(login({ email, password }));
  }

  const shownError = localError || error;

  return (
    <div className="relative z-10 flex-1 flex items-center justify-center px-6">
      <div className="w-[380px] max-w-full">
        <div className="flex flex-col items-center mb-7">
          <MimirPulse size="rail" className="mb-4" />
          <div className="font-display font-semibold text-xl text-stone">Мимир</div>
          <div className="font-mono text-[10.5px] text-mist-dim mt-1 text-center leading-relaxed">
            Личный мессенджер · работает автономно
          </div>
        </div>

        <div className="flex bg-panel-2 border border-hairline rounded-xl p-1 mb-5">
          <button
            onClick={() => switchMode("register")}
            className={`flex-1 py-2 rounded-lg text-[13px] font-medium transition-colors ${
              mode === "register" ? "bg-bronze text-[#1A1409]" : "text-mist hover:text-stone"
            }`}
          >
            Регистрация
          </button>
          <button
            onClick={() => switchMode("login")}
            className={`flex-1 py-2 rounded-lg text-[13px] font-medium transition-colors ${
              mode === "login" ? "bg-bronze text-[#1A1409]" : "text-mist hover:text-stone"
            }`}
          >
            Войти
          </button>
        </div>

        {mode === "register" ? (
          <form onSubmit={handleRegister} className="bg-panel border border-hairline rounded-2xl p-6 flex flex-col gap-3.5">
            <Field label="Имя">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Как к вам обращаться"
                className={inputClass}
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </Field>
            <Field label="Пароль">
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Минимум 6 символов"
                className={inputClass}
              />
            </Field>
            <Field label="Повторите пароль">
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ещё раз"
                className={inputClass}
              />
            </Field>
            <Field label="Компания (необязательно)">
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Если пока без компании — оставьте пустым"
                className={inputClass}
              />
            </Field>

            {shownError && (
              <div className="font-mono text-[11px] text-danger-soft -mt-1">{shownError}</div>
            )}

            <button
              type="submit"
              className="mt-1 bg-bronze text-[#1A1409] font-semibold rounded-lg py-2.5 text-[13.5px] hover:brightness-110 transition-[filter]"
            >
              Создать аккаунт
            </button>

            <div className="font-mono text-[10px] text-mist-dim text-center leading-relaxed mt-1">
              Работаете в компании с системой безопасности Мимир?
              <br />
              Подключение — через раздел «Система» после входа.
            </div>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="bg-panel border border-hairline rounded-2xl p-6 flex flex-col gap-3.5">
            <Field label="Email">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </Field>
            <Field label="Пароль">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
              />
            </Field>

            {shownError && (
              <div className="font-mono text-[11px] text-danger-soft -mt-1">{shownError}</div>
            )}

            <button
              type="submit"
              className="mt-1 bg-bronze text-[#1A1409] font-semibold rounded-lg py-2.5 text-[13.5px] hover:brightness-110 transition-[filter]"
            >
              Войти
            </button>

            <div className="font-mono text-[10px] text-mist-dim text-center">
              Демо-доступ: demo@mimir.app / demo1234
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const inputClass =
  "w-full bg-panel-2 border border-hairline rounded-lg px-3 py-2.5 text-stone text-sm outline-none placeholder:text-mist-dim focus:border-bronze transition-colors";

function Field({ label, children }) {
  return (
    <label className="block">
      <div className="font-mono text-[10px] uppercase tracking-wide text-mist mb-1.5">
        {label}
      </div>
      {children}
    </label>
  );
}
