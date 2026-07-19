import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdjacentDetailNav, getLap } from "@/lib/content";
import { DetailNav } from "@/components/DetailNav";
import { renderMarkdoc } from "@/components/markdoc/render";

export async function generateMetadata() {
  const lap = await getLap();
  if (!lap) return { title: "14 months travelling and consulting" };
  return {
    title: `${lap.title} — Rohan Fleming`,
    description: lap.lede || lap.subtitle,
  };
}

export default async function LapPage() {
  const lap = await getLap();
  if (!lap) notFound();

  const body = renderMarkdoc(lap.content.node);
  const hasBody = lap.content.node.children.length > 0;
  const nav = await getAdjacentDetailNav("/lap");

  return (
    <div className="relative z-10 min-h-dvh overflow-y-auto">
      <header className="border-b border-rule px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-6">
          <Link
            href="/"
            className="style-link text-xs tracking-[-0.01em] text-muted"
          >
            ← Rohan Fleming
          </Link>
          <p className="text-xs tracking-[-0.01em] text-muted">{lap.subtitle}</p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-12 md:pt-16">
        <p className="text-[11px] font-medium tracking-[-0.01em] text-muted uppercase">
          {lap.subtitle}
        </p>

        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
          {lap.title}
        </h1>

        {lap.lede ? (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 md:text-xl md:leading-relaxed">
            {lap.lede}
          </p>
        ) : null}

        {lap.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={lap.cover}
            alt=""
            className="mt-12 w-full object-cover"
          />
        ) : null}

        {hasBody ? (
          <div className="case-study prose-case mt-14">{body}</div>
        ) : null}

        <DetailNav {...nav} />
      </article>
    </div>
  );
}
