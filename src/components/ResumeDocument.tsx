import type { ResumeContent, SiteConfig } from "@/lib/content";

type ResumeDocumentProps = {
  site: SiteConfig;
  resume: ResumeContent;
};

export function ResumeDocument({ site, resume }: ResumeDocumentProps) {
  const linkedinLabel = site.social.linkedin
    ? site.social.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : null;

  return (
    <article className="resume-sheet">
      <header className="resume-header">
        <div>
          <h1 className="resume-name">{site.name}</h1>
          <p className="resume-title">{site.title}</p>
        </div>
        <ul className="resume-contact">
          {site.location ? <li>{site.location}</li> : null}
          {site.email ? (
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          ) : null}
          {linkedinLabel && site.social.linkedin ? (
            <li>
              <a href={site.social.linkedin}>{linkedinLabel}</a>
            </li>
          ) : null}
        </ul>
      </header>

      {resume.summary ? <p className="resume-summary">{resume.summary}</p> : null}

      {resume.skills.length > 0 ? (
        <ul className="resume-skills" aria-label="Skills">
          {resume.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      ) : null}

      <section className="resume-section">
        <h2 className="resume-section-label">Experience</h2>
        <div className="resume-companies">
          {resume.companies.map((company) => (
            <div key={`${company.name}-${company.period}`} className="resume-company">
              <div className="resume-company-head">
                <h3 className="resume-company-name">
                  {company.href ? (
                    <a href={company.href} target="_blank" rel="noopener noreferrer">
                      {company.name}
                    </a>
                  ) : (
                    company.name
                  )}
                </h3>
                <span className="resume-period">{company.period}</span>
              </div>
              <ul className="resume-roles">
                {company.roles.map((role) => (
                  <li key={`${role.title}-${role.period ?? company.period}`}>
                    <div className="resume-role-head">
                      <p className="resume-role-title">{role.title}</p>
                      {role.period ? (
                        <span className="resume-period resume-period-role">
                          {role.period}
                        </span>
                      ) : null}
                    </div>
                    {role.detail ? (
                      <p className="resume-role-detail">{role.detail}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {resume.education.length > 0 ? (
        <section className="resume-section">
          <h2 className="resume-section-label">Education</h2>
          <ul className="resume-education">
            {resume.education.map((item) => (
              <li key={`${item.school}-${item.credential}`}>
                <div className="resume-edu-head">
                  <p className="resume-edu-credential">{item.credential}</p>
                  <span className="resume-period">{item.period}</span>
                </div>
                <p className="resume-edu-school">{item.school}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
