"use client";

import * as React from "react";
import { FiCheckCircle } from "react-icons/fi";

type SuccessModalProps = {
  open: boolean;
  title?: string;
  message: string;
  onClose: () => void;
};

/** Повідомлення про успішне виконання операції (наприклад, додавання студента). */
export default function SuccessModal({ open, title = "Успішно!", message, onClose }: SuccessModalProps): React.JSX.Element | null {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => (e.key === "Escape" || e.key === "Enter") && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="success-title" className="fixed inset-0 z-[80] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" aria-hidden />
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl" onClick={(e) => e.stopPropagation()}>
        <FiCheckCircle className="mx-auto h-12 w-12 text-emerald-500" aria-hidden />
        <h2 id="success-title" className="mt-3 text-lg font-semibold text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 inline-flex min-w-24 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          autoFocus
        >
          OK
        </button>
      </div>
    </div>
  );
}
