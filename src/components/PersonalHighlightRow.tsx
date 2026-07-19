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
  scene: () => ReactNode;
};

function Flower({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 22v22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M20 34c-4 2-7 1-9-1M20 30c4 2 7 1 9-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="20"
          cy="12"
          rx="5.5"
          ry="9"
          fill="var(--cream)"
          stroke="currentColor"
          strokeWidth="1.5"
          transform={`rotate(${deg} 20 14)`}
        />
      ))}
      <circle cx="20" cy="14" r="4" fill="var(--accent)" />
      <circle cx="20" cy="14" r="1.6" fill="var(--cream)" />
    </svg>
  );
}

function ChatBubble({
  className,
  accent = false,
  flip = false,
}: {
  className?: string;
  accent?: boolean;
  flip?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M6 8c0-3.3 2.7-6 6-6h24c3.3 0 6 2.7 6 6v14c0 3.3-2.7 6-6 6H20l-10 10V8Z"
        fill={accent ? "var(--accent)" : "var(--cream)"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx="18"
        cy="15"
        r="2"
        fill={accent ? "var(--cream)" : "currentColor"}
        opacity={accent ? 1 : 0.4}
      />
      <circle
        cx="26"
        cy="15"
        r="2"
        fill={accent ? "var(--cream)" : "currentColor"}
        opacity={accent ? 1 : 0.4}
      />
      <circle
        cx="34"
        cy="15"
        r="2"
        fill={accent ? "var(--cream)" : "currentColor"}
        opacity={accent ? 1 : 0.4}
      />
    </svg>
  );
}

type FlowerBloom = {
  left: string;
  delay: number;
  size: string;
  rotate: number;
  bob: number;
  sway: number;
  duration: number;
};

type BubbleBloom = {
  left: string;
  delay: number;
  size: string;
  duration: number;
  drift: number;
  accent?: boolean;
  flip?: boolean;
};

const FLOWERS: FlowerBloom[] = [
  {
    left: "54%",
    delay: 0,
    size: "h-8 md:h-10",
    rotate: -10,
    bob: 4,
    sway: 7,
    duration: 5.4,
  },
  {
    left: "62%",
    delay: 0.35,
    size: "h-10 md:h-12",
    rotate: 6,
    bob: 6,
    sway: 9,
    duration: 5.8,
  },
  {
    left: "71%",
    delay: 0.15,
    size: "h-7 md:h-9",
    rotate: -4,
    bob: 5,
    sway: 6,
    duration: 5.1,
  },
  {
    left: "79%",
    delay: 0.5,
    size: "h-11 md:h-12",
    rotate: 8,
    bob: 5,
    sway: 8,
    duration: 6.2,
  },
  {
    left: "87%",
    delay: 0.25,
    size: "h-8 md:h-10",
    rotate: -6,
    bob: 4,
    sway: 7,
    duration: 5.5,
  },
  {
    left: "94%",
    delay: 0.65,
    size: "h-7 md:h-8",
    rotate: 5,
    bob: 5,
    sway: 6,
    duration: 5.0,
  },
];

const BUBBLES: BubbleBloom[] = [
  {
    left: "58%",
    delay: 0,
    size: "h-6 md:h-7",
    duration: 4.8,
    drift: -10,
  },
  {
    left: "68%",
    delay: 1.4,
    size: "h-7 md:h-8",
    duration: 5.4,
    drift: 8,
    accent: true,
    flip: true,
  },
  {
    left: "78%",
    delay: 0.7,
    size: "h-5 md:h-6",
    duration: 4.2,
    drift: -6,
  },
  {
    left: "90%",
    delay: 2.1,
    size: "h-6 md:h-7",
    duration: 5.0,
    drift: 12,
    accent: true,
  },
];

function HearEachOtherOutScene() {
  return (
    <>
      {FLOWERS.map((flower, i) => (
        <motion.div
          key={`flower-${i}`}
          className="pointer-events-none absolute bottom-0 z-10 origin-bottom text-foreground"
          style={{ left: flower.left }}
          initial={{ y: 30, opacity: 0, rotate: flower.rotate - 12 }}
          animate={{
            y: [0, -flower.bob, flower.bob * 0.25, -flower.bob * 0.7, 0],
            opacity: 1,
            rotate: [
              flower.rotate,
              flower.rotate + flower.sway,
              flower.rotate - flower.sway * 0.7,
              flower.rotate + flower.sway * 0.4,
              flower.rotate,
            ],
          }}
          transition={{
            y: {
              duration: flower.duration,
              delay: flower.delay + 0.65,
              repeat: Infinity,
              ease: "easeInOut",
            },
            opacity: { duration: 0.45, delay: flower.delay },
            rotate: {
              duration: flower.duration + 0.6,
              delay: flower.delay + 0.65,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <motion.div
            initial={{ scale: 0.15 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 160,
              damping: 13,
              delay: flower.delay,
            }}
          >
            <Flower className={`${flower.size} w-auto`} />
          </motion.div>
        </motion.div>
      ))}

      {BUBBLES.map((bubble, i) => (
        <motion.div
          key={`bubble-${i}`}
          className="pointer-events-none absolute bottom-1 z-10 text-foreground"
          style={{ left: bubble.left }}
          initial={{ y: 12, x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: [12, -72],
            x: [0, bubble.drift, bubble.drift * 0.4],
            opacity: [0, 1, 1, 0],
            scale: [0.7, 1, 1, 0.9],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: "easeOut",
            times: [0, 0.15, 0.7, 1],
          }}
        >
          <ChatBubble
            className={`${bubble.size} w-auto`}
            accent={bubble.accent}
            flip={bubble.flip}
          />
        </motion.div>
      ))}
    </>
  );
}

const ROW_MOTIONS: Record<string, RowMotion> = {
  "hear-each-other-out": {
    phrases: [
      "Building Flower Mouth end-to-end",
      "Designing slower conversations",
      "Helping people open up",
      "One useful next step",
      "Understanding that compounds",
    ],
    scene: () => <HearEachOtherOutScene />,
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

      {hovered ? motionConfig?.scene() : null}
    </div>
  );
}
