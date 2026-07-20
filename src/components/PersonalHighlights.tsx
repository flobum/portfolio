"use client";

import { motion } from "motion/react";
import type { LapSummary, PersonalHighlight } from "@/lib/content";
import { CareerBreak } from "./CareerBreak";
import { PersonalHighlightRow } from "./PersonalHighlightRow";

type PersonalHighlightsProps = {
  items: PersonalHighlight[];
  lap: LapSummary | null;
  sectionIndex?: number;
};

export function PersonalHighlights({
  items = [],
  lap,
  sectionIndex = 1,
}: PersonalHighlightsProps) {
  const count = items.length + (lap ? 1 : 0);
  if (count === 0) return null;

  return (
    <motion.section
      className="mb-14 w-full px-6 md:px-12"
      aria-label="Personal highlights"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="mb-2 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
        <h2 className="font-display text-3xl font-semibold leading-none tracking-[-0.045em] md:text-4xl">
          Personal highlights
        </h2>
        <span className="text-[11px] tabular-nums text-faint">
          {String(sectionIndex).padStart(2, "0")}
        </span>
      </div>

      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            <PersonalHighlightRow item={item} index={index + 1} />
          </li>
        ))}
        {lap ? (
          <li>
            <CareerBreak
              title={lap.title}
              subtitle={lap.subtitle}
              index={items.length + 1}
            />
          </li>
        ) : null}
      </ul>
    </motion.section>
  );
}
