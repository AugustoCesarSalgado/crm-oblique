"use client";

// Almacenamiento temporal en el navegador (localStorage) mientras no hay base
// de datos. Los componentes solo usan `useData` y las funciones exportadas, así
// que al conectar la base de datos se reemplaza este archivo.

import { useSyncExternalStore } from "react";
import type { CompanyEvent, Data, Task } from "./types";

const KEY = "oblique-crm:v1";
const EMPTY: Data = { events: [], tasks: [] };

let cache: Data | null = null;
const listeners = new Set<() => void>();

function read(): Data {
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return EMPTY;
  try {
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<Data>) };
  } catch {
    // No perder lo guardado si el contenido está dañado.
    window.localStorage.setItem(`${KEY}:respaldo`, raw);
    return EMPTY;
  }
}

function getSnapshot(): Data {
  cache ??= read();
  return cache;
}

const getServerSnapshot = () => null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Mantiene sincronizadas varias pestañas abiertas.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function update(change: (data: Data) => Data) {
  const next = change(getSnapshot());
  window.localStorage.setItem(KEY, JSON.stringify(next));
  cache = next;
  listeners.forEach((l) => l());
}

/** null mientras la página todavía no ha leído los datos del navegador. */
export function useData(): Data | null {
  return useSyncExternalStore<Data | null>(subscribe, getSnapshot, getServerSnapshot);
}

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  return list.some((x) => x.id === item.id)
    ? list.map((x) => (x.id === item.id ? item : x))
    : [...list, item];
}

export type EventInput = Omit<CompanyEvent, "id" | "notes">;
export type TaskInput = Omit<Task, "id" | "done">;

export function createEvent(input: EventInput): string {
  const id = newId();
  update((d) => ({ ...d, events: [...d.events, { ...input, id, notes: [] }] }));
  return id;
}

export function saveEvent(event: CompanyEvent) {
  update((d) => ({ ...d, events: upsert(d.events, event) }));
}

export function deleteEvent(id: string) {
  update((d) => ({
    events: d.events.filter((e) => e.id !== id),
    tasks: d.tasks.filter((t) => t.eventId !== id),
  }));
}

function changeEvent(id: string, change: (e: CompanyEvent) => CompanyEvent) {
  update((d) => ({ ...d, events: d.events.map((e) => (e.id === id ? change(e) : e)) }));
}

export function addNote(eventId: string, text: string) {
  const note = { id: newId(), text, createdAt: new Date().toISOString() };
  changeEvent(eventId, (e) => ({ ...e, notes: [note, ...e.notes] }));
}

export function deleteNote(eventId: string, noteId: string) {
  changeEvent(eventId, (e) => ({ ...e, notes: e.notes.filter((n) => n.id !== noteId) }));
}

export function createTask(input: TaskInput) {
  update((d) => ({ ...d, tasks: [...d.tasks, { ...input, id: newId(), done: false }] }));
}

export function saveTask(task: Task) {
  update((d) => ({ ...d, tasks: upsert(d.tasks, task) }));
}

export function toggleTask(id: string) {
  update((d) => ({
    ...d,
    tasks: d.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
  }));
}

export function deleteTask(id: string) {
  update((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id) }));
}
