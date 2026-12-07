import React from 'react';
import { SITE_CONFIG, type Lang } from '../data/site';
import { CV_DATA } from '../data/cv';

interface PrintableCVProps {
  lang: Lang;
  previewMode?: boolean;
}

/**
 * Faithful bilingual A4 Curriculum Vitae aligned with Eduardo's real reference CVs.
 * Shared identically between the live A4 Preview Modal (previewMode=true)
 * and the dedicated @media print document (previewMode=false).
 * Privacy enforced: public edition omits full surname, phone, national ID, salary, and reference phone numbers.
 */
export const PrintableCV: React.FC<PrintableCVProps> = ({ lang, previewMode = false }) => {
  const s = CV_DATA.sections;

  return (
    <article
      className={previewMode ? 'cv-sheet' : 'print-only-cv cv-sheet'}
      aria-label={lang === 'en' ? 'Curriculum Vitae' : 'Currículum Vitae'}
      aria-hidden={!previewMode || undefined}
    >
      {/* Header — Faithful executive structure inspired by Eduardo's reference CVs */}
      <header className="cv-header flex flex-wrap justify-between items-start gap-4 pb-3.5 mb-4">
        <div className="max-w-[66%]">
          <h1>{SITE_CONFIG.displayName.toUpperCase()}</h1>
          <p className="cv-role">{CV_DATA.headline[lang]}</p>
          <p className="cv-subrole">{CV_DATA.subheadline[lang]}</p>
        </div>
        <div className="cv-meta text-right space-y-0.5 pt-0.5">
          <div>{CV_DATA.location}</div>
          <div>
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          </div>
          <div className="flex items-center justify-end gap-2">
            <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span>·</span>
            <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Perfil Profesional */}
      <section className="cv-section">
        <h2>{s.profile[lang]}</h2>
        <p className="cv-summary mb-1.5">{CV_DATA.profileIntro[lang]}</p>
        <div className="space-y-1">
          {CV_DATA.profilePillars[lang].map((pillar, idx) => (
            <p key={idx} className="cv-summary">
              <strong className="cv-lead">{pillar.lead}</strong> {pillar.text}
            </p>
          ))}
        </div>
        <p className="cv-summary mt-1.5">{CV_DATA.profileClosing[lang]}</p>
      </section>

      {/* Experiencia Laboral — All 4 real roles with bold-lead bullets & right-aligned dates */}
      <section className="cv-section">
        <h2>{s.experience[lang]}</h2>
        <div className="space-y-3">
          {CV_DATA.experience.map((exp) => (
            <div key={exp.id} className="cv-item">
              <div className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-0.5">
                <div className="cv-item-title">
                  {exp.role[lang]}
                  <span className="cv-item-org"> — {exp.org}</span>
                </div>
                <span className="cv-item-period">{exp.period[lang]}</span>
              </div>
              <ul>
                {exp.bullets[lang].map((b, i) => (
                  <li key={i}>
                    {b.lead ? (
                      <>
                        <strong className="cv-lead">{b.lead}</strong> {b.text}
                      </>
                    ) : (
                      b.text
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Proyectos Técnicos Destacados */}
      <section className="cv-section">
        <h2>{s.projects[lang]}</h2>
        <div className="space-y-2">
          {CV_DATA.projects.map((proj) => (
            <div key={proj.id} className="cv-item">
              <div className="cv-project-title">{proj.title[lang]}</div>
              <p className="cv-compact-text">{proj.description[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formación Académica + Formación Complementaria & Certificaciones (clean 2-col grid) */}
      <section className="cv-section grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        <div className="cv-item">
          <h2>{s.education[lang]}</h2>
          <div className="space-y-2.5">
            {CV_DATA.education.map((edu, i) => (
              <div key={i}>
                <div className="cv-item-title">{edu.degree[lang]}</div>
                <div className="cv-compact-text">
                  {edu.institution} — {edu.location}
                </div>
                <div className="cv-item-period mt-0.5">{edu.period[lang]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-item">
          <h2>{s.certifications[lang]}</h2>
          <ul className="cv-cert-list">
            {CV_DATA.certifications.map((cert, i) => (
              <li key={i}>
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-semibold text-[#111318]">{cert.title[lang]}</span>
                  <span className="cv-item-period">{cert.date[lang]}</span>
                </div>
                {cert.issuer && <div className="cv-cert-issuer">{cert.issuer}</div>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Competencias: Habilidades Técnicas + Habilidades Personales + Idiomas & Intereses */}
      <section className="cv-section cv-item">
        <h2>{s.technicalSkills[lang]}</h2>
        <ul className="space-y-1">
          {CV_DATA.technicalSkills.map((grp, i) => (
            <li key={i}>
              <strong className="cv-lead">{grp.label[lang]}:</strong> {grp.items[lang]}
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 cv-item">
        <div>
          <h2>{s.softSkills[lang]}</h2>
          <p className="cv-compact-text">{CV_DATA.softSkills[lang].join(' · ')}</p>
        </div>
        <div className="space-y-2">
          <div>
            <h2>{s.languages[lang]}</h2>
            <p className="cv-compact-text">{CV_DATA.languages[lang]}</p>
          </div>
          <div>
            <div className="cv-mini-heading">{s.hobbies[lang]}</div>
            <p className="cv-compact-text">{CV_DATA.hobbies[lang]}</p>
          </div>
        </div>
      </section>

      {/* Privacy-safe References footer note (div instead of footer to keep single page landmark) */}
      <div className="cv-footer cv-item pt-2 mt-2">
        <span className="cv-lead">{s.references[lang]}:</span> {CV_DATA.referencesNote[lang]}
      </div>
    </article>
  );
};
