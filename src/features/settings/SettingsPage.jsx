import { useState } from "react";

function SettingsRow({ label, hint, children }) {
  return (
    <div className="flex items-center justify-between gap-4 px-3.5 py-3 bg-panel-2 border border-hairline-soft rounded-[10px] [&+&]:mt-1.5">
      <div>
        <div className="text-[13.5px] text-stone">{label}</div>
        {hint && <div className="text-[11px] text-mist-dim mt-0.5">{hint}</div>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ defaultChecked = false }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="switch">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked((v) => !v)}
      />
      <span className="switch-track" />
    </label>
  );
}

export default function SettingsPage() {
  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <div className="flex items-center justify-between px-[26px] py-4 border-b border-hairline-soft">
        <div>
          <div className="font-display font-semibold text-base">Настройки</div>
          <div className="font-mono text-[10px] text-mist-dim mt-0.5">
            Мимир · параметры аккаунта
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-thin px-7 pt-6 pb-8 max-w-[520px]">
        <div className="mb-[26px]">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-mist-dim mb-2.5">
            Профиль
          </div>
          <SettingsRow label="Имя" hint="Отображается коллегам в переписке">
            <span className="font-mono text-xs text-bronze">Вы</span>
          </SettingsRow>
          <SettingsRow label="Статус" hint="Виден в списке контактов">
            <span className="font-mono text-xs text-bronze">На месте</span>
          </SettingsRow>
        </div>

        <div className="mb-[26px]">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-mist-dim mb-2.5">
            Уведомления
          </div>
          <SettingsRow
            label="Уведомления в мессенджере"
            hint="Новые сообщения и упоминания"
          >
            <Toggle defaultChecked />
          </SettingsRow>
          <SettingsRow label="Звук" hint="Звуковой сигнал на новое сообщение">
            <Toggle />
          </SettingsRow>
        </div>

        <div className="mb-[26px]">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-mist-dim mb-2.5">
            Конфиденциальность
          </div>
          <SettingsRow
            label="Контроль Мимира"
            hint="Проверка вложений на конфиденциальные данные"
          >
            <Toggle defaultChecked />
          </SettingsRow>
        </div>
      </div>
    </div>
  );
}
