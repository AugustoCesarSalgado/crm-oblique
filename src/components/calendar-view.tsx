"use client";

import Link from "next/link";
import { useState } from "react";
import { byDate, capitalize, formatDate, todayIso } from "@/lib/format";
import { monthWeeks, shiftMonth } from "@/lib/month";
import { useData } from "@/lib/store";
import { EventRow } from "./event-row";
import { NewEventButton } from "./new-event-button";
import { Loading, PageHeader } from "./page-parts";
import { Star } from "./star";

const WEEKDAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

export function CalendarView() {
  const data = useData();
  // null = el mes actual. La fecha de hoy solo se lee ya en el navegador.
  const [picked, setPicked] = useState<string | null>(null);
  if (!data) return <Loading />;

  const today = todayIso();
  const month = picked ?? today.slice(0, 7);
  const title = capitalize(formatDate(`${month}-01`, { month: "long", year: "numeric" }));
  const events = data.events.filter((e) => e.date.startsWith(month)).sort(byDate);

  return (
    <>
      <PageHeader title="Calendario">
        <NewEventButton />
      </PageHeader>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 aria-live="polite" className="text-3xl text-oro-hondo">
          {title}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            className="btn-secondary"
            aria-label="Mes anterior"
            onClick={() => setPicked(shiftMonth(month, -1))}
          >
            <Chevron className="rotate-180" />
          </button>
          <button type="button" className="btn-secondary" onClick={() => setPicked(null)}>
            Hoy
          </button>
          <button
            type="button"
            className="btn-secondary"
            aria-label="Mes siguiente"
            onClick={() => setPicked(shiftMonth(month, 1))}
          >
            <Chevron />
          </button>
        </div>
      </div>

      <div className="panel overflow-hidden">
        <table className="w-full table-fixed border-collapse">
          <caption className="sr-only">Eventos de {title}</caption>
          <thead>
            <tr className="bg-olivo text-marfil">
              {WEEKDAYS.map((day) => (
                <th key={day} scope="col" className="py-2 text-sm font-normal">
                  <abbr title={day} className="no-underline">
                    {day.slice(0, 3)}
                  </abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-borde">
            {monthWeeks(month).map((week, i) => (
              <tr key={i} className="divide-x divide-borde">
                {week.map((date, j) => {
                  if (!date) return <td key={j} className="bg-lino" />;
                  const ofDay = events.filter((e) => e.date === date);
                  const isToday = date === today;
                  return (
                    <td
                      key={date}
                      aria-current={isToday ? "date" : undefined}
                      className="h-16 p-1 align-top lg:h-28 lg:p-1.5"
                    >
                      <span
                        className={`mx-auto grid size-7 place-items-center rounded-full tabular-nums lg:mx-0 ${
                          isToday ? "bg-oro font-medium text-olivo-hondo" : ""
                        }`}
                      >
                        {Number(date.slice(8))}
                      </span>

                      {/* Pantallas angostas: solo una estrella por evento; el detalle va debajo. */}
                      {ofDay.length > 0 && (
                        <span className="mt-1 flex flex-wrap justify-center gap-0.5 lg:hidden">
                          {ofDay.map((e) => (
                            <Star key={e.id} className="size-3 text-oro" />
                          ))}
                          <span className="sr-only">{ofDay.map((e) => e.name).join(", ")}</span>
                        </span>
                      )}

                      <ul className="mt-1 hidden space-y-1 lg:block">
                        {ofDay.map((e) => (
                          <li key={e.id}>
                            <Link
                              href={`/eventos/${e.id}`}
                              title={[e.name, e.time, e.venue].filter(Boolean).join(", ")}
                              className={`block rounded-sm border-l-2 border-oro px-1.5 py-1 text-sm leading-tight transition-colors ${
                                date < today
                                  ? "bg-lino text-salvia hover:bg-oro-suave"
                                  : "bg-oro-suave hover:bg-olivo hover:text-marfil"
                              }`}
                            >
                              <span className="line-clamp-2 break-words">{e.name}</span>
                              {e.time && <span className="block text-xs tabular-nums">{e.time}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {events.length === 0 ? (
        <p className="mt-4 text-salvia">No hay eventos en este mes.</p>
      ) : (
        <ul className="panel mt-6 divide-y divide-borde overflow-hidden lg:hidden">
          {events.map((e) => (
            <EventRow key={e.id} event={e} tasks={data.tasks} />
          ))}
        </ul>
      )}
    </>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`size-4 ${className}`}>
      <path d="m6 3 5 5-5 5" />
    </svg>
  );
}
