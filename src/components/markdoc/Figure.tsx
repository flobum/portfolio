type Size = "full" | "medium" | "small";
type Fit = "natural" | "cover";
type Frame = "subtle" | "none";

type FigureProps = {
  image?: string | null;
  caption?: string;
  size?: Size | string;
  fit?: Fit | string;
  frame?: Frame | string;
};

const SIZE_CLASS: Record<Size, string> = {
  full: "w-full",
  medium: "mx-auto w-full max-w-xl",
  small: "mx-auto w-full max-w-sm",
};

function asSize(value?: string): Size {
  if (value === "medium" || value === "small") return value;
  return "full";
}

function asFit(value?: string): Fit {
  return value === "cover" ? "cover" : "natural";
}

function asFrame(value?: string): Frame {
  return value === "none" ? "none" : "subtle";
}

export function Figure({
  image,
  caption,
  size = "full",
  fit = "natural",
  frame = "subtle",
}: FigureProps) {
  if (!image) return null;

  const resolvedSize = asSize(size);
  const resolvedFit = asFit(fit);
  const framed = asFrame(frame) === "subtle";

  return (
    <figure className={`case-figure my-10 ${SIZE_CLASS[resolvedSize]}`}>
      <div
        className={[
          framed ? "bg-foreground/[0.04] p-3 md:p-5" : "",
          resolvedFit === "cover" ? "relative aspect-[16/10] overflow-hidden" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={caption || ""}
          className={
            resolvedFit === "cover"
              ? "absolute inset-0 h-full w-full object-cover"
              : "relative h-auto w-full"
          }
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm leading-snug text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

type ImagePairProps = {
  children: React.ReactNode;
};

export function ImagePair({ children }: ImagePairProps) {
  return (
    <div className="case-image-pair my-10 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-5 [&_.case-figure]:my-0">
      {children}
    </div>
  );
}
