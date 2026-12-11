import { useEffect } from 'react';
import { CheckCircle2, Download, ExternalLink, Github, GraduationCap, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
  PUBLICATIONS,
  SKILL_CATEGORIES,
  type ProjectItem,
  type PublicationItem,
} from '../data/portfolioData';

export type ModalState =
  | { type: 'closed' }
  | { type: 'project'; project: ProjectItem }
  | { type: 'publication'; publication: PublicationItem }
  | { type: 'cv' };

interface DetailModalProps {
  modalState: ModalState;
  onClose: () => void;
}

export function DetailModal({ modalState, onClose }: DetailModalProps) {
  useEffect(() => {
    if (modalState.type === 'closed') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState.type, onClose]);

  if (modalState.type === 'closed') return null;

  const handleDownloadTextCv = () => {
    const cvLines = [
      `${PROFILE.name}`,
      `${PROFILE.headline}`,
      `Location: ${PROFILE.location}`,
      `Email: ${PROFILE.email}`,
      `LinkedIn: ${PROFILE.linkedinUrl}`,
      `GitHub: ${PROFILE.githubUrl}`,
      `Google Scholar: ${PROFILE.scholarUrl}`,
      '',
      'SUMMARY',
      PROFILE.heroSummary,
      '',
      'EXPERIENCE',
      ...EXPERIENCE_ITEMS.flatMap((exp) => [
        `${exp.role} — ${exp.company} (${exp.period})`,
        ...exp.responsibilities.map((r) => `  • ${r}`),
      ]),
      '',
      'EDUCATION',
      ...EDUCATION_ITEMS.map(
        (edu) =>
          `${edu.degree} | ${edu.institution}${edu.period ? ` (${edu.period})` : ''} | ${edu.metrics
            .map((m) => m.label)
            .join(', ')}`
      ),
      '',
      'RESEARCH PUBLICATIONS',
      ...PUBLICATIONS.map((pub) => `• [${pub.venue}] ${pub.title} (${pub.type}, ${pub.year})`),
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) => `${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}`
      ),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `• ${c.title} — ${c.issuer}`),
    ];

    const blob = new Blob([cvLines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Puja_Rani_Das_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-light-on-surface/50 dark:bg-dark-surface-container-lowest/75 flex items-center justify-center p-gutter-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${
          modalState.type === 'cv' ? 'max-w-2xl max-h-[85vh] overflow-y-auto' : 'max-w-lg'
        } rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg shadow-lg flex flex-col gap-gutter-md`}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            {modalState.type === 'project' && (
              <p className="font-label text-label-md text-light-secondary dark:text-dark-secondary mb-1">
                {modalState.project.category}
              </p>
            )}
            {modalState.type === 'publication' && (
              <p className="font-label text-label-md text-light-secondary dark:text-dark-secondary mb-1 tabular-nums">
                {modalState.publication.venue} · {modalState.publication.year}
              </p>
            )}
            <h3
              id="modal-title"
              className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface"
            >
              {modalState.type === 'project' && modalState.project.title}
              {modalState.type === 'publication' && modalState.publication.title}
              {modalState.type === 'cv' && `${PROFILE.name} — Curriculum Vitae`}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer transition-colors duration-state-change"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {modalState.type === 'project' && (
          <>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {modalState.project.detailedDescription}
            </p>

            <ul className="flex flex-col gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-body-sm">
              {modalState.project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-gutter-xs">
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 shrink-0 text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-gutter-xs">
              {modalState.project.modalTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-label-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <a
                href={modalState.project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                Close
              </button>
            </div>
          </>
        )}

        {modalState.type === 'publication' && (
          <>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {modalState.publication.abstract}
            </p>
            <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {modalState.publication.type} · Published {modalState.publication.year}
            </p>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <a
                href={PROFILE.scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
              >
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>View on Google Scholar</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                Close
              </button>
            </div>
          </>
        )}

        {modalState.type === 'cv' && (
          <>
            <div className="flex flex-col gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
              <div>
                <p className="font-headline text-title-md text-light-primary dark:text-dark-primary">
                  {PROFILE.headline}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  {PROFILE.location} · {PROFILE.email}
                </p>
              </div>

              <div>
                <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                  Experience
                </h4>
                {EXPERIENCE_ITEMS.map((exp) => (
                  <p
                    key={exp.role}
                    className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      {exp.role}
                    </strong>{' '}
                    — {exp.company} ({exp.period})
                  </p>
                ))}
              </div>

              <div>
                <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                  Education
                </h4>
                <ul className="flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {EDUCATION_ITEMS.map((edu) => (
                    <li key={edu.degree}>
                      <strong className="text-light-on-surface dark:text-dark-on-surface">
                        {edu.degree}
                      </strong>{' '}
                      · {edu.institution} ({edu.metrics.map((m) => m.label).join(', ')})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                  Publications
                </h4>
                <ul className="flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {PUBLICATIONS.map((pub) => (
                    <li key={pub.id}>
                      <span className="font-semibold text-light-secondary dark:text-dark-secondary">
                        [{pub.venue}]
                      </span>{' '}
                      {pub.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadTextCv}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV (.txt)</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
