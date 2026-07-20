import { config, fields, collection, singleton } from "@keystatic/core";
import { block, repeating } from "@keystatic/core/content-components";

function figureFields(directory: string, publicPath: string) {
  return {
    image: fields.image({
      label: "Image",
      directory,
      publicPath,
    }),
    caption: fields.text({ label: "Caption" }),
    size: fields.select({
      label: "Size",
      options: [
        { label: "Full width", value: "full" },
        { label: "Medium", value: "medium" },
        { label: "Small", value: "small" },
      ],
      defaultValue: "full",
    }),
    fit: fields.select({
      label: "Fit",
      description:
        "Natural keeps the original aspect ratio. Cover crops to 16:10.",
      options: [
        { label: "Natural", value: "natural" },
        { label: "Cover crop", value: "cover" },
      ],
      defaultValue: "natural",
    }),
    frame: fields.select({
      label: "Frame",
      description: "Subtle padded mat behind UI screenshots and docs.",
      options: [
        { label: "Subtle mat", value: "subtle" },
        { label: "None", value: "none" },
      ],
      defaultValue: "subtle",
    }),
  };
}

function markdocImageComponents(directory: string, publicPath: string) {
  return {
    ImagePair: repeating({
      label: "Image pair",
      description: "Two or three images side by side — great for UI frames.",
      children: ["Figure"],
      validation: { children: { min: 1, max: 3 } },
      schema: {},
    }),
    Figure: block({
      label: "Figure",
      description:
        "Image with caption, size, and fit controls — preferred over plain markdown images.",
      schema: figureFields(directory, publicPath),
    }),
  };
}

