import type { Metadata } from "next";
import { SocietyTasks } from "@/components/society-tasks";

export const metadata: Metadata = { title: "Tareas de la sociedad" };

export default function TasksPage() {
  return <SocietyTasks />;
}
