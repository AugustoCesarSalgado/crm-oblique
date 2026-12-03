# Oblique CRM

CRM para la gestión de eventos y tareas de Oblique.

Next.js, React, TypeScript y Tailwind CSS.

## Uso

```bash
pnpm install
pnpm dev
```

Abrir http://localhost:3000

Otros comandos: `pnpm build`, `pnpm start`, `pnpm lint`.

## Datos

Todavía no hay base de datos. La información se guarda en el `localStorage` del
navegador: no se comparte entre personas ni dispositivos y se pierde si se borran
los datos del sitio. Toda la lectura y escritura está en `src/lib/store.ts`.

## Pendiente

- Base de datos
- Gestión de usuarios (hoy el responsable de una tarea es texto libre)

## Ajustes

Moneda y formato regional: `src/lib/config.ts`.
