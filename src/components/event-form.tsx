"use client";

import type { EventInput } from "@/lib/store";
import { CURRENCY } from "@/lib/config";
import { FormActions, Modal } from "./modal";

export function EventForm({
  title,
  submitLabel,
  initial,
  onSubmit,
  onClose,
}: {
  title: string;
  submitLabel: string;
  initial?: EventInput;
  onSubmit: (input: EventInput) => void;
  onClose: () => void;
}) {
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const nameInput = e.currentTarget.elements.namedItem("name") as HTMLInputElement;
    if (!text("name")) {
      nameInput.setCustomValidity("Escribe el nombre del evento.");
      nameInput.reportValidity();
      return;
    }
    onSubmit({
      name: text("name"),
      date: text("date"),
      time: text("time"),
      venue: text("venue"),
      client: text("client"),
      price: text("price") === "" ? null : Number(text("price")),
      description: text("description"),
    });
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="label">
          Nombre del evento
          <input
            name="name"
            required
            autoFocus
            defaultValue={initial?.name}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className="field"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="label">
            Fecha
            <input name="date" type="date" required defaultValue={initial?.date} className="field" />
          </label>
          <label className="label">
            Hora (opcional)
            <input name="time" type="time" defaultValue={initial?.time} className="field" />
          </label>
          <label className="label">
            Cliente
            <input name="client" defaultValue={initial?.client} className="field" />
          </label>
          <label className="label">
            Lugar
            <input name="venue" defaultValue={initial?.venue} className="field" />
          </label>
        </div>
        <label className="label">
          Cuánto se cobra ({CURRENCY})
          <input
            name="price"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            defaultValue={initial?.price ?? ""}
            className="field"
          />
        </label>
        <label className="label">
          Descripción
          <textarea name="description" rows={4} defaultValue={initial?.description} className="field" />
        </label>
        <FormActions submitLabel={submitLabel} onCancel={onClose} />
      </form>
    </Modal>
  );
}
