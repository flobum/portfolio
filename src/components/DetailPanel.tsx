"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { WorkProject } from "@/lib/content";

type DetailPanelProps = {
  project: WorkProject | null;
  onClose: () => void;
};

export function DetailPanel({ project, onClose }: DetailPanelProps) {
  const isOpen = project !== null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-foreground/20 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh flex-col overflow-hidden border-l border-rule bg-background transition-[width,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:relative md:z-auto ${
          isOpen
            ? "w-full translate-x-0 md:w-[min(440px,40vw)]"
            : "w-full translate-x-full md:w-0 md:translate-x-0 md:border-l-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="h-full w-full shrink-0 md:w-[min(440px,40vw)]">
          <AnimatePresence mode="wait">
            {project && (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col overflow-y-auto px-8 py-10 md:px-10 md:py-12"
              >
                <div className="mb-12 flex items-start justify-between gap-4">
                  <p className="font-display text-lg font-semibold tracking-[-0.03em]">
                    {project.employer}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="style-link shrink-0 text-xs text-muted"
                    aria-label="Close"
                  >
                    Close
                  </button>
                </div>

                <p className="text-[11px] tabular-nums text-muted">{project.period}</p>

                <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-muted">{project.role}</p>

                <p className="mt-8 text-[15px] leading-[1.7] text-foreground/80">
                  {project.description}
                </p>

                {project.tags.length > 0 && (
                  <p className="mt-10 text-xs leading-relaxed text-muted">
                    {project.tags.join(" · ")}
                  </p>
                )}

                <div className="mt-auto pt-12">
                  {(project.href || project.employerHref) && (
                    <a
                      href={project.href ?? project.employerHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="style-link text-sm font-medium"
                    >
                      {project.href ? "View project" : project.employer} ↗
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </>
  );
}
