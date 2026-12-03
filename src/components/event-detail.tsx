"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { LOCALE } from "@/lib/config";
import { byUrgency, capitalize, countdown, formatDate, formatMoney } from "@/lib/format";
import { addNote, deleteEvent, deleteNote, saveEvent, useData } from "@/lib/store";
import type { CompanyEvent, Task } from "@/lib/types";
import { EventForm } from "./event-form";
import { useDialogState } from "./modal";
import { EmptyState, Loading } from "./page-parts";
import { TaskForm } from "./task-form";
import { TaskList } from "./task-list";

export function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const data = useData();
  if (!data) return <Loading />;

  const event = data.events.find((e) => e.id === id);
  if (!event) {
    return (
      <EmptyState title="No encontramos este evento" text="Puede que se haya eliminado.">
        <Link href="/eventos" className="btn-primary">
          Ver eventos
        </Link>
      </EmptyState>
    );
  }
  // La key reinicia borradores y diálogos al cambiar de evento.
  return <EventContent key={event.id} event={event} tasks={data.tasks.filter((t) => t.eventId === id)} />;
}

function EventContent({ event, tasks }: { event: CompanyEvent; tasks: Task[] }) {
  const router = useRouter();
  const [editing, setEditing] = useDialogState();
  const [taskDialog, setTaskDialog] = useDialogState<Task | "new">();

  const facts = [
    {
      term: "Fecha",
      value: capitalize(formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })),
      extra: [event.time, countdown(event.date)].filter(Boolean).join(", "),
    },
    { term: "Se cobra", value: formatMoney(event.price) },
    { term: "Cliente", value: event.client || "Sin definir" },
    { term: "Lugar", value: event.venue || "Sin definir" },
  ];

  function handleDelete() {
    if (!window.confirm(`¿Eliminar “${event.name}” con sus tareas y notas? No se puede deshacer.`)) return;
    router.push("/eventos");
    deleteEvent(event.id);
  }

  function handleNote(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = String(new FormData(form).get("note") ?? "").trim();
    if (!text) return;
    addNote(event.id, text);
    form.reset();
  }

  return (
    <>
      <Link href="/eventos" className="btn-link -ml-2">
        Volver a eventos
      </Link>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <h1 className="min-w-0 text-4xl break-words md:text-5xl">{event.name}</h1>
        <div className="flex gap-2">
          <button type="button" className="btn-secondary" onClick={() => setEditing(true)}>
            Editar evento
          </button>
          <button type="button" className="btn-link hover:text-ladrillo" onClick={handleDelete}>
            Eliminar
          </button>
        </div>
      </div>

      <dl className="mt-6 grid gap-x-8 gap-y-5 border-y border-oro/50 py-5 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.term}>
            <dt className="text-sm text-salvia">{f.term}</dt>
            <dd className="font-display text-2xl leading-tight font-semibold break-words lining-nums">{f.value}</dd>
            {f.extra && <dd className="text-sm text-salvia">{f.extra}</dd>}
          </div>
        ))}
      </dl>

      <section className="mt-8">
        <h2 className="mb-2 text-3xl">Descripción</h2>
        <p className="max-w-prose break-words whitespace-pre-line">
          {event.description || (
            <span className="text-salvia">Sin descripción. Agrégala con “Editar evento”.</span>
          )}
        </p>
      </section>

      <div className="mt-10 grid items-start gap-10 xl:grid-cols-[3fr_2fr]">
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-3xl">Tareas del evento</h2>
            <button type="button" className="btn-primary" onClick={() => setTaskDialog("new")}>
              Agregar tarea
            </button>
          </div>
          {tasks.length > 0 ? (
            <TaskList tasks={[...tasks].sort(byUrgency)} onEdit={setTaskDialog} />
          ) : (
            <p className="text-salvia">Anota lo que hay que dejar listo antes del evento.</p>
          )}
        </section>

        <section>
          <h2 className="mb-4 text-3xl">Notas</h2>
          <form onSubmit={handleNote}>
            <label className="label">
              Nueva nota
              <textarea name="note" rows={3} required className="field" />
            </label>
            <button type="submit" className="btn-secondary mt-2">
              Guardar nota
            </button>
          </form>
          <ul className="mt-5 space-y-4">
            {event.notes.map((note) => (
              <li key={note.id} className="border-l-2 border-oro pl-4">
                <p className="break-words whitespace-pre-line">{note.text}</p>
                <div className="mt-1 flex items-center justify-between text-sm text-salvia">
                  <time dateTime={note.createdAt}>
                    {new Date(note.createdAt).toLocaleString(LOCALE, { dateStyle: "medium", timeStyle: "short" })}
                  </time>
                  <button
                    type="button"
                    className="btn-link hover:text-ladrillo"
                    onClick={() => {
                      if (window.confirm("¿Eliminar esta nota?")) deleteNote(event.id, note.id);
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {editing && (
        <EventForm
          title="Editar evento"
          submitLabel="Guardar cambios"
          initial={event}
          onClose={() => setEditing(null)}
          onSubmit={(input) => {
            saveEvent({ ...event, ...input });
            setEditing(null);
          }}
        />
      )}
      {taskDialog && (
        <TaskForm
          eventId={event.id}
          task={taskDialog === "new" ? undefined : taskDialog}
          onClose={() => setTaskDialog(null)}
        />
      )}
    </>
  );
}
