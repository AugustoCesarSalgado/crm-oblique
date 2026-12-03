import type { Metadata } from "next";
import { Suspense } from "react";
import { EventDetail } from "@/components/event-detail";
import { Loading } from "@/components/page-parts";

export const metadata: Metadata = { title: "Evento" };

export default function EventPage() {
  return (
    <Suspense fallback={<Loading />}>
      <EventDetail />
    </Suspense>
  );
}
