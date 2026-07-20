"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type ResumeFrameProps = {
  children: ReactNode;
};

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

export function ResumeFrame({ children }: ResumeFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const updateScale = () => {
      const widthPx = frame.clientWidth;
      // 1mm ≈ 96/25.4 CSS pixels
      const a4WidthPx = (A4_WIDTH_MM * 96) / 25.4;
      setScale(Math.min(1, widthPx / a4WidthPx));
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const style = {
    "--cv-scale": String(scale),
    "--cv-frame-height": `calc(${A4_HEIGHT_MM}mm * ${scale})`,
  } as CSSProperties;

  return (
    <div ref={frameRef} className="resume-frame" style={style}>
      <div className="resume-sheet">{children}</div>
    </div>
  );
}
