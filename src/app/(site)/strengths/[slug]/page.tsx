import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAdjacentDetailNav,
  getAllCapabilitySlugs,
  getCapability,
} from "@/lib/content";
import { DetailNav } from "@/components/DetailNav";
import { renderMarkdoc } from "@/components/markdoc/render";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllCapabilitySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const capability = await getCapability(slug);
  if (!capability) return { title: "Strength" };
  return {
    title: `${capability.title} — Rohan Fleming`,
    description: capability.blurb,
  };
}

export default async function StrengthPage({ params }: PageProps) {
  const { slug } = await params;
  const capability = await getCapability(slug);
  if (!capability) notFound();

  const body = renderMarkdoc(capability.content.node);
  const hasBody = capability.content.node.children.length > 0;
  const nav = await getAdjacentDetailNav(`/strengths/${slug}`);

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
          <p className="text-xs tracking-[-0.01em] text-muted">Strength</p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-12 md:pt-16">
        <div
          className="h-1.5 w-16"
          style={{ backgroundColor: capability.color }}
          aria-hidden="true"
        />

        <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
          {capability.title}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 md:text-xl md:leading-relaxed">
          {capability.blurb}
        </p>

        {hasBody ? (
          <div className="case-study prose-case mt-14">{body}</div>
        ) : null}

        <DetailNav {...nav} />
      </article>
    </div>
  );
}
