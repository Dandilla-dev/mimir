import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectProfile, selectInitials, updateProfile } from "./profileSlice";
import { logout } from "../auth/authSlice";
import { PencilIcon, CheckIcon } from "../../components/icons";

function EditableRow({ fieldKey, label, hint, value, type = "text" }) {
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  const displayValue =
    type === "date" && value
      ? new Date(value + "T00:00:00").toLocaleDateString("ru-RU", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : value;

  function startEdit() {
    setDraft(value);
    setEditing(true);
  }

  function save() {
    const trimmed = draft.trim();
    if (trimmed) {
      dispatch(updateProfile({ [fieldKey]: trimmed }));
    }
    setEditing(false);
  }

  function cancel() {
    setEditing(false);
  }

  return (
    <div className="flex items-center justify-between gap-4 px-3.5 py-3 bg-panel-2 border border-hairline-soft rounded-[10px] [&+&]:mt-1.5">
      <div className="flex-1 min-w-0">
        <div className="text-[13.5px] text-stone">{label}</div>
        {hint && !editing && (
          <div className="text-[11px] text-mist-dim mt-0.5">{hint}</div>
        )}
        {editing ? (
          <input
            type={type}
            value={draft}
            autoFocus
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") cancel();
            }}
            className="mt-1 w-full bg-ink border border-bronze rounded-md px-2 py-1 text-[13.5px] text-stone outline-none"
          />
        ) : (
          <div className="font-mono text-xs text-bronze mt-1">{displayValue}</div>
        )}
      </div>

      {editing ? (
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={save}
            aria-label="Сохранить"
            className="w-7 h-7 rounded-md bg-bronze-dim text-bronze flex items-center justify-center hover:bg-bronze-hover transition-colors"
          >
            <CheckIcon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={cancel}
            aria-label="Отмена"
            className="w-7 h-7 rounded-md text-mist-dim hover:text-stone transition-colors flex items-center justify-center"
          >
            ×
          </button>
        </div>
      ) : (
        <button
          onClick={startEdit}
          aria-label={`Изменить: ${label}`}
          className="w-7 h-7 rounded-md text-mist-dim hover:text-bronze hover:bg-panel transition-colors flex items-center justify-center flex-shrink-0"
        >
          <PencilIcon className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector(selectProfile);
  const initials = useAppSelector(selectInitials);

  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <div className="px-[26px] py-4 border-b border-hairline-soft">
        <div className="font-display font-semibold text-base">Профиль</div>
        <div className="font-mono text-[10px] text-mist-dim mt-0.5">
          Как вас видят коллеги в переписке
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-7 pt-6 pb-8 max-w-[520px]">
        <div className="flex items-center gap-4 mb-7">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-semibold text-2xl text-ink flex-shrink-0"
            style={{ background: profile.color }}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <div className="font-display font-semibold text-lg text-stone truncate">
              {profile.name}
            </div>
            <div className="text-[13px] text-mist truncate">
              {profile.role} · {profile.company}
            </div>
          </div>
        </div>

        <div className="mb-[26px]">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-mist-dim mb-2.5">
            Личные данные
          </div>
          <EditableRow
            fieldKey="name"
            label="Имя"
            hint="Отображается коллегам в переписке"
            value={profile.name}
          />
          <EditableRow
            fieldKey="role"
            label="Должность"
            value={profile.role}
          />
          <EditableRow
            fieldKey="company"
            label="Компания"
            value={profile.company}
          />
          <EditableRow
            fieldKey="birthday"
            label="Дата рождения"
            type="date"
            value={profile.birthday}
          />
        </div>

        <div className="mb-[26px]">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-mist-dim mb-2.5">
            Контакты
          </div>
          <EditableRow
            fieldKey="email"
            label="Рабочая почта"
            type="email"
            value={profile.email}
          />
        </div>

        <button
          onClick={() => dispatch(logout())}
          className="w-full border border-hairline text-mist-dim rounded-[10px] py-2.5 text-[13px] hover:border-danger hover:text-danger-soft transition-colors"
        >
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
}
