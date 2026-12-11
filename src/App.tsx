import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DetailModal, type ModalState } from './components/DetailModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [modalState, setModalState] = useState<ModalState>({ type: 'closed' });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main id="top" className="flex-1">
        <HeroSection onOpenCvModal={() => setModalState({ type: 'cv' })} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection
          onSelectProject={(project) => setModalState({ type: 'project', project })}
        />
        <PublicationsSection
          onSelectPublication={(publication) =>
            setModalState({ type: 'publication', publication })
          }
        />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <DetailModal
        modalState={modalState}
        onClose={() => setModalState({ type: 'closed' })}
      />
    </div>
  );
}
