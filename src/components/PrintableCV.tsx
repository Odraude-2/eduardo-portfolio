import React from 'react';
import {
  CASE_STUDIES,
  EXPERIENCE,
  OPEN_SOURCE,
  PILLARS,
  SITE_CONFIG,
  UI_COPY,
  type Lang,
} from '../data/site';

interface PrintableCVProps {
  lang: Lang;
}

export const PrintableCV: React.FC<PrintableCVProps> = ({ lang }) => {
  return (
    <article className="print-only-cv" aria-label="Printable CV">
      {/* Header — honors privacy: no surname, no phone, no personal ID */}
      <header className="border-b border-black/25 pb-3 mb-4 flex justify-between items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            {SITE_CONFIG.displayName}
          </h1>
          <p className="text-sm font-medium mt-0.5">{UI_COPY.hero.roleLine[lang]}</p>
        </div>
        <div className="text-right font-mono-tech text-xs space-y-0.5">
          <div>{SITE_CONFIG.location}</div>
          <div>{SITE_CONFIG.email}</div>
          <div>{SITE_CONFIG.linkedinUrl.replace(/^https?:\/\//, '')}</div>
        </div>
      </header>

      {/* Summary */}
      <section className="print-section mb-4">
        <h2 className="font-display text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-1.5">
          {lang === 'en' ? 'Professional Summary' : 'Perfil Profesional'}
        </h2>
        <p className="text-xs leading-relaxed">{UI_COPY.profile.synthesis[lang]}</p>
      </section>

      {/* Experience */}
      <section className="print-section mb-4">
        <h2 className="font-display text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          {UI_COPY.profile.experienceHeading[lang]}
        </h2>
        <div className="space-y-2.5">
          {EXPERIENCE.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <strong className="text-xs">{exp.role[lang]} — {exp.org}</strong>
                <span className="font-mono-tech text-[10px]">{exp.period[lang]}</span>
              </div>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px]">
                {exp.bullets[lang].map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Technical Projects & Open Source */}
      <section className="print-section mb-4">
        <h2 className="font-display text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          {lang === 'en' ? 'Selected Systems & Open Source' : 'Proyectos Técnicos y Open Source'}
        </h2>
        <div className="space-y-2 text-[11px]">
          {CASE_STUDIES.map((cs) => (
            <div key={cs.id}>
              <strong>{cs.title[lang]}:</strong> {cs.summary[lang]}
            </div>
          ))}
          <div>
            <strong>Open Source:</strong>{' '}
            {OPEN_SOURCE.map((o) => `${o.name} (${o.role[lang]})`).join(' · ')}
          </div>
        </div>
      </section>

      {/* Competencies & Education */}
      <section className="print-section grid grid-cols-2 gap-4">
        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-1.5">
            {lang === 'en' ? 'Core Competencies' : 'Competencias Técnicas'}
          </h2>
          <div className="space-y-1 text-[11px]">
            {PILLARS.map((p) => (
              <div key={p.id}>
                <strong>{p.title[lang]}:</strong> {p.stack.join(', ')}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-1.5">
            {lang === 'en' ? 'Education & Certifications' : 'Formación y Certificaciones'}
          </h2>
          <div className="text-[11px] mb-1.5">
            <strong>{UI_COPY.profile.educationTitle[lang]}</strong>
            <div>{UI_COPY.profile.educationOrg[lang]}</div>
          </div>
          <ul className="list-disc pl-4 space-y-0.5 text-[10.5px]">
            {UI_COPY.profile.certs[lang].map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
};
