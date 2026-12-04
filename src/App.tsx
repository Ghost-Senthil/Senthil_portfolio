/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DEFAULT_PORTFOLIO_DATA } from './data/portfolioData';
import { triggerResumeDownload } from './utils/resumeGenerator';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const data = DEFAULT_PORTFOLIO_DATA;
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3000);
  };

  const handleDownloadResume = () => {
    triggerResumeDownload(data);
    showToast('Downloaded Resume PDF.');
  };

  const hasProjects = data.projects.length > 0;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-zinc-100 flex flex-col">
        <Navbar
          name={data.profile.name}
          showProjects={hasProjects}
          onDownloadResume={handleDownloadResume}
        />

        <main className="flex-1">
          <HeroSection
            profile={data.profile}
            hasProjects={hasProjects}
            onOpenResumePreview={() => setResumeOpen(true)}
          />

          <AboutSection about={data.about} />

          <SkillsSection skills={data.skills} />

          {hasProjects && <ProjectsSection projects={data.projects} />}

          <ExperienceSection
            education={data.education}
            internships={data.internships}
          />

          <ContactSection
            contact={data.contact}
            name={data.profile.name}
            onDownloadResume={handleDownloadResume}
          />
        </main>

        <Footer
          profile={data.profile}
          contact={data.contact}
          showProjects={hasProjects}
          onDownloadResume={handleDownloadResume}
        />

        <ResumeModal
          data={data}
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownloadPdf={handleDownloadResume}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#13151B] border border-blue-500/40 text-xs font-medium text-white shadow-xl"
          >
            {toast}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
