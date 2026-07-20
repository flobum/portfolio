import { reader } from "@/lib/keystatic";

export type WorkProject = {
  id: string;
  title: string;
  employer: string;
  employerHref?: string;
  role: string;
  period: string;
  description: string;
  goal?: string;
  cover?: string | null;
  tags: string[];
  href?: string;
  hasCaseStudy: boolean;
};

export type OutcomeGroup = {
  id: string;
  name: string;
  blurb?: string;
  projects: WorkProject[];
};

export type SiteConfig = {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  social: {
    linkedin: string;
  };
};

export type Strength = {
  id: string;
  title: string;
  blurb: string;
  color: string;
  ink?: "light" | "dark";
};

export type LapSummary = {
  title: string;
  subtitle: string;
};

export type PersonalHighlight = {
  id: string;
  title: string;
  label: string;
  detail: string;
  period: string;
  summary?: string;
};

export type PortfolioContent = {
  site: SiteConfig;
  strengths: Strength[];
  groups: OutcomeGroup[];
  personal: PersonalHighlight[];
  lap: LapSummary | null;
};

const GROUP_META: Record<string, { name: string; blurb?: string }> = {
  "leadership-and-org": { name: "Leadership and org" },
  "vision-and-strategy": { name: "Vision and strategy" },
  "product-design": { name: "Product design" },
  other: { name: "Other" },
};

const GROUP_ORDER = [
  "vision-and-strategy",
  "product-design",
  "leadership-and-org",
  "other",
] as const;

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const [site, capabilities, projects, personal, lap] = await Promise.all([
    reader.singletons.site.read(),
    reader.collections.capabilities.all(),
    reader.collections.projects.all(),
    reader.collections.personal.all(),
    reader.singletons.lap.read(),
  ]);

  if (!site) {
    throw new Error(
      "Missing site details. Open /keystatic and fill in Site details.",
    );
  }

  const strengths: Strength[] = capabilities
    .slice()
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map((item) => ({
      id: item.slug,
      title: item.entry.title,
      blurb: item.entry.blurb,
      color: item.entry.color,
      ink: item.entry.ink === "dark" ? "dark" : "light",
    }));

  const personalHighlights: PersonalHighlight[] = personal
    .slice()
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map((item) => ({
      id: item.slug,
      title: item.entry.title,
      label: item.entry.label || "Personal project",
      detail: item.entry.detail,
      period: item.entry.period,
      summary: item.entry.summary || undefined,
    }));

  const workProjects: (WorkProject & { group: string; order: number })[] =
    await Promise.all(
      projects.map(async (item) => {
        const content = await item.entry.content();
        const hasCaseStudy = Boolean(
          item.entry.goal?.trim() || content.node.children.length > 0,
        );

        return {
          id: item.slug,
          title: item.entry.title,
          employer: item.entry.employer,
          employerHref: item.entry.employerHref ?? undefined,
          role: item.entry.role,
          period: item.entry.period,
          description: item.entry.summary,
          goal: item.entry.goal || undefined,
          cover: item.entry.cover ?? null,
          tags: item.entry.tags.filter(Boolean),
          href: item.entry.href?.trim() || undefined,
          hasCaseStudy,
          group: item.entry.group,
          order: item.entry.order ?? 0,
        };
      }),
    );

  const groups: OutcomeGroup[] = GROUP_ORDER.map((id) => ({
    id,
    name: GROUP_META[id].name,
    blurb: GROUP_META[id].blurb,
    projects: workProjects
      .filter((p) => p.group === id)
      .sort((a, b) => a.order - b.order)
      .map(({ group: _group, order: _order, ...project }) => project),
  })).filter((group) => group.projects.length > 0);

  return {
    site: {
      name: site.name,
      title: site.title,
      tagline: site.tagline,
      email: site.email,
      phone: site.phone?.trim() || "",
      location: site.location,
      resumeUrl: site.resumeUrl,
      social: {
        linkedin: site.linkedin ?? "",
      },
    },
    strengths,
    groups,
    personal: personalHighlights,
    lap: lap
      ? { title: lap.title, subtitle: lap.subtitle }
      : null,
  };
}

export async function getProject(slug: string) {
  const project = await reader.collections.projects.read(slug);
  if (!project) return null;

  const content = await project.content();

  return {
    slug,
    title: project.title,
    goal: project.goal,
    summary: project.summary,
    cover: project.cover,
    employer: project.employer,
    employerHref: project.employerHref,
    role: project.role,
    period: project.period,
    tags: project.tags.filter(Boolean),
    href: project.href?.trim() || undefined,
    group: project.group,
    content,
  };
}

export async function getAllProjectSlugs() {
  const projects = await reader.collections.projects.all();
  return projects.map((p) => p.slug);
}

