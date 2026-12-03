"use client";

import Link from "next/link";
import { byDate, byUrgency, capitalize, countdown, formatDate, isUpcoming } from "@/lib/format";
import { useData } from "@/lib/store";
import type { CompanyEvent, Task } from "@/lib/types";
import { EventRow } from "./event-row";
import { NewEventButton } from "./new-event-button";
import { EmptyState, Loading, PageHeader } from "./page-parts";
import { Star } from "./star";
import { TaskList } from "./task-list";

function NextEvent({ event, tasks }: { event: CompanyEvent; tasks: Task[] }) {
  const own = tasks.filter((t) => t.eventId === event.id);
  const done = own.filter((t) => t.done).length;
  return (
    <Link
      href={`/eventos/${event.id}`}
      className="relative block overflow-hidden rounded-md bg-olivo p-6 text-marfil transition-colors hover:bg-olivo-hondo md:p-9"
    >
      <Star className="absolute top-6 right-6 size-8 text-oro" />
      <p className="text-oro">Próximo evento. {countdown(event.date)}.</p>
      <h2 className="mt-3 max-w-2xl pr-10 text-4xl break-words md:text-6xl">{event.name}</h2>
      <p className="mt-4 text-lg">
        {capitalize(formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}
        {event.time && `, ${event.time}`}
      </p>
      <p className="text-marfil/75">{[event.venue, event.client].filter(Boolean).join(", ")}</p>
      {own.length > 0 ? (
        <div className="mt-6 max-w-sm">
          <p className="mb-2 text-sm">
            {done} de {own.length} tareas hechas
          </p>
          <div className="h-1 bg-marfil/20">
            <div className="h-full bg-oro" style={{ width: `${(done / own.length) * 100}%` }} />
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-marfil/75">Todavía no tiene tareas.</p>
      )}
    </Link>
  );
}

export function Dashboard() {
  const data = useData();
  if (!data) return <Loading />;

  const upcoming = data.events.filter(isUpcoming).sort(byDate);
  const [next, ...rest] = upcoming;
  const pending = data.tasks.filter((t) => !t.done).sort(byUrgency);

  return (
    <>
      <PageHeader title="Inicio">
        <NewEventButton />
      </PageHeader>

      {next ? (
        <NextEvent event={next} tasks={data.tasks} />
      ) : (
        <EmptyState
          title="No hay eventos próximos"
          text="Registra un evento con su fecha para ver aquí cuánto falta y qué queda por hacer."
        />
      )}

      <div className="mt-10 grid items-start gap-10 xl:grid-cols-2">
        {rest.length > 0 && (
          <section>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-3xl">Después</h2>
              <Link href="/eventos" className="btn-link">
                Ver todos los eventos
              </Link>
            </div>
            <ul className="panel divide-y divide-borde overflow-hidden">
              {rest.slice(0, 4).map((e) => (
                <EventRow key={e.id} event={e} tasks={data.tasks} />
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="mb-4 text-3xl">Tareas pendientes</h2>
          {pending.length > 0 ? (
            <>
              <TaskList tasks={pending.slice(0, 6)} events={data.events} />
              {pending.length > 6 && (
                <p className="mt-2 text-sm text-salvia">
                  Se muestran las 6 más urgentes de {pending.length}.
                </p>
              )}
            </>
          ) : (
            <p className="text-salvia">No queda nada pendiente.</p>
          )}
        </section>
      </div>
    </>
  );
}
