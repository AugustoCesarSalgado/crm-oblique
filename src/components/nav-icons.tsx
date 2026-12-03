/** Iconos de línea fina, en la misma cuadrícula de 24×24. */
function Icon({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function HomeIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="m3 11 9-7.5 9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </Icon>
  );
}

/** Copa de brindis: los eventos. */
export function ToastIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M7 3h10l-.4 5a4.6 4.6 0 0 1-9.2 0L7 3Z" />
      <path d="M7.3 7h9.4" />
      <path d="M12 12.6V21" />
      <path d="M8 21h8" />
    </Icon>
  );
}

export function CalendarIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" strokeWidth="2" />
    </Icon>
  );
}

export function ChecklistIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="m3.5 6.5 1.8 1.8 3-3.3" />
      <path d="m3.5 16.5 1.8 1.8 3-3.3" />
      <path d="M12 7h8.5M12 17h8.5" />
    </Icon>
  );
}
