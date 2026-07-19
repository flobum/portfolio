import Link from "next/link";

export type DetailNavNeighbor = {
  href: string;
  title: string;
  kind: "strength" | "personal" | "lap" | "project";
};

type DetailNavProps = {
  prev: DetailNavNeighbor | null;
  next: DetailNavNeighbor | null;
  index: number;
  total: number;
};

const KIND_LABEL: Record<DetailNavNeighbor["kind"], string> = {
  strength: "Strength",
  personal: "Personal",
  lap: "Lap",
  project: "Project",
};

export function DetailNav({ prev, next, index, total }: DetailNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      className="mt-20 border-t border-rule pt-10"
      aria-label="Continue through portfolio"
    >
      <p className="mb-6 text-[11px] tabular-nums text-faint">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>

      <div className="grid grid-cols-2 gap-6">
        {prev ? (
          <Link
            href={prev.href}
            className="group min-w-0 text-left transition-colors duration-200 hover:text-accent"
          >
            <p className="text-[11px] tracking-[-0.01em] text-muted">
              ← {KIND_LABEL[prev.kind]}
            </p>
            <p className="mt-2 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.03em] md:text-[1.2rem]">
              {prev.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={next.href}
            className="group min-w-0 text-right transition-colors duration-200 hover:text-accent"
          >
            <p className="text-[11px] tracking-[-0.01em] text-muted">
              {KIND_LABEL[next.kind]} →
            </p>
            <p className="mt-2 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.03em] md:text-[1.2rem]">
              {next.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
