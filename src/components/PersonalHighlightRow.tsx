"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { PersonalHighlight } from "@/lib/content";

type PersonalHighlightRowProps = {
  item: PersonalHighlight;
  index: number;
};

type RowMotion = {
  phrases?: readonly string[];
  scene?: () => ReactNode;
};

const ROW_MOTIONS: Record<string, RowMotion> = {
  "hear-each-other-out": {
    phrases: [
      "Building another way to listen",
      "Of course it's got AI",
      "I'm trying to make sharing easy",
      "And move conversations along",
      "I gave it a dumb name",
      "it's flower mouth",
    ],
  },
};

export function PersonalHighlightRow({
  item,
  index,
}: PersonalHighlightRowProps) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const motionConfig = ROW_MOTIONS[item.id];
  const phrases = motionConfig?.phrases;

  useEffect(() => {
    if (!hovered || !phrases?.length) return;

    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);

    return () => window.clearInterval(id);
  }, [hovered, phrases]);

  const label =
    hovered && phrases?.length ? phrases[phraseIndex] : item.title;

  const open = () => router.push(`/personal/${item.id}`);

  return (
    <div
      role="link"
      tabIndex={0}
      className="group relative w-full cursor-pointer overflow-hidden border-b border-rule py-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
      onMouseEnter={() => {
        setHovered(true);
        if (phrases?.length) {
          setPhraseIndex(Math.floor(Math.random() * phrases.length));
        }
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
    >
      <div
        className={`absolute inset-y-0 left-0 w-0.5 transition-colors duration-200 ${
          hovered ? "bg-accent" : "bg-transparent"
        }`}
      />

      <motion.div
        className="relative z-0 grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-3 md:gap-5"
        animate={{ x: hovered ? 4 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
      >
        <span
          className={`text-[11px] tabular-nums transition-colors duration-200 ${
            hovered ? "text-accent" : "text-faint"
          }`}
        >
          {String(index).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <p
            className={`font-display text-[1.1rem] font-medium leading-snug tracking-[-0.03em] transition-colors duration-200 md:text-[1.25rem] ${
              hovered ? "text-accent" : "text-foreground"
            }`}
          >
            {phrases?.length ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={label}
                  className="inline-block"
                  initial={{ opacity: 0, filter: "blur(4px)", y: 4 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(4px)", y: -4 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {label}
                </motion.span>
              </AnimatePresence>
            ) : (
              item.title
            )}
            <span
              className={`ml-1.5 inline-block text-[10px] font-normal transition-all duration-200 ${
                hovered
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
              hovered ? "text-foreground" : "text-muted"
            }`}
          >
            {item.label}
            {item.detail ? (
              <>
                <span className="text-faint"> · </span>
                {item.detail}
              </>
            ) : null}
          </p>

          <AnimatePresence>
            {hovered && item.summary && !motionConfig ? (
              <motion.p
                initial={{ opacity: 0, height: 0, y: -4 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -4 }}
                transition={{
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden text-[13px] leading-relaxed text-muted"
              >
                <span className="mt-3 block max-w-2xl">{item.summary}</span>
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>

        <span
          className={`hidden shrink-0 text-[11px] tabular-nums transition-colors duration-200 sm:block ${
            hovered ? "text-foreground" : "text-muted"
          }`}
        >
          {item.period}
        </span>
      </motion.div>

      {hovered ? motionConfig?.scene?.() : null}
    </div>
  );
}
