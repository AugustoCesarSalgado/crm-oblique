import Link from "next/link";
import { formatDate, formatMoney } from "@/lib/format";
import type { CompanyEvent, Task } from "@/lib/types";

export function EventRow({ event, tasks }: { event: CompanyEvent; tasks: Task[] }) {
  const pending = tasks.filter((t) => t.eventId === event.id && !t.done).length;
  return (
    <li>
      <Link
        href={`/eventos/${event.id}`}
        className="flex items-center gap-5 px-4 py-4 transition-colors hover:bg-oro-suave/50"
      >
        <time dateTime={event.date} className="w-14 shrink-0 text-center">
          <span className="block font-display text-4xl leading-none font-semibold lining-nums">
            {formatDate(event.date, { day: "numeric" })}
          </span>
          <span className="text-sm text-oro-hondo">{formatDate(event.date, { month: "short" })}</span>
        </time>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-1 border-l border-borde pl-5">
          <div className="min-w-0">
            <p className="truncate font-display text-2xl font-semibold">{event.name}</p>
            <p className="text-sm text-salvia">
              {[event.client, event.venue, event.time].filter(Boolean).join(", ") || "Sin cliente ni lugar"}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="tabular-nums">{formatMoney(event.price)}</p>
            <p className="text-sm text-salvia">
              {pending === 0 ? "Sin pendientes" : pending === 1 ? "1 pendiente" : `${pending} pendientes`}
            </p>
          </div>
        </div>
      </Link>
    </li>
  );
}
