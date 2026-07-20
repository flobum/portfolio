import { notFound } from "next/navigation";
import { ResumeDocument } from "@/components/ResumeDocument";
import { ResumeFrame } from "@/components/ResumeFrame";
import { ResumeToolbar } from "@/components/ResumeToolbar";
import { getPortfolioContent, getResume } from "@/lib/content";
import "./resume.css";

export async function generateMetadata() {
  const { site } = await getPortfolioContent();
  return {
    title: `${site.name} — Resume`,
    description: site.tagline,
  };
}

export default async function ResumePage() {
  const [resume, portfolio] = await Promise.all([
    getResume(),
    getPortfolioContent(),
  ]);

  if (!resume) notFound();

  const { site } = portfolio;

  return (
    <div className="resume-page relative z-10 min-h-dvh">
      <ResumeToolbar name={site.name} />

      <div className="resume-stage px-4 py-8 md:px-8 md:py-12 print:p-0">
        <ResumeFrame>
          <ResumeDocument site={site} resume={resume} />
        </ResumeFrame>
      </div>
    </div>
  );
}
