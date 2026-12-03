"use client";

import { useState } from "react";
import { byUrgency } from "@/lib/format";
import { useData } from "@/lib/store";
import type { Task } from "@/lib/types";
import { useDialogState } from "./modal";
import { EmptyState, Loading, PageHeader, Tabs } from "./page-parts";
import { TaskForm } from "./task-form";
import { TaskList } from "./task-list";

type Status = "pending" | "done" | "all";

export function SocietyTasks() {
  const data = useData();
  const [status, setStatus] = useState<Status>("pending");
  const [owner, setOwner] = useState("");
  const [dialog, setDialog] = useDialogState<Task | "new">();
  if (!data) return <Loading />;

  const all = data.tasks.filter((t) => t.eventId === null);
  const owners = [...new Set(all.map((t) => t.owner).filter(Boolean))].sort();
  // Si ya no quedan tareas de esa persona, el filtro deja de aplicarse.
  const activeOwner = owners.includes(owner) ? owner : "";
  const visible = all
    .filter((t) => status === "all" || t.done === (status === "done"))
    .filter((t) => !activeOwner || t.owner === activeOwner)
    .sort(byUrgency);

  return (
    <>
      <PageHeader title="Tareas de la sociedad">
        <button type="button" className="btn-primary" onClick={() => setDialog("new")}>
          Agregar tarea
        </button>
      </PageHeader>

      {all.length === 0 ? (
        <EmptyState
          title="Todavía no hay tareas"
          text="Anota los trámites de la empresa, como abrir la cuenta de banco, y quién se encarga de cada uno."
        />
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <Tabs
              label="Filtrar por estado"
              value={status}
              onChange={setStatus}
              options={[
                { value: "pending", label: "Pendientes" },
                { value: "done", label: "Hechas" },
                { value: "all", label: "Todas" },
              ]}
            />
            {owners.length > 0 && (
              <label className="label">
                Responsable
                <select value={activeOwner} onChange={(e) => setOwner(e.target.value)} className="field min-w-48">
                  <option value="">Cualquiera</option>
                  {owners.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
          {visible.length > 0 ? (
            <TaskList tasks={visible} onEdit={setDialog} />
          ) : (
            <p className="text-salvia">No hay tareas con este filtro.</p>
          )}
        </>
      )}

      {dialog && (
        <TaskForm eventId={null} task={dialog === "new" ? undefined : dialog} onClose={() => setDialog(null)} />
      )}
    </>
  );
}
