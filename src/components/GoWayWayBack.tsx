"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

type GoWayWayBackProps = {
  children: ReactNode;
  count: number;
};

export function GoWayWayBack({ children, count }: GoWayWayBackProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-12">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group flex w-full cursor-pointer items-baseline justify-between gap-4 border-b border-rule pb-3 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
      >
        <span className="flex items-baseline gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className={`mt-[0.15em] size-3 shrink-0 text-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-accent ${
              open ? "rotate-90" : "rotate-0"
            }`}
          >
            <path
              d="M4.2 2.1 8.4 6 4.2 9.9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-2xl font-semibold leading-none tracking-[-0.04em] text-muted transition-colors duration-200 group-hover:text-accent md:text-3xl">
            Go way way back
          </span>
        </span>
        <span className="shrink-0 text-[11px] tabular-nums text-faint transition-colors duration-200 group-hover:text-muted">
          {String(count).padStart(2, "0")}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="archive"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-10">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
