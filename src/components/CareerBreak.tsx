"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

const ROAD_PHRASES = [
  "Feeling the red dirt",
  "Driving the Nullarbor",
  "Driving really, really far",
  "Being a Youtube star",
  "Enjoying the sweetness of life",
] as const;

type CareerBreakProps = {
  title?: string;
  subtitle?: string;
  index?: number;
};

function CamperVan({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 34V20c0-3.3 2.7-6 6-6h52c2.2 0 4.2 1.2 5.2 3.1L82 34H8Z"
        fill="var(--cream)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M82 34h22c3.3 0 6 2.7 6 6v0H82v-6Z"
        fill="var(--accent)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M86 20h12l10 14H86V20Z"
        fill="var(--cream)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="18"
        y="18"
        width="22"
        height="10"
        rx="1.5"
        fill="rgba(166,62,32,0.18)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="46"
        y="18"
        width="16"
        height="10"
        rx="1.5"
        fill="rgba(166,62,32,0.18)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M16 14h48"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M22 10v4M54 10v4" stroke="currentColor" strokeWidth="2" />
      <circle cx="28" cy="40" r="7" fill="var(--foreground)" />
      <circle cx="28" cy="40" r="3" fill="var(--cream)" />
      <circle cx="96" cy="40" r="7" fill="var(--foreground)" />
      <circle cx="96" cy="40" r="3" fill="var(--cream)" />
      <path
        d="M4 42c2-1 4 0 5 1M0 46c3-1 5 1 6 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

export function CareerBreak({
  title = "14 months travelling and consulting",
  subtitle = "2024 - 2025",
  index = 1,
}: CareerBreakProps) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (!hovered) return;

    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROAD_PHRASES.length);
    }, 1800);

    return () => window.clearInterval(id);
  }, [hovered]);

  const label = hovered ? ROAD_PHRASES[phraseIndex] : title;

  const openLap = () => router.push("/lap");

  return (
    <div
      role="link"
      tabIndex={0}
      className="group relative w-full cursor-pointer overflow-hidden border-b border-rule py-5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
      onMouseEnter={() => {
        setHovered(true);
        setPhraseIndex(Math.floor(Math.random() * ROAD_PHRASES.length));
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={openLap}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLap();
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
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={label}
                className="inline-block"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {label}
              </motion.span>
            </AnimatePresence>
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
            Career break
            <span className="text-faint"> · </span>
            Travelling Australia
          </p>
        </div>

        <span
          className={`hidden shrink-0 text-[11px] tabular-nums transition-colors duration-200 sm:block ${
            hovered ? "text-foreground" : "text-muted"
          }`}
        >
          {subtitle}
        </span>
      </motion.div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="van"
            className="pointer-events-none absolute bottom-0 z-10 text-foreground"
            initial={{ left: "-20%", opacity: 0 }}
            animate={{ left: "110%", opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              left: { duration: 6.6, ease: "linear", repeat: Infinity },
              opacity: { duration: 0.2 },
            }}
          >
            <CamperVan className="h-8 w-auto md:h-10" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
