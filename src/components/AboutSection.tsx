import { BookOpen, Briefcase, Cpu, GraduationCap } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PARAGRAPHS,
  type HighlightCard,
} from '../data/portfolioData';

const HIGHLIGHT_ICONS: Record<HighlightCard['icon'], typeof Briefcase> = {
  briefcase: Briefcase,
  'graduation-cap': GraduationCap,
  'book-open': BookOpen,
  cpu: Cpu,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            About Me
          </h2>
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {ABOUT_HIGHLIGHTS.map((card) => {
            const Icon = HIGHLIGHT_ICONS[card.icon];
            const iconColorClass =
              card.accent === 'primary'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-secondary dark:text-dark-secondary';

            return (
              <div
                key={card.label}
                className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs"
              >
                <Icon className={`w-5 h-5 ${iconColorClass}`} aria-hidden="true" />
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {card.label}
                </span>
                <p
                  className={`font-headline text-title-md text-light-on-surface dark:text-dark-on-surface ${
                    card.tabular ? 'tabular-nums text-balance' : ''
                  }`}
                >
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