export async function getCapability(slug: string) {
  const capability = await reader.collections.capabilities.read(slug);
  if (!capability) return null;

  const content = await capability.content();

  return {
    slug,
    title: capability.title,
    blurb: capability.blurb,
    color: capability.color,
    ink: capability.ink === "dark" ? ("dark" as const) : ("light" as const),
    content,
  };
}

export async function getAllCapabilitySlugs() {
  const capabilities = await reader.collections.capabilities.all();
  return capabilities.map((c) => c.slug);
}

export async function getLap() {
  const lap = await reader.singletons.lap.read();
  if (!lap) return null;

  const content = await lap.content();

  return {
    title: lap.title,
    subtitle: lap.subtitle,
    lede: lap.lede,
    cover: lap.cover,
    content,
  };
}

export async function getPersonal(slug: string) {
  const item = await reader.collections.personal.read(slug);
  if (!item) return null;

  const content = await item.content();

  return {
    slug,
    title: item.title,
    label: item.label || "Personal project",
    detail: item.detail,
    period: item.period,
    lede: item.lede,
    summary: item.summary,
    cover: item.cover,
    content,
  };
}

export async function getAllPersonalSlugs() {
  const items = await reader.collections.personal.all();
  return items.map((item) => item.slug);
}

export type ExperienceRole = {
  employer: string;
  role: string;
  period: string;
  summary?: string;
  highlights: string[];
  href?: string;
};

export type ExperienceEducation = {
  school: string;
  credential: string;
  period: string;
};

export type ExperienceCompanySection = {
  type: "company";
  name: string;
  href?: string;
  period: string;
  roles: ExperienceRole[];
};

export type ExperienceBreakSection = {
  type: "break";
  title: string;
  label: string;
  period: string;
  summary?: string;
  href?: string;
};

export type ExperienceSection =
  | ExperienceCompanySection
  | ExperienceBreakSection;

export type ExperienceContent = {
  intro: string;
  sections: ExperienceSection[];
  education: ExperienceEducation[];
};

function companyPeriod(roles: ExperienceRole[]): string {
  if (roles.length === 0) return "";
  if (roles.length === 1) return roles[0].period;

  const first = roles[roles.length - 1].period;
  const latest = roles[0].period;
  const start = first.split(/\s*[–-]\s*/)[0]?.trim();
  const end = latest.includes("Present")
    ? "Present"
    : latest.split(/\s*[–-]\s*/)[1]?.trim();

  if (start && end) return `${start} – ${end}`;
  return latest;
}

export type ResumeRole = {
  title: string;
  period?: string;
  highlights: string[];
};

export type ResumeCompany = {
  name: string;
  href?: string;
  period: string;
  roles: ResumeRole[];
};

export type ResumeSkillGroup = {
  label: string;
  items: string[];
};

export type ResumeContent = {
  summary: string;
  skillGroups: ResumeSkillGroup[];
  companies: ResumeCompany[];
  education: ExperienceEducation[];
};

export async function getResume(): Promise<ResumeContent | null> {
  const resume = await reader.singletons.resume.read();
  if (!resume) return null;

  return {
    summary: resume.summary?.trim() || "",
    skillGroups: resume.skillGroups
      .map((group) => ({
        label: group.label.trim(),
        items: group.items.map((item) => item.trim()).filter(Boolean),
      }))
      .filter((group) => group.label && group.items.length > 0),
    companies: resume.companies.map((company) => ({
      name: company.name,
      href: company.href?.trim() || undefined,
      period: company.period,
      roles: company.roles.map((role) => ({
        title: role.title,
        period: role.period?.trim() || undefined,
        highlights: (role.highlights ?? [])
          .map((item) => item.trim())
          .filter(Boolean),
      })),
    })),
    education: resume.education.map((item) => ({
      school: item.school,
      credential: item.credential,
      period: item.period,
    })),
  };
}

export async function getExperience(): Promise<ExperienceContent | null> {
  const experience = await reader.singletons.experience.read();
  if (!experience) return null;

  const sections: ExperienceSection[] = [];
  let current: ExperienceCompanySection | null = null;

  const flush = () => {
    if (current) {
      current.period = companyPeriod(current.roles);
      sections.push(current);
      current = null;
    }
  };

  for (const entry of experience.roles) {
    const kind = entry.kind === "break" ? "break" : "role";
    const summary = entry.summary?.trim() || undefined;
    const href = entry.href?.trim() || undefined;

    if (kind === "break") {
      flush();
      sections.push({
        type: "break",
        title: entry.role || "Career break",
        label: entry.employer || "Career break",
        period: entry.period,
        summary,
        href,
      });
      continue;
    }

    if (!current || current.name !== entry.employer) {
      flush();
      current = {
        type: "company",
        name: entry.employer,
        href,
        period: entry.period,
        roles: [],
      };
    } else if (!current.href && href) {
      current.href = href;
    }

    current.roles.push({
      employer: entry.employer,
      role: entry.role,
      period: entry.period,
      summary,
      highlights: (entry.highlights ?? [])
        .map((item) => item.trim())
        .filter(Boolean),
      href,
    });
  }

  flush();

  return {
    intro: experience.intro?.trim() || "",
    sections,
    education: experience.education.map((item) => ({
      school: item.school,
      credential: item.credential,
      period: item.period,
    })),
  };
}

