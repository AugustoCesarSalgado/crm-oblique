/** La estrella de cuatro puntas del logo. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0c1.2 7 5 10.8 12 12-7 1.2-10.8 5-12 12-1.2-7-5-10.8-12-12C7 10.8 10.8 7 12 0Z" />
    </svg>
  );
}
