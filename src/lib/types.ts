/** Fecha de calendario sin zona horaria: "AAAA-MM-DD". Cadena vacía = sin fecha. */
export type IsoDate = string;

export type EventNote = {
  id: string;
  text: string;
  createdAt: string;
};

export type CompanyEvent = {
  id: string;
  name: string;
  date: IsoDate;
  time: string;
  venue: string;
  client: string;
  /** Lo que se cobra por el evento. null = todavía sin definir. */
  price: number | null;
  description: string;
  notes: EventNote[];
};

export type Task = {
  id: string;
  /** null = tarea de la sociedad (no pertenece a un evento). */
  eventId: string | null;
  title: string;
  details: string;
  owner: string;
  dueDate: IsoDate;
  done: boolean;
};

export type Data = {
  events: CompanyEvent[];
  tasks: Task[];
};
