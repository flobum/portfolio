"use client";

import Link from "next/link";

type ResumeToolbarProps = {
  name: string;
};

export function ResumeToolbar({ name }: ResumeToolbarProps) {
  return (
    <header className="resume-toolbar border-b border-rule px-6 py-5 md:px-12 print:hidden">
      <div className="mx-auto flex max-w-[210mm] items-center justify-between gap-6">
        <Link
          href="/"
          className="style-link text-xs tracking-[-0.01em] text-muted"
        >
          ← {name}
        </Link>
        <div className="flex items-center gap-x-5 text-xs tracking-[-0.01em] text-muted">
          <Link href="/experience" className="style-link">
            Full experience
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="resume-download-btn"
          >
            Download PDF
          </button>
        </div>
      </div>
    </header>
  );
}
