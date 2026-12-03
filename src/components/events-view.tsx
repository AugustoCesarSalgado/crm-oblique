"use client";

import { useState } from "react";
import { byDate, capitalize, formatDate, isUpcoming } from "@/lib/format";
import { useData } from "@/lib/store";
import type { CompanyEvent } from "@/lib/types";
import { EventRow } from "./event-row";
import { NewEventButton } from "./new-event-button";
import { EmptyState, Loading, PageHeader, Tabs } from "./page-parts";

export function EventsView() {
  const data = useData();
  const [when, setWhen] = useState<"upcoming" | "past">("upcoming");
  if (!data) return <Loading />;

  const list = data.events.filter((e) => isUpcoming(e) === (when === "upcoming")).sort(byDate);
  if (when === "past") list.reverse();

  const months = new Map<string, CompanyEvent[]>();
  for (const event of list) {
    const month = capitalize(formatDate(event.date, { month: "long", year: "numeric" }));
    months.set(month, [...(months.get(month) ?? []), event]);
  }

  return (
    <>
      <PageHeader title="Eventos">
        <NewEventButton />
      </PageHeader>
      <Tabs
        label="Filtrar eventos"
        value={when}
        onChange={setWhen}
        options={[
          { value: "upcoming", label: "Próximos" },
          { value: "past", label: "Realizados" },
        ]}
      />

      {list.length === 0 ? (
        <div className="mt-6">
          {when === "upcoming" ? (
            <EmptyState title="No hay eventos próximos" text="Crea un evento con el botón “Nuevo evento”." />
          ) : (
            <EmptyState title="Aún no hay eventos realizados" text="Cuando pase la fecha de un evento, aparecerá aquí." />
          )}
        </div>
      ) : (
        [...months].map(([month, events]) => (
          <section key={month} className="mt-8">
            <h2 className="mb-3 text-2xl text-oro-hondo">{month}</h2>
            <ul className="panel divide-y divide-borde overflow-hidden">
              {events.map((e) => (
                <EventRow key={e.id} event={e} tasks={data.tasks} />
              ))}
            </ul>
          </section>
        ))
      )}
    </>
  );
}