export default config({
  storage: {
    kind: "local",
  },
  singletons: {
    site: singleton({
      label: "Site details",
      path: "content/site",
      format: { data: "json" },
      schema: {
        name: fields.text({ label: "Name" }),
        title: fields.text({ label: "Title / role" }),
        tagline: fields.text({ label: "Tagline", multiline: true }),
        email: fields.text({ label: "Email" }),
        phone: fields.text({
          label: "Phone",
          description: "Shown on the resume header.",
        }),
        location: fields.text({ label: "Location" }),
        resumeUrl: fields.text({
          label: "Resume URL",
          description: "Usually /resume for the printable page, or a static PDF path.",
          defaultValue: "/resume",
        }),
        linkedin: fields.url({ label: "LinkedIn URL" }),
      },
    }),
    resume: singleton({
      label: "Resume (1-page PDF)",
      path: "content/resume",
      format: { data: "yaml" },
      previewUrl: "/resume",
      schema: {
        summary: fields.text({
          label: "Summary",
          description: "Two lines max — the pitch under your name.",
          multiline: true,
        }),
        skillGroups: fields.array(
          fields.object({
            label: fields.text({
              label: "Group label",
              description: 'e.g. "Skills" or "Tooling".',
            }),
            items: fields.array(fields.text({ label: "Item" }), {
              label: "Items",
              itemLabel: (props) => props.value || "Item",
            }),
          }),
          {
            label: "Skills & tooling",
            description:
              "Labeled rows under the summary — typically Skills then Tooling.",
            itemLabel: (props) => props.fields.label.value || "Group",
          },
        ),
        companies: fields.array(
          fields.object({
            name: fields.text({ label: "Company" }),
            href: fields.text({
              label: "Link",
              description: "Optional company URL.",
            }),
            period: fields.text({
              label: "Company period",
              description: 'Overall span, e.g. "Jul 2021 – Oct 2025".',
            }),
            roles: fields.array(
              fields.object({
                title: fields.text({
                  label: "Title",
                  description:
                    "One role per entry — do not combine titles.",
                }),
                period: fields.text({
                  label: "Role period",
                  description: "Optional if it matches the company period.",
                }),
                highlights: fields.array(fields.text({ label: "Highlight" }), {
                  label: "Highlights",
                  description: "Bullet points under this role.",
                  itemLabel: (props) => props.value || "Highlight",
                }),
              }),
              {
                label: "Roles",
                itemLabel: (props) => props.fields.title.value || "Role",
              },
            ),
          }),
          {
            label: "Companies",
            description:
              "Curated for one page — omit early roles, breaks, and internships.",
            itemLabel: (props) => props.fields.name.value || "Company",
          },
        ),
        education: fields.array(
          fields.object({
            school: fields.text({ label: "School" }),
            credential: fields.text({ label: "Credential" }),
            period: fields.text({ label: "Period" }),
          }),
          {
            label: "Education",
            description: "Degrees only — skip secondary school on the PDF.",
            itemLabel: (props) =>
              props.fields.credential.value ||
              props.fields.school.value ||
              "Education",
          },
        ),
      },
    }),
    lap: singleton({
      label: "Career break (2024 - 2025)",
      path: "content/lap",
      format: { contentField: "content" },
      previewUrl: "/lap",
      schema: {
        title: fields.text({
          label: "Title",
          description:
            "Shown as the big heading on the homepage (e.g. 14 months travelling and consulting).",
          defaultValue: "14 months travelling and consulting",
        }),
        subtitle: fields.text({
          label: "Subtitle",
          description: "Smaller line under the title (e.g. 2024 - 2025).",
          defaultValue: "2024 - 2025",
        }),
        lede: fields.text({
          label: "Lede",
          description: "One or two sentences at the top of the detail page.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          directory: "public/images/lap",
          publicPath: "/images/lap/",
        }),
        content: fields.markdoc({
          label: "Story",
          description: "Full story of the lap — photos, places, what you learned.",
          options: {
            heading: [2, 3],
            image: {
              directory: "public/images/lap",
              publicPath: "/images/lap/",
            },
            divider: true,
          },
          components: markdocImageComponents(
            "public/images/lap",
            "/images/lap/",
          ),
        }),
      },
    }),
    experience: singleton({
      label: "Experience",
      path: "content/experience",
      format: { data: "yaml" },
      previewUrl: "/experience",
      schema: {
        intro: fields.text({
          label: "Intro",
          description: "Optional one-liner under the Experience heading.",
          multiline: true,
        }),
        roles: fields.array(
          fields.object({
            kind: fields.select({
              label: "Type",
              options: [
                { label: "Role", value: "role" },
                { label: "Career break", value: "break" },
              ],
              defaultValue: "role",
            }),
            employer: fields.text({
              label: "Company / label",
              description:
                "Company name for roles. For a career break, e.g. Career break.",
            }),
            role: fields.text({
              label: "Role / title",
              description:
                "Job title, or the break headline (e.g. Travelling and consulting).",
            }),
            period: fields.text({
              label: "Period",
              description: 'e.g. "Jun 2026 – Present"',
            }),
            summary: fields.text({
              label: "Summary",
              description:
                "Optional — one or two sentences. Prefer Highlights for roles; use Summary for career breaks.",
              multiline: true,
            }),
            highlights: fields.array(fields.text({ label: "Highlight" }), {
              label: "Highlights",
              description: "Bullet points under this role (same format as Resume).",
              itemLabel: (props) => props.value || "Highlight",
            }),
            href: fields.text({
              label: "Link",
              description:
                "Optional — employer URL or internal path like /lap.",
            }),
          }),
          {
            label: "Timeline",
            description:
              "Most recent first. Consecutive roles at the same company are grouped. Insert a Career break entry where it belongs chronologically.",
            itemLabel: (props) => {
              const kind = props.fields.kind.value;
              const role = props.fields.role.value;
              const employer = props.fields.employer.value;
              if (kind === "break") {
                return role || employer || "Career break";
              }
              return role && employer
                ? `${role} · ${employer}`
                : role || employer || "Role";
            },
          },
        ),
        education: fields.array(
          fields.object({
            school: fields.text({ label: "School" }),
            credential: fields.text({ label: "Credential" }),
            period: fields.text({ label: "Period" }),
          }),
          {
            label: "Education",
            itemLabel: (props) =>
              props.fields.credential.value ||
              props.fields.school.value ||
              "Education",
          },
        ),
      },
    }),
  },
  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      entryLayout: "content",
      format: { contentField: "content" },
      previewUrl: "/work/{slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "Headline shown on the timeline — framed by Leadership / Vision / Product design / Other.",
          },
        }),
        group: fields.select({
          label: "Group",
          options: [
            { label: "Leadership and org", value: "leadership-and-org" },
            { label: "Vision and strategy", value: "vision-and-strategy" },
            { label: "Product design", value: "product-design" },
            { label: "Other", value: "other" },
          ],
          defaultValue: "other",
        }),
        order: fields.integer({
          label: "Order",
          description: "Lower numbers appear first within a group.",
          defaultValue: 0,
        }),
        goal: fields.text({
          label: "Project goal",
          description: "One or two sentences at the top of the case study.",
          multiline: true,
        }),
        summary: fields.text({
          label: "Short summary",
          description: "Used on the timeline hover preview.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          directory: "public/images/projects",
          publicPath: "/images/projects/",
        }),
        employer: fields.text({ label: "Employer" }),
        employerHref: fields.url({ label: "Employer URL" }),
        role: fields.text({ label: "Your role" }),
        period: fields.text({ label: "Period" }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value || "Tag",
        }),
        href: fields.text({
          label: "External project link",
          description: "Optional — e.g. live product URL. Leave blank if none.",
        }),
        content: fields.markdoc({
          label: "Case study",
          description:
            "Full story. Prefer Figure / Image pair from the insert menu for layout control.",
          options: {
            heading: [2, 3],
            image: {
              directory: "public/images/projects",
              publicPath: "/images/projects/",
            },
            divider: true,
          },
          components: markdocImageComponents(
            "public/images/projects",
            "/images/projects/",
          ),
        }),
      },
    }),
    capabilities: collection({
      label: "Capabilities",
      slugField: "title",
      path: "content/capabilities/*",
      entryLayout: "content",
      format: { contentField: "content" },
      previewUrl: "/strengths/{slug}",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        order: fields.integer({
          label: "Order",
          defaultValue: 0,
        }),
        blurb: fields.text({
          label: "Blurb",
          description: "Short line under the title on the homepage card.",
          multiline: true,
        }),
        color: fields.text({
          label: "Card colour",
          description: 'Hex colour, e.g. "#A63E20"',
          defaultValue: "#A63E20",
        }),
        ink: fields.select({
          label: "Text colour on card",
          options: [
            { label: "Light (cream)", value: "light" },
            { label: "Dark", value: "dark" },
          ],
          defaultValue: "light",
        }),
        content: fields.markdoc({
          label: "Story",
          description:
            "Longer capability writing shown on /strengths/your-slug.",
          options: {
            heading: [2, 3],
            image: {
              directory: "public/images/capabilities",
              publicPath: "/images/capabilities/",
            },
            divider: true,
          },
          components: markdocImageComponents(
            "public/images/capabilities",
            "/images/capabilities/",
          ),
        }),
      },
    }),
    personal: collection({
      label: "Personal highlights",
      slugField: "title",
      path: "content/personal/*",
      entryLayout: "content",
      format: { contentField: "content" },
      previewUrl: "/personal/{slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Headline shown in Personal highlights on the homepage.",
          },
        }),
        order: fields.integer({
          label: "Order",
          description: "Lower numbers appear first. Career break always sits after these.",
          defaultValue: 0,
        }),
        label: fields.text({
          label: "Label",
          description: 'e.g. "Personal project"',
          defaultValue: "Personal project",
        }),
        detail: fields.text({
          label: "Detail line",
          description: "Shown after the label on the homepage (e.g. Listening & talking).",
        }),
        period: fields.text({
          label: "Period",
          description: 'e.g. "2025 – Present"',
        }),
        lede: fields.text({
          label: "Lede",
          description: "One or two sentences at the top of the detail page.",
          multiline: true,
        }),
        summary: fields.text({
          label: "Short summary",
          description: "Optional hover preview on the homepage.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          directory: "public/images/personal",
          publicPath: "/images/personal/",
        }),
        content: fields.markdoc({
          label: "Story",
          description: "Full personal project write-up.",
          options: {
            heading: [2, 3],
            image: {
              directory: "public/images/personal",
              publicPath: "/images/personal/",
            },
            divider: true,
          },
          components: markdocImageComponents(
            "public/images/personal",
            "/images/personal/",
          ),
        }),
      },
    }),
  },
});
