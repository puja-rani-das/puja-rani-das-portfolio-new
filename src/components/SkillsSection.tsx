import {
  BarChart3,
  BookOpen,
  Braces,
  BrainCircuit,
  CheckSquare,
  Code,
  Code2,
  Coffee,
  Database,
  FileCode,
  GitBranch,
  Grid3x3,
  Layers,
  LineChart,
  PieChart,
  Server,
  ShieldCheck,
  Sparkles,
  Table,
  Table2,
  Terminal,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';

const CATEGORY_ICONS: Record<SkillCategory['icon'], typeof BarChart3> = {
  'bar-chart-3': BarChart3,
  'code-2': Code2,
  'brain-circuit': BrainCircuit,
  wrench: Wrench,
};

const SKILL_ICONS: Record<SkillItem['icon'], typeof Database> = {
  'shield-check': ShieldCheck,
  'check-square': CheckSquare,
  'table-2': Table2,
  'pie-chart': PieChart,
  database: Database,
  terminal: Terminal,
  braces: Braces,
  coffee: Coffee,
  server: Server,
  'file-code': FileCode,
  sparkles: Sparkles,
  'trending-up': TrendingUp,
  table: Table,
  'grid-3x3': Grid3x3,
  layers: Layers,
  'line-chart': LineChart,
  'book-open': BookOpen,
  code: Code,
  'git-branch': GitBranch,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Technical Skills
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Core competencies across analytics, programming, machine learning, and development tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon];
            const accentColor =
              category.accent === 'primary'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-secondary dark:text-dark-secondary';

            return (
              <article
                key={category.title}
                className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm"
              >
                <header className="flex items-center gap-gutter-sm">
                  <div
                    className={`w-10 h-10 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-center ${accentColor}`}
                  >
                    <CategoryIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {category.title}
                  </h3>
                </header>

                <div className="flex flex-wrap gap-gutter-sm">
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.icon];
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low font-label text-label-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
                      >
                        <SkillIcon
                          className={`w-3.5 h-3.5 shrink-0 ${accentColor}`}
                          aria-hidden="true"
                        />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
