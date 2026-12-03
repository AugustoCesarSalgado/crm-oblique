"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate, todayIso } from "@/lib/format";
import { deleteTask, toggleTask } from "@/lib/store";
import type { CompanyEvent, Task } from "@/lib/types";
import { Star } from "./star";

function StarCheck({ task }: { task: Task }) {
  // Solo anima cuando la persona la marca, no al cargar la lista.
  const [justChecked, setJustChecked] = useState(false);
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={task.done}
      aria-label={`Hecha: ${task.title}`}
      onClick={() => {
        setJustChecked(!task.done);
        toggleTask(task.id);
      }}
      className={`group mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-colors ${
        task.done ? "border-oro bg-oro-suave" : "border-salvia/50 bg-white hover:border-oro"
      }`}
    >
      <Star
        className={`size-4 text-oro ${
          task.done ? (justChecked ? "destello" : "") : "opacity-0 group-hover:opacity-35"
        }`}
      />
    </button>
  );
}

export function TaskList({
  tasks,
  events,
  onEdit,
}: {
  tasks: Task[];
  /** Si se pasa, cada tarea indica a qué evento o ámbito pertenece. */
  events?: CompanyEvent[];
  onEdit?: (task: Task) => void;
}) {
  const today = todayIso();
  return (
    <ul className="panel divide-y divide-borde">
      {tasks.map((task) => {
        const overdue = !task.done && task.dueDate !== "" && task.dueDate < today;
        const event = events?.find((e) => e.id === task.eventId);
        return (
          <li key={task.id} className="flex flex-wrap items-start gap-x-4 gap-y-1 p-4">
            <StarCheck task={task} />
            <div className="min-w-0 flex-1 basis-48">
              <p className={`break-words ${task.done ? "text-salvia line-through" : ""}`}>{task.title}</p>
              {task.details && (
                <p className="mt-0.5 text-sm break-words whitespace-pre-line text-salvia">{task.details}</p>
              )}
              <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-salvia">
                <span>{task.owner ? `Responsable: ${task.owner}` : "Sin responsable"}</span>
                {task.dueDate && (
                  <span className={overdue ? "font-medium text-ladrillo" : ""}>
                    {overdue ? "Venció el " : "Para el "}
                    {formatDate(task.dueDate, { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                )}
                {events &&
                  (event ? (
                    <Link href={`/eventos/${event.id}`} className="text-oro-hondo underline underline-offset-4">
                      {event.name}
                    </Link>
                  ) : (
                    <span className="text-oro-hondo">Sociedad</span>
                  ))}
              </p>
            </div>
            {onEdit && (
              <div className="ml-auto flex gap-1">
                <button type="button" className="btn-link" onClick={() => onEdit(task)}>
                  Editar
                </button>
                <button
                  type="button"
                  className="btn-link hover:text-ladrillo"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar la tarea “${task.title}”?`)) deleteTask(task.id);
                  }}
                >
                  Eliminar
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
