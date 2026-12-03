"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarIcon, ChecklistIcon, HomeIcon, ToastIcon } from "./nav-icons";
import { Star } from "./star";

const LINKS = [
  { href: "/", label: "Inicio", Icon: HomeIcon },
  { href: "/eventos", label: "Eventos", Icon: ToastIcon },
  { href: "/calendario", label: "Calendario", Icon: CalendarIcon },
  { href: "/tareas", label: "Tareas de la sociedad", Icon: ChecklistIcon },
] as const;

export function NavList({ pathname }: { pathname: string }) {
  return (
    // En móvil, cuatro columnas con el icono arriba; en escritorio, lista vertical.
    <ul className="grid grid-cols-4 gap-1 md:grid-cols-1">
      {LINKS.map(({ href, label, Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex h-full flex-col items-center gap-1 rounded-sm px-1 py-2 text-center text-xs leading-tight transition-colors md:flex-row md:gap-3 md:px-3 md:py-2.5 md:text-left md:text-base ${
                active ? "bg-olivo-hondo" : "text-marfil/75 hover:bg-olivo-hondo/50 hover:text-marfil"
              }`}
            >
              <Icon className={`size-5 shrink-0 ${active ? "text-oro" : ""}`} />
              {label}
              {active && <Star className="ml-auto hidden size-3 shrink-0 text-oro md:block" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function NavLinks() {
  return <NavList pathname={usePathname()} />;
}
