"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

/**
 * Estado abierto/cerrado de un diálogo. Se cierra al salir de la página, porque
 * Next conserva el estado de las páginas visitadas.
 */
export function useDialogState<T = true>() {
  const [value, setValue] = useState<T | null>(null);
  useLayoutEffect(() => () => setValue(null), []);
  return [value, setValue] as const;
}

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog?.open) dialog?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto w-[min(34rem,calc(100%-2rem))] rounded-md border border-borde bg-lino p-6 text-olivo shadow-2xl backdrop:bg-olivo-hondo/60"
    >
      <h2 id={titleId} className="mb-5 text-3xl">
        {title}
      </h2>
      {children}
    </dialog>
  );
}

export function FormActions({ submitLabel, onCancel }: { submitLabel: string; onCancel: () => void }) {
  return (
    <div className="flex justify-end gap-2 pt-2">
      <button type="button" className="btn-secondary" onClick={onCancel}>
        Cancelar
      </button>
      <button type="submit" className="btn-primary">
        {submitLabel}
      </button>
    </div>
  );
}
