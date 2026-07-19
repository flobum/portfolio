import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAdjacentDetailNav,
  getAllPersonalSlugs,
  getPersonal,
} from "@/lib/content";
import { DetailNav } from "@/components/DetailNav";
import { renderMarkdoc } from "@/components/markdoc/render";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllPersonalSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPersonal(slug);
  if (!item) return { title: "Personal" };
  return {
    title: `${item.title} — Rohan Fleming`,
    description: item.lede || item.summary,
  };
}

export default async function PersonalPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPersonal(slug);
  if (!item) notFound();

  const body = renderMarkdoc(item.content.node);
  const hasBody = item.content.node.children.length > 0;
  const nav = await getAdjacentDetailNav(`/personal/${slug}`);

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
          <p className="text-xs tabular-nums text-muted">{item.period}</p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-12 md:pt-16">
        <p className="text-[11px] font-medium tracking-[-0.01em] text-muted uppercase">
          {item.label}
          {item.detail ? (
            <>
              <span className="text-faint"> · </span>
              {item.detail}
            </>
          ) : null}
        </p>

        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
          {item.title}
        </h1>

        {item.lede ? (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 md:text-xl md:leading-relaxed">
            {item.lede}
          </p>
        ) : null}

        {item.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.cover}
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
