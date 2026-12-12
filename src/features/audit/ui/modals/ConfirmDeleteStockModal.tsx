"use client";

type Props = {
  open: boolean;
  itemName: string;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

/** Підтвердження видалення виду інвентарю зі складу */
export default function ConfirmDeleteStockModal({ open, itemName, loading, onClose, onConfirm }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="del-stock-title">
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
        <h2 id="del-stock-title" className="text-lg font-semibold text-slate-900">
          Видалити предмет зі складу
        </h2>
        <p className="mt-2 text-sm text-slate-600">Видалити «{itemName}» зі складу? Видалення можливе, лише якщо жодну одиницю не видано студентам.</p>

        <div className="mt-5 flex justify-end gap-2">
          <button className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50" onClick={onClose} disabled={loading}>
            Скасувати
          </button>
          <button className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-50" onClick={onConfirm} disabled={loading}>
            {loading ? "Видалення…" : "Видалити"}
          </button>
        </div>
      </div>
    </div>
  );
}
