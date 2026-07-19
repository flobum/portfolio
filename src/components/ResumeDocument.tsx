import type { ResumeContent, SiteConfig } from "@/lib/content";

type ResumeDocumentProps = {
  site: SiteConfig;
  resume: ResumeContent;
};

export function ResumeDocument({ site, resume }: ResumeDocumentProps) {
  const linkedinLabel = site.social.linkedin
    ? site.social.linkedin
        .replace(/^https?:\/\/(www\.)?/, "")
        .replace(/\/$/, "")
    : null;

  return (
    <article className="cv">
      <header className="cv-head">
        <div className="cv-identity">
          <h1 className="cv-name">{site.name}</h1>
          <p className="cv-role">{site.title}</p>
        </div>

        <ul className="cv-contact">
          {site.location ? <li>{site.location}</li> : null}
          {site.email ? (
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          ) : null}
          {linkedinLabel && site.social.linkedin ? (
            <li>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {linkedinLabel}
              </a>
            </li>
          ) : null}
        </ul>

        {resume.summary ? <p className="cv-lede">{resume.summary}</p> : null}
      </header>

      <div className="cv-grid">
        <aside className="cv-side">
          {resume.skillGroups.map((group) => (
            <section key={group.label} className="cv-block">
              <h2 className="cv-kicker">{group.label}</h2>
              {group.label.toLowerCase() === "tooling" ? (
                <ul className="cv-tools">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <ul className="cv-tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {resume.education.length > 0 ? (
            <section className="cv-block">
              <h2 className="cv-kicker">Education</h2>
              <ul className="cv-edu">
                {resume.education.map((item) => (
                  <li key={`${item.school}-${item.credential}`}>
                    <p className="cv-edu-degree">{item.credential}</p>
                    <p className="cv-edu-school">{item.school}</p>
                    <p className="cv-edu-when">{item.period}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>

        <main className="cv-main">
          <h2 className="cv-kicker">Experience</h2>
          <ul className="cv-jobs">
            {resume.companies.map((company) => (
              <li
                key={`${company.name}-${company.period}`}
                className="cv-job"
              >
                <div className="cv-job-top">
                  <h3 className="cv-job-co">
                    {company.href ? (
                      <a
                        href={company.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {company.name}
                      </a>
                    ) : (
                      company.name
                    )}
                  </h3>
                  <span className="cv-when">{company.period}</span>
                </div>

                <ul className="cv-roles">
                  {company.roles.map((role) => (
                    <li key={`${role.title}-${role.period ?? company.period}`}>
                      <div className="cv-role-line">
                        <p className="cv-role-title">{role.title}</p>
                        {role.period ? (
                          <span className="cv-when cv-when-sub">
                            {role.period}
                          </span>
                        ) : null}
                      </div>
                      {role.detail ? (
                        <p className="cv-role-note">{role.detail}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </article>
  );
}
