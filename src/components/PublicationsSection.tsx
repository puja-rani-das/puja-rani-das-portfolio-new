import { ChevronRight, ExternalLink, FileText, GraduationCap } from 'lucide-react';
import { PROFILE, PUBLICATIONS, type PublicationItem } from '../data/portfolioData';

interface PublicationsSectionProps {
  onSelectPublication: (publication: PublicationItem) => void;
}

export function PublicationsSection({
  onSelectPublication,
}: PublicationsSectionProps) {
  return (
    <section
      id="publications"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Research Publications
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Peer-reviewed conference papers in machine learning, agriculture analytics, and deep learning.
            </p>
          </div>

          <a
            href={PROFILE.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs self-start sm:self-auto px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-label-md whitespace-nowrap shrink-0"
          >
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Google Scholar</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="self-start px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-label-md text-light-secondary dark:text-dark-secondary tabular-nums whitespace-nowrap">
                  {pub.venue}
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {pub.title}
                </h3>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                <div className="flex items-center gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-md tabular-nums">
                  <FileText
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {pub.type} · {pub.year}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPublication(pub)}
                  className="inline-flex items-center gap-0.5 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Summary</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
