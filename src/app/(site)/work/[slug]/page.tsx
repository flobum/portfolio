import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdjacentDetailNav, getAllProjectSlugs, getProject } from "@/lib/content";
import { DetailNav } from "@/components/DetailNav";
import { renderMarkdoc } from "@/components/markdoc/render";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: `${project.title} — Rohan Fleming`,
    description: project.goal || project.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const body = renderMarkdoc(project.content.node);
  const nav = await getAdjacentDetailNav(`/work/${slug}`);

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
          <p className="text-xs tabular-nums text-muted">{project.period}</p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-12 md:pt-16">
        <p className="text-[11px] font-medium tracking-[-0.01em] text-muted uppercase">
          {project.employer}
          <span className="text-faint"> · </span>
          {project.role}
        </p>

        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
          {project.title}
        </h1>

        {project.goal ? (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 md:text-xl md:leading-relaxed">
            {project.goal}
          </p>
        ) : null}

        {project.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.cover}
            alt=""
            className="mt-12 w-full object-cover"
          />
        ) : null}

        <div className="case-study prose-case mt-14">{body}</div>

        {project.tags.length > 0 ? (
          <div className="mt-12 flex flex-wrap gap-x-4 gap-y-2">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs text-muted">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <DetailNav {...nav} />
      </article>
    </div>
  );
}
