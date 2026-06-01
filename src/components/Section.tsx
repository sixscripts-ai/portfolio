import type { ReactNode } from "react";

export default function Section({
  label,
  title,
  children,
  id,
}: {
  label?: string;
  title?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="container py-20 md:py-28">
      {(label || title) && (
        <header className="mb-10 md:mb-14">
          {label && <p className="label">{label}</p>}
          {title && (
            <h2 className="font-display text-4xl md:text-5xl leading-[1.05] mt-3 max-w-3xl">
              {title}
            </h2>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
