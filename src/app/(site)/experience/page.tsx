import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { GoWayWayBack } from "@/components/GoWayWayBack";
import {
  getExperience,
  getPortfolioContent,
  type ExperienceSection,
} from "@/lib/content";

export async function generateMetadata() {
  return {
    title: "Experience — Rohan Fleming",
    description: "Roles by company — product design history and education.",
  };
}

function ExternalOrInternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function ExperienceSectionBlock({
  section,
  isLast = false,
}: {
  section: ExperienceSection;
  isLast?: boolean;
}) {
  if (section.type === "break") {
    const body = (
      <>
        <p className="text-[11px] font-medium tracking-[-0.01em] text-accent uppercase">
          {section.label}
        </p>
        <div className="mt-2 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold leading-none tracking-[-0.04em] md:text-3xl">
            {section.title}
            {section.href ? (
              <span
                className="ml-2 inline-block align-middle text-[1.15rem] font-normal leading-none opacity-70"
                aria-hidden="true"
              >
                ↗
              </span>
            ) : null}
          </h2>
          <span className="shrink-0 text-[11px] tabular-nums text-muted">
            {section.period}
          </span>
        </div>
        {section.summary ? (
          <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
            {section.summary}
          </p>
        ) : null}
      </>
    );

    return (
      <section className={isLast ? "mb-0" : "mb-12"}>
        {section.href ? (
          <ExternalOrInternalLink
            href={section.href}
            className="group block border border-rule bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] px-5 py-6 transition-colors duration-200 hover:border-accent/40 md:px-6"
          >
            {body}
          </ExternalOrInternalLink>
        ) : (
          <div className="border border-rule bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] px-5 py-6 md:px-6">
            {body}
          </div>
        )}
      </section>
    );
  }

  const heading = (
    <div className="mb-1 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
      <h2 className="font-display text-3xl font-semibold leading-none tracking-[-0.045em] transition-colors duration-200 group-hover:text-accent md:text-4xl">
        {section.name}
        {section.href ? (
          <span
            className="ml-2 inline-block translate-x-[-0.2em] translate-y-[0.2em] align-middle text-[1.25rem] font-normal leading-none opacity-0 transition-all duration-200 group-hover:translate-x-[0.1em] group-hover:translate-y-[-0.1em] group-hover:opacity-100 md:text-[1.4rem]"
            aria-hidden="true"
          >
            ↗
          </span>
        ) : null}
      </h2>
      <span className="shrink-0 text-[11px] tabular-nums text-muted">
        {section.period}
      </span>
    </div>
  );

  return (
    <section className={isLast ? "mb-0" : "mb-12"}>
      {section.href ? (
        <ExternalOrInternalLink href={section.href} className="group block">
          {heading}
        </ExternalOrInternalLink>
      ) : (
        heading
      )}

      <ul>
        {section.roles.map((role) => (
          <li
            key={`${role.role}-${role.period}`}
            className="border-b border-rule py-4"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="min-w-0 font-display text-[1.05rem] font-medium leading-snug tracking-[-0.03em] md:text-[1.15rem]">
                {role.role}
              </p>
              <span className="hidden shrink-0 text-[11px] tabular-nums text-muted sm:block">
                {role.period}
              </span>
            </div>
            <p className="mt-1 text-[11px] tabular-nums text-muted sm:hidden">
              {role.period}
            </p>
            {role.highlights.length > 0 ? (
              <ul className="mt-2 max-w-2xl space-y-1.5 text-[13px] leading-relaxed text-muted">
                {role.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : role.summary ? (
              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted">
                {role.summary}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ExperiencePage() {
  const [experience, portfolio] = await Promise.all([
    getExperience(),
    getPortfolioContent(),
  ]);

  if (!experience) notFound();

  const { site } = portfolio;

  const atlassianIndex = experience.sections.findIndex(
    (section) => section.type === "company" && section.name === "Atlassian",
  );
  const mainSections =
    atlassianIndex >= 0
      ? experience.sections.slice(0, atlassianIndex + 1)
      : experience.sections;
  const archiveSections =
    atlassianIndex >= 0 ? experience.sections.slice(atlassianIndex + 1) : [];

  return (
    <div className="relative z-10 min-h-dvh overflow-y-auto">
      <header className="border-b border-rule px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-6">
          <Link
            href="/"
            className="style-link text-xs tracking-[-0.01em] text-muted"
          >
            ← {site.name}
          </Link>
          <div className="flex items-center gap-x-5 text-xs tracking-[-0.01em] text-muted">
            {site.resumeUrl ? (
              <ExternalOrInternalLink
                href={site.resumeUrl}
                className="style-link"
              >
                Resume
              </ExternalOrInternalLink>
            ) : null}
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:px-12 md:pt-16">
        <p className="text-[11px] font-medium tracking-[-0.01em] text-muted uppercase">
          History
        </p>

        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
          Experience
        </h1>

        {experience.intro ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {experience.intro}
          </p>
        ) : null}

        <div className="mt-14">
          {mainSections.map((section, index) => (
            <ExperienceSectionBlock
              key={
                section.type === "break"
                  ? `break-${section.period}`
                  : section.name
              }
              section={section}
              isLast={
                archiveSections.length === 0 &&
                index === mainSections.length - 1
              }
            />
          ))}

          {archiveSections.length > 0 ? (
            <GoWayWayBack count={archiveSections.length}>
              {archiveSections.map((section, index) => (
                <ExperienceSectionBlock
                  key={
                    section.type === "break"
                      ? `break-${section.period}`
                      : section.name
                  }
                  section={section}
                  isLast={index === archiveSections.length - 1}
                />
              ))}
            </GoWayWayBack>
          ) : null}
        </div>

        {experience.education.length > 0 ? (
          <section className="mt-16">
            <div className="mb-1 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
              <h2 className="font-display text-3xl font-semibold leading-none tracking-[-0.045em] md:text-4xl">
                Education
              </h2>
              <span className="text-[11px] tabular-nums text-faint">
                {String(experience.education.length).padStart(2, "0")}
              </span>
            </div>

            <ul>
              {experience.education.map((item) => (
                <li
                  key={`${item.school}-${item.credential}`}
                  className="border-b border-rule py-4"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-display text-[1.05rem] font-medium leading-snug tracking-[-0.03em] md:text-[1.15rem]">
                        {item.credential}
                      </p>
                      <p className="mt-1 text-xs tracking-[-0.01em] text-muted">
                        {item.school}
                      </p>
                    </div>
                    <span className="hidden shrink-0 text-[11px] tabular-nums text-muted sm:block">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] tabular-nums text-muted sm:hidden">
                    {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  );
}
