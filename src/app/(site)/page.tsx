import { WorkTimeline } from "@/components/WorkTimeline";
import { getPortfolioContent } from "@/lib/content";

export default async function Home() {
  const { site, groups, personal, lap } = await getPortfolioContent();

  return (
    <WorkTimeline
      siteConfig={site}
      groups={groups}
      personal={personal}
      lap={lap}
    />
  );
}
