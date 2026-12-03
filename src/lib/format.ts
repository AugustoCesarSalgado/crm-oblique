import { CURRENCY, LOCALE } from "./config";
import type { CompanyEvent, IsoDate, Task } from "./types";

/** Interpreta "AAAA-MM-DD" en hora local (new Date(iso) lo tomaría como UTC). */
export function parseDate(iso: IsoDate): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(iso: IsoDate, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(LOCALE, options).format(parseDate(iso));
}

export function todayIso(): IsoDate {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function daysUntil(iso: IsoDate): number {
  return Math.round((parseDate(iso).getTime() - parseDate(todayIso()).getTime()) / 86_400_000);
}

export function countdown(iso: IsoDate): string {
  const days = daysUntil(iso);
  if (days === 0) return "Es hoy";
  if (days === 1) return "Es mañana";
  if (days > 1) return `Faltan ${days} días`;
  return days === -1 ? "Fue ayer" : `Fue hace ${-days} días`;
}

export function formatMoney(amount: number | null): string {
  if (amount === null) return "Sin precio";
  return new Intl.NumberFormat(LOCALE, { style: "currency", currency: CURRENCY }).format(amount);
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function isUpcoming(event: CompanyEvent): boolean {
  return event.date >= todayIso();
}

export const byDate = (a: CompanyEvent, b: CompanyEvent) =>
  (a.date + a.time).localeCompare(b.date + b.time);

/** Pendientes primero; dentro de cada grupo, la fecha límite más cercana arriba. */
export const byUrgency = (a: Task, b: Task) =>
  Number(a.done) - Number(b.done) ||
  (a.dueDate || "9999").localeCompare(b.dueDate || "9999");
