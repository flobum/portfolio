import Link from "next/link";

export type NavTarget = {
  href: string;
  title: string;
  kind: string;
};

type PageNavProps = {
  prev: NavTarget | null;
  next: NavTarget | null;
  position: { index: number; total: number };
};

export function PageNav({ prev, next, position }: PageNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      className="mt-20 border-t border-rule pt-10"
      aria-label="Portfolio navigation"
    >
      <p className="mb-6 text-[11px] tabular-nums text-faint">
        {String(position.index).padStart(2, "0")} /{" "}
        {String(position.total).padStart(2, "0")}
      </p>

      <div className="grid grid-cols-2 gap-6">
        {prev ? (
          <Link
            href={prev.href}
            className="group min-w-0 text-left transition-colors duration-200"
          >
            <p className="text-[11px] tracking-[-0.01em] text-muted transition-colors duration-200 group-hover:text-accent">
              ← Previous
            </p>
            <p className="mt-2 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.03em] transition-colors duration-200 group-hover:text-accent md:text-[1.15rem]">
              {prev.title}
            </p>
            <p className="mt-1 text-[11px] tracking-[-0.01em] text-faint">
              {prev.kind}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={next.href}
            className="group min-w-0 text-right transition-colors duration-200"
          >
            <p className="text-[11px] tracking-[-0.01em] text-muted transition-colors duration-200 group-hover:text-accent">
              Next →
            </p>
            <p className="mt-2 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.03em] transition-colors duration-200 group-hover:text-accent md:text-[1.15rem]">
              {next.title}
            </p>
            <p className="mt-1 text-[11px] tracking-[-0.01em] text-faint">
              {next.kind}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