export type DetailNavItem = {
  href: string;
  title: string;
  kind: "strength" | "personal" | "lap" | "project";
};

/** Homepage order: strengths → personal → lap → projects. */
export async function getDetailNavSequence(): Promise<DetailNavItem[]> {
  const [capabilities, personal, projects, lap] = await Promise.all([
    reader.collections.capabilities.all(),
    reader.collections.personal.all(),
    reader.collections.projects.all(),
    reader.singletons.lap.read(),
  ]);

  const strengths = capabilities
    .slice()
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map((item) => ({
      href: `/strengths/${item.slug}`,
      title: item.entry.title,
      kind: "strength" as const,
    }));

  const personalItems = personal
    .slice()
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map((item) => ({
      href: `/personal/${item.slug}`,
      title: item.entry.title,
      kind: "personal" as const,
    }));

  const lapItem = lap
    ? [
        {
          href: "/lap",
          title: lap.title,
          kind: "lap" as const,
        },
      ]
    : [];

  const groupRank = Object.fromEntries(
    GROUP_ORDER.map((id, index) => [id, index]),
  ) as Record<string, number>;

  const workItems = projects
    .slice()
    .sort((a, b) => {
      const groupDiff =
        (groupRank[a.entry.group] ?? 99) - (groupRank[b.entry.group] ?? 99);
      if (groupDiff !== 0) return groupDiff;
      return (a.entry.order ?? 0) - (b.entry.order ?? 0);
    })
    .map((item) => ({
      href: `/work/${item.slug}`,
      title: item.entry.title,
      kind: "project" as const,
    }));

  return [...strengths, ...personalItems, ...lapItem, ...workItems];
}

export async function getAdjacentDetailNav(currentHref: string) {
  const sequence = await getDetailNavSequence();
  const index = sequence.findIndex((item) => item.href === currentHref);

  if (index === -1) {
    return { prev: null, next: null, index: -1, total: sequence.length };
  }

  return {
    prev: index > 0 ? sequence[index - 1] : null,
    next: index < sequence.length - 1 ? sequence[index + 1] : null,
    index,
    total: sequence.length,
  };
}

export type SequenceEntry = {
  href: string;
  title: string;
  kind: string;
};

/** Homepage order: capabilities → personal → lap → projects. */
export async function getPortfolioSequence(): Promise<SequenceEntry[]> {
  const [capabilities, personal, lap, projects] = await Promise.all([
    reader.collections.capabilities.all(),
    reader.collections.personal.all(),
    reader.singletons.lap.read(),
    reader.collections.projects.all(),
  ]);

  const strengths = capabilities
    .slice()
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map((item) => ({
      href: `/strengths/${item.slug}`,
      title: item.entry.title,
      kind: "Strength",
    }));

  const personalItems = personal
    .slice()
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map((item) => ({
      href: `/personal/${item.slug}`,
      title: item.entry.title,
      kind: item.entry.label || "Personal",
    }));

  const lapEntry: SequenceEntry[] = lap
    ? [
        {
          href: "/lap",
          title: lap.title,
          kind: lap.subtitle || "Career break",
        },
      ]
    : [];

  const groupRank = Object.fromEntries(
    GROUP_ORDER.map((id, index) => [id, index]),
  ) as Record<string, number>;

  const work = projects
    .slice()
    .sort((a, b) => {
      const groupDiff =
        (groupRank[a.entry.group] ?? 99) - (groupRank[b.entry.group] ?? 99);
      if (groupDiff !== 0) return groupDiff;
      return (a.entry.order ?? 0) - (b.entry.order ?? 0);
    })
    .map((item) => ({
      href: `/work/${item.slug}`,
      title: item.entry.title,
      kind: GROUP_META[item.entry.group]?.name ?? "Project",
    }));

  return [...strengths, ...personalItems, ...lapEntry, ...work];
}

export async function getSequenceNeighbors(href: string) {
  const sequence = await getPortfolioSequence();
  const index = sequence.findIndex((entry) => entry.href === href);

  if (index === -1) {
    return {
      prev: null,
      next: null,
      position: { index: 0, total: sequence.length },
    };
  }

  return {
    prev: index > 0 ? sequence[index - 1] : null,
    next: index < sequence.length - 1 ? sequence[index + 1] : null,
    position: { index: index + 1, total: sequence.length },
  };
}
