"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type {
  OutcomeGroup,
  LapSummary,
  PersonalHighlight,
  SiteConfig,
  WorkProject,
} from "@/lib/content";
import { PersonalHighlights } from "./PersonalHighlights";

type WorkTimelineProps = {
  siteConfig: SiteConfig;
  groups: OutcomeGroup[];
  personal: PersonalHighlight[];
  lap: LapSummary | null;
};

export function WorkTimeline({
  siteConfig,
  groups,
  personal,
  lap,
}: WorkTimelineProps) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const personalItemCount = personal.length + (lap ? 1 : 0);
  const hasPersonalSection = personalItemCount > 0;
  const firstProjectSectionIndex = hasPersonalSection ? 2 : 1;

  // Continue numbering after personal highlights + career break.
  const projectIndexById = new Map(
    groups
      .flatMap((group) => group.projects)
      .map((project, index) => [
        project.id,
        personalItemCount + index + 1,
      ]),
  );

  const openProject = (project: WorkProject) => {
    router.push(`/work/${project.id}`);
  };

  return (
    <div className="relative z-10 flex h-dvh overflow-hidden">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="shrink-0 border-b border-rule px-6 py-5 md:px-12">
          <div className="flex items-center justify-between gap-6">
            <div>
              <h1 className="font-display text-[1.5rem] font-semibold leading-none tracking-[-0.04em] md:text-[1.75rem]">
                {siteConfig.name}
              </h1>
              <p className="mt-1.5 text-xs tracking-[-0.01em] text-muted">
                {siteConfig.title}
              </p>
            </div>

            <nav className="flex shrink-0 flex-col items-end gap-1 text-xs tracking-[-0.01em] text-muted md:flex-row md:items-center md:gap-x-5">
              <a href={`mailto:${siteConfig.email}`} className="style-link">
                {siteConfig.email}
              </a>
              <div className="flex items-center gap-x-5 md:contents">
                <Link href="/experience" className="style-link">
                  Experience
                </Link>
                {siteConfig.resumeUrl ? (
                  siteConfig.resumeUrl.startsWith("/") ? (
                    <Link href={siteConfig.resumeUrl} className="style-link">
                      Resume
                    </Link>
                  ) : (
                    <a href={siteConfig.resumeUrl} className="style-link">
                      Resume
                    </a>
                  )
                ) : null}
                {siteConfig.social.linkedin ? (
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="style-link"
                  >
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </nav>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="w-full pb-20 pt-10">
            <PersonalHighlights
              items={personal}
              lap={lap}
              sectionIndex={1}
            />

            {groups.map((group, groupIndex) => (
              <Fragment key={group.id}>
                  <motion.section
                    className={`w-full px-6 md:px-12 ${
                      group.id === "leadership-and-org"
                        ? "mb-0"
                        : groupIndex === groups.length - 1
                          ? "mb-0"
                          : "mb-14"
                    }`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: groupIndex * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="mb-2 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
                      <h2 className="font-display text-3xl font-semibold leading-none tracking-[-0.045em] md:text-4xl">
                        {group.name}
                      </h2>
                      <span className="text-[11px] tabular-nums text-faint">
                        {String(firstProjectSectionIndex + groupIndex).padStart(
                          2,
                          "0",
                        )}
                      </span>
                    </div>

                    <ul>
                      {group.projects.map((project) => {
                        const indexLabel = String(
                          projectIndexById.get(project.id) ?? 0,
                        ).padStart(2, "0");
                        const isHovered = hoveredId === project.id;

                        return (
                          <li
                            key={project.id}
                            className="border-b border-rule"
                            onMouseEnter={() => setHoveredId(project.id)}
                            onMouseLeave={() => setHoveredId(null)}
                          >
                            <motion.div
                              role="link"
                              tabIndex={0}
                              onClick={() => openProject(project)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  openProject(project);
                                }
                              }}
                              className="group relative w-full cursor-pointer py-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
                              animate={{
                                x: isHovered ? 4 : 0,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                            >
                              <div
                                className={`absolute inset-y-0 left-0 w-0.5 transition-colors duration-200 ${
                                  isHovered ? "bg-accent" : "bg-transparent"
                                }`}
                              />

                              <div className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-3 md:gap-5">
                                <span
                                  className={`text-[11px] tabular-nums transition-colors duration-200 ${
                                    isHovered ? "text-accent" : "text-faint"
                                  }`}
                                >
                                  {indexLabel}
                                </span>

                                <div className="min-w-0">
                                  <p
                                    className={`font-display text-[1.1rem] font-medium leading-snug tracking-[-0.03em] transition-colors duration-200 md:text-[1.25rem] ${
                                      isHovered
                                        ? "text-accent"
                                        : "text-foreground"
                                    }`}
                                  >
                                    {project.title}
                                    <span
                                      className={`ml-1.5 inline-block text-[10px] font-normal transition-all duration-200 ${
                                        isHovered
                                          ? "translate-x-0 opacity-100"
                                          : "-translate-x-1 opacity-0"
                                      }`}
                                      aria-hidden="true"
                                    >
                                      →
                                    </span>
                                  </p>
                                  <p
                                    className={`mt-1.5 text-xs tracking-[-0.01em] transition-colors duration-200 ${
                                      isHovered
                                        ? "text-foreground"
                                        : "text-muted"
                                    }`}
                                  >
                                    {project.employer}
                                    <span className="text-faint"> · </span>
                                    {project.role}
                                  </p>

                                  <AnimatePresence>
                                    {isHovered && (
                                      <motion.p
                                        initial={{
                                          opacity: 0,
                                          height: 0,
                                          y: -4,
                                        }}
                                        animate={{
                                          opacity: 1,
                                          height: "auto",
                                          y: 0,
                                        }}
                                        exit={{
                                          opacity: 0,
                                          height: 0,
                                          y: -4,
                                        }}
                                        transition={{
                                          duration: 0.25,
                                          ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="overflow-hidden text-[13px] leading-relaxed text-muted"
                                      >
                                        <span className="mt-3 block max-w-2xl">
                                          {project.description.slice(0, 150)}
                                          {project.description.length > 150
                                            ? "…"
                                            : ""}
                                        </span>
                                      </motion.p>
                                    )}
                                  </AnimatePresence>
                                </div>

                                <span
                                  className={`hidden shrink-0 text-[11px] tabular-nums transition-colors duration-200 sm:block ${
                                    isHovered
                                      ? "text-foreground"
                                      : "text-muted"
                                  }`}
                                >
                                  {project.period}
                                </span>
                              </div>
                            </motion.div>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.section>

                  {group.id === "leadership-and-org" ? (
                    <motion.div
                      className="mb-14 w-full px-6 pt-16 md:px-12 md:pt-24"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: groupIndex * 0.06 + 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href="/experience"
                        className="group flex items-center justify-between gap-4 border border-rule bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] px-5 py-4 transition-colors duration-200 hover:border-accent/40 md:px-6"
                      >
                        <p className="font-display text-[1.1rem] font-medium leading-snug tracking-[-0.03em] transition-colors duration-200 group-hover:text-accent md:text-[1.25rem]">
                          See experience
                        </p>
                        <span
                          className="shrink-0 text-sm tracking-[-0.01em] text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        >
                          Browse →
                        </span>
                      </Link>
                    </motion.div>
                  ) : null}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
