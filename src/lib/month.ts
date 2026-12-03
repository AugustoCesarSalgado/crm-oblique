import type { IsoDate } from "./types";

const pad = (n: number) => String(n).padStart(2, "0");

/** Un mes se representa como "AAAA-MM". */
export function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split("-").map(Number);
  const date = new Date(y, m - 1 + delta, 1);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

/** Semanas de lunes a domingo; null en los huecos fuera del mes. */
export function monthWeeks(month: string): (IsoDate | null)[][] {
  const [y, m] = month.split("-").map(Number);
  const blanks = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const length = new Date(y, m, 0).getDate();
  const cells: (IsoDate | null)[] = [
    ...Array<null>(blanks).fill(null),
    ...Array.from({ length }, (_, i) => `${month}-${pad(i + 1)}`),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}
