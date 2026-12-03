"use client";

import { createTask, saveTask, useData } from "@/lib/store";
import type { Task } from "@/lib/types";
import { FormActions, Modal } from "./modal";

export function TaskForm({
  task,
  eventId,
  onClose,
}: {
  /** Si viene una tarea se edita; si no, se crea una nueva. */
  task?: Task;
  eventId: string | null;
  onClose: () => void;
}) {
  const data = useData();
  const owners = [...new Set(data?.tasks.map((t) => t.owner).filter(Boolean))].sort();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const titleInput = e.currentTarget.elements.namedItem("title") as HTMLInputElement;
    if (!text("title")) {
      titleInput.setCustomValidity("Escribe qué hay que hacer.");
      titleInput.reportValidity();
      return;
    }
    const input = {
      eventId,
      title: text("title"),
      details: text("details"),
      owner: text("owner"),
      dueDate: text("dueDate"),
    };
    if (task) saveTask({ ...task, ...input });
    else createTask(input);
    onClose();
  }

  return (
    <Modal title={task ? "Editar tarea" : "Nueva tarea"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="label">
          Qué hay que hacer
          <input
            name="title"
            required
            autoFocus
            defaultValue={task?.title}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className="field"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="label">
            Responsable
            <input name="owner" list="responsables" defaultValue={task?.owner} className="field" />
            <datalist id="responsables">
              {owners.map((o) => (
                <option key={o} value={o} />
              ))}
            </datalist>
          </label>
          <label className="label">
            Fecha límite (opcional)
            <input name="dueDate" type="date" defaultValue={task?.dueDate} className="field" />
          </label>
        </div>
        <label className="label">
          Detalles (opcional)
          <textarea name="details" rows={3} defaultValue={task?.details} className="field" />
        </label>
        <FormActions submitLabel={task ? "Guardar cambios" : "Agregar tarea"} onCancel={onClose} />
      </form>
    </Modal>
  );
}
