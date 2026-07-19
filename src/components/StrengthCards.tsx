"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import type { Strength } from "@/lib/content";

type StrengthCardsProps = {
  strengths: Strength[];
};

export function StrengthCards({ strengths }: StrengthCardsProps) {
  const router = useRouter();

  if (strengths.length === 0) return null;

  return (
    <section className="mb-14 w-full px-6 md:px-12" aria-label="Strengths">
      <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {strengths.map((item, index) => {
          const isDark = (item.ink ?? "light") === "dark";
          const fg = isDark ? "#2C241C" : "#F1EFE2";
          const muted = isDark ? "rgba(44,36,28,0.62)" : "rgba(241,239,226,0.72)";

          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.04 + index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                role="link"
                tabIndex={0}
                onClick={() => router.push(`/strengths/${item.id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(`/strengths/${item.id}`);
                  }
                }}
                className="group relative flex h-full min-h-[11.5rem] w-full cursor-pointer flex-col justify-between overflow-hidden p-5 focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 md:min-h-[13rem] md:p-6"
                style={{ backgroundColor: item.color, color: fg }}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
              >
                <span
                  className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full opacity-25 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125"
                  style={{
                    background: isDark
                      ? "radial-gradient(circle, rgba(44,36,28,0.14), transparent 70%)"
                      : "radial-gradient(circle, rgba(241,239,226,0.28), transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-3">
                  <p
                    className="text-[11px] font-medium tracking-[-0.01em] uppercase"
                    style={{ color: muted }}
                  >
                    Capability
                  </p>
                  <span
                    className="text-[11px] tabular-nums opacity-50 transition-opacity duration-200 group-hover:opacity-100"
                    style={{ color: muted }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative mt-8">
                  <p className="font-display text-[1.2rem] font-semibold leading-[1.12] tracking-[-0.035em] md:text-[1.35rem]">
                    {item.title}
                    <span
                      className="ml-1.5 inline-block text-[10px] font-normal opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </p>
                  <p
                    className="mt-2.5 text-[13px] leading-snug tracking-[-0.01em]"
                    style={{ color: muted }}
                  >
                    {item.blurb}
                  </p>
                </div>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
