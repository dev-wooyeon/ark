import ResumeFocus from './ResumeFocus';
import { Metadata } from 'next';
import {
  personalInfo,
  resumeCapabilities,
  resumeAdditionalSections,
  resumeSummaryExperiences,
} from '@/resume/model/resume-data';
import { createSiteUrl } from '@/site/config/site';

const resumeUrl = createSiteUrl('/resume');
const description = `${personalInfo.name}의 요약 이력`;

export const metadata: Metadata = {
  title: 'Resume',
  description,
  alternates: {
    canonical: resumeUrl,
  },
  openGraph: {
    title: 'Resume',
    description,
    url: resumeUrl,
  },
};

function SummaryLink({ children, href }: { children: string; href: string }) {
  return (
    <a
      className="text-text-primary underline decoration-border underline-offset-4 transition-colors hover:text-text-secondary"
      href={href}
    >
      {children}
    </a>
  );
}

export default function ResumePage() {
  return (
    <ResumeFocus>
      <main className="ark-resume" aria-labelledby="resume-name">
        <header className="ark-resume-intro">
          <div>
            <h1 id="resume-name">{personalInfo.name}</h1>
            <p>백엔드 엔지니어 · 데이터 플랫폼</p>
          </div>
          <SummaryLink href={`mailto:${personalInfo.email}`}>
            {personalInfo.email}
          </SummaryLink>
        </header>
        {[...resumeSummaryExperiences, ...resumeAdditionalSections].map(
          (experience) => (
            <section key={experience.company} className="ark-resume-experience">
              <header>
                <h2>{experience.company}</h2>
                {experience.roleLines.map((role) => (
                  <p key={role}>{role}</p>
                ))}
                {experience.period && (
                  <p className="ark-resume-meta">{experience.period}</p>
                )}
              </header>
              <div className="ark-resume-projects">
                {experience.projects.map((project) => (
                  <article key={project.title} className="ark-resume-project">
                    <header>
                      <h3>{project.title}</h3>
                      {project.role && (
                        <p className="ark-resume-meta">{project.role}</p>
                      )}
                      {project.links && (
                        <div className="ark-resume-links">
                          {project.links.map((link) => (
                            <SummaryLink key={link.href} href={link.href}>
                              {link.label}
                            </SummaryLink>
                          ))}
                        </div>
                      )}
                    </header>
                    <ul>
                      {project.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )
        )}
        <section
          className="ark-resume-experience"
          aria-labelledby="resume-capabilities"
        >
          <h2 id="resume-capabilities">기술</h2>
          <dl className="ark-resume-projects">
            {resumeCapabilities.map((capability) => (
              <div key={capability.label} className="ark-resume-project">
                <dt>{capability.label}</dt>
                <dd>{capability.values.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </ResumeFocus>
  );
}
