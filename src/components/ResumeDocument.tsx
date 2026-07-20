import type { ResumeContent, SiteConfig } from "@/lib/content";

type ResumeDocumentProps = {
  site: SiteConfig;
  resume: ResumeContent;
};

export function ResumeDocument({ site, resume }: ResumeDocumentProps) {
  const phoneHref = site.phone
    ? `tel:${site.phone.replace(/\s+/g, "")}`
    : null;

  return (
    <article className="cv">
      <header className="cv-head">
        <div className="cv-identity">
          <h1 className="cv-name">{site.name}</h1>
          <p className="cv-role">Lead / Design / Build</p>
        </div>

        <ul className="cv-contact">
          {site.email ? (
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          ) : null}
          {site.phone && phoneHref ? (
            <li>
              <a href={phoneHref}>{site.phone}</a>
            </li>
          ) : null}
          {site.social.linkedin ? (
            <li>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          ) : null}
        </ul>
      </header>

      <div className="cv-body">
        <main className="cv-main">
          {resume.summary ? (
            <p className="cv-lede">{resume.summary}</p>
          ) : null}

          <section className="cv-block cv-experience">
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
                      <li
                        key={`${role.title}-${role.period ?? company.period}`}
                      >
                        <div className="cv-role-line">
                          <p className="cv-role-title">{role.title}</p>
                          {role.period ? (
                            <span className="cv-when cv-when-sub">
                              {role.period}
                            </span>
                          ) : null}
                        </div>
                        {role.highlights.length > 0 ? (
                          <ul className="cv-bullets">
                            {role.highlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <aside className="cv-side">
          {resume.skillGroups.map((group) => (
            <section key={group.label} className="cv-block">
              <h2 className="cv-kicker">{group.label}</h2>
              <ul className="cv-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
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
      </div>
    </article>
  );
}
