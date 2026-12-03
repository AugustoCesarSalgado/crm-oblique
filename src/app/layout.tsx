import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Oblique CRM", template: "%s · Oblique CRM" },
  description: "Gestión de eventos y tareas de Oblique",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jost.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-dvh md:flex">
        <Sidebar />
        <main className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-10">
          <div className="max-w-5xl">{children}</div>
        </main>
      </body>
    </html>
  );
}
