"use client";

import { useRouter } from "next/navigation";
import { createEvent } from "@/lib/store";
import { EventForm } from "./event-form";
import { useDialogState } from "./modal";

export function NewEventButton() {
  const router = useRouter();
  const [open, setOpen] = useDialogState();
  return (
    <>
      <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
        Nuevo evento
      </button>
      {open && (
        <EventForm
          title="Nuevo evento"
          submitLabel="Crear evento"
          onClose={() => setOpen(null)}
          onSubmit={(input) => {
            const id = createEvent(input);
            setOpen(null);
            router.push(`/eventos/${id}`);
          }}
        />
      )}
    </>
  );
}
