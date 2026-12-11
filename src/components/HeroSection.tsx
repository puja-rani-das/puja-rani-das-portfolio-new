import {
  ArrowDownRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-light-surface dark:bg-dark-surface py-12 md:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
            <MapPin
              className="w-3.5 h-3.5 text-light-secondary dark:text-dark-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PROFILE.locationBadge}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              {PROFILE.name}
            </h1>

            <p className="font-headline text-title-lg text-light-primary dark:text-dark-primary text-balance">
              {PROFILE.headline}
            </p>
          </div>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {PROFILE.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary font-label text-label-lg hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary dark:focus-visible:ring-dark-secondary whitespace-nowrap shrink-0"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-label-md whitespace-nowrap"
            >
              <Linkedin
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.linkedinHandle}</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-label-md whitespace-nowrap"
            >
              <Github
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.githubHandle}</span>
            </a>

            <a
              href={PROFILE.scholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-state-change font-label text-label-md whitespace-nowrap"
            >
              <GraduationCap
                className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0"
                aria-hidden="true"
              />
              <span>Google Scholar</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-label-md whitespace-nowrap"
            >
              <Mail
                className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 p-1.5 rounded-xl bg-gradient-to-br from-light-primary via-light-secondary to-light-primary-container dark:from-dark-primary dark:via-dark-secondary dark:to-dark-primary-container shadow-md">
            <ResilientImage
              src={PROFILE.portraitUrl}
              alt={`Portrait of ${PROFILE.name}`}
              fallbackTitle={PROFILE.name}
              className="w-full h-full object-cover object-[50%_55%] rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
