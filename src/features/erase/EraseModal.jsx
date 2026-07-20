import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { closeEraseModal } from "../navigation/navigationSlice";
import { SkullIcon } from "../../components/icons";
import useFocusTrap from "../../components/useFocusTrap";

export default function EraseModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.navigation.eraseModalOpen);
  const [erasing, setErasing] = useState(false);
  const trapRef = useFocusTrap(open);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && open) dispatch(closeEraseModal());
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dispatch]);

  if (!open) return null;

  function handleConfirm() {
    setErasing(true);
    setTimeout(() => {
      setErasing(false);
      dispatch(closeEraseModal());
    }, 900);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) dispatch(closeEraseModal());
      }}
    >
      <div ref={trapRef} className="w-[340px] max-w-[90vw] bg-panel border border-hairline rounded-2xl p-7 pb-6 shadow-2xl animate-modal-in">
        <div className="w-11 h-11 rounded-xl bg-danger-icon-bg text-danger-soft flex items-center justify-center mb-3.5">
          <SkullIcon className="w-5 h-5" />
        </div>
        <div className="font-display font-semibold text-[17px] text-stone mb-1">
          Стереть данные?
        </div>
        <div className="font-mono text-[10.5px] text-mist-dim mb-4">
          Действие необратимо
        </div>
        <div className="text-[12.5px] leading-relaxed text-mist bg-panel-2 border border-hairline rounded-[10px] px-3.5 py-3 mb-[18px]">
          Будут безвозвратно удалены локальные переписки, кэш вложений и
          сохранённые ключи доступа на этом устройстве. Мимир уведомит
          администратора о стирании.
        </div>

        <div className="flex justify-end gap-2.5">
          <button
            onClick={() => dispatch(closeEraseModal())}
            className="border border-hairline text-mist rounded-lg px-4 py-2 text-[13px] hover:border-mist hover:text-stone transition-colors"
          >
            Отмена
          </button>
          <button
            onClick={handleConfirm}
            disabled={erasing}
            className="bg-danger text-[#221010] font-semibold rounded-lg px-[18px] py-2 text-[13px] hover:brightness-110 transition-[filter] disabled:opacity-80"
          >
            {erasing ? "Стёрто" : "Стереть"}
          </button>
        </div>
      </div>
    </div>
  );
}
