import Image from "next/image";

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-4xl md:text-5xl">{title}</h1>
      {children}
    </div>
  );
}

export function EmptyState({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="panel flex flex-col items-center px-6 py-12 text-center">
      <Image src="/brand/isotipo.svg" alt="" width={430} height={425} className="mb-4 h-auto w-24" />
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-2 max-w-sm text-salvia">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function Loading() {
  return (
    <p role="status" className="py-10 text-salvia">
      Cargando…
    </p>
  );
}

export function Tabs<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-5 border-b border-borde">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`-mb-px border-b-2 px-0.5 pb-2 ${
            value === o.value ? "border-oro" : "border-transparent text-salvia hover:text-olivo"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
