/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { DEFAULT_PORTFOLIO_DATA, PortfolioData } from './data/portfolioData';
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
import { CustomizeDrawer, CustomizeTab } from './components/CustomizeDrawer';

const LEGACY_STORAGE_KEYS = [
  'senthilnathan_portfolio_data_v12',
  'senthilnathan_portfolio_data_v11',
  'senthilnathan_portfolio_data_v10',
  'senthilnathan_portfolio_data_v9',
  'senthilnathan_portfolio_data_v8',
  'senthilnathan_portfolio_data_v7',
  'senthilnathan_portfolio_data_v6',
  'senthilnathan_portfolio_data_v5',
  'senthilnathan_portfolio_data_v4',
  'senthilnathan_portfolio_data_v3',
  'senthilnathan_portfolio_data_v2',
  'senthilnathan_portfolio_data_v1',
];
const STORAGE_KEY = 'senthilnathan_portfolio_data_v13';

function loadSavedData(): PortfolioData {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      LEGACY_STORAGE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const mergedProfile = { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) };
    if (mergedProfile.educationSummary === 'Undergraduate CS Student') {
      mergedProfile.educationSummary = DEFAULT_PORTFOLIO_DATA.profile.educationSummary;
    }
    if (mergedProfile.coreStack === 'Python · JS · Web') {
      mergedProfile.coreStack = DEFAULT_PORTFOLIO_DATA.profile.coreStack;
    }
    if (mergedProfile.headline === 'Building intelligent systems and clean web interfaces.') {
      mergedProfile.headline = DEFAULT_PORTFOLIO_DATA.profile.headline;
    }
    if (
      mergedProfile.subheadline.includes('neural architectures') ||
      mergedProfile.subheadline.includes('a computer science student') ||
      mergedProfile.subheadline.includes('an Information Technology Student exploring')
    ) {
      mergedProfile.subheadline = DEFAULT_PORTFOLIO_DATA.profile.subheadline;
    }
    const legacyEducationIds = new Set(['bachelor-cs', 'higher-secondary']);
    const hasLegacyEducation =
      Array.isArray(parsed.education) &&
      parsed.education.some((edu) => legacyEducationIds.has(edu.id));
    const mergedEducation =
      !Array.isArray(parsed.education) || hasLegacyEducation
        ? DEFAULT_PORTFOLIO_DATA.education
        : parsed.education;

    const legacyInternshipIds = new Set(['aiml-intern', 'web-dev-intern']);
    const hasLegacyInternships =
      Array.isArray(parsed.internships) &&
      parsed.internships.some(
        (exp) =>
          legacyInternshipIds.has(exp.id) ||
          (exp.id === 'aiml-internship-current' && !exp.organization)
      );
    const mergedInternships =
      !Array.isArray(parsed.internships) || hasLegacyInternships
        ? DEFAULT_PORTFOLIO_DATA.internships
        : parsed.internships;

    const rawAbout = parsed.about;
    const isLegacyDefaultAbout =
      !rawAbout ||
      rawAbout.heading === 'Bridging foundational machine learning with practical software craft.' ||
      rawAbout.heading === 'Senthilnathan S — B.Sc Computer Science, 3rd Year';
    const mergedAbout = isLegacyDefaultAbout
      ? DEFAULT_PORTFOLIO_DATA.about
      : {
          ...DEFAULT_PORTFOLIO_DATA.about,
          ...rawAbout,
          heading:
            rawAbout.heading === 'Senthilnathan S — B.Sc Information Technology, 3rd Year'
              ? ''
              : rawAbout.heading,
        };

    const legacySkillIds = new Set([
      'machine-learning',
      'artificial-intelligence',
      'javascript',
      'html',
      'css',
    ]);
    const hasLegacySkills =
      Array.isArray(parsed.skills) && parsed.skills.some((s) => legacySkillIds.has(s.id));
    const mergedSkills =
      !Array.isArray(parsed.skills) || hasLegacySkills
        ? DEFAULT_PORTFOLIO_DATA.skills
        : parsed.skills;

    const legacyProjectIds = new Set([
      'vision-defect-classifier',
      'nlp-semantic-search',
      'predictive-regression-lab',
      'responsive-developer-ui',
    ]);
    const mergedProjects = Array.isArray(parsed.projects)
      ? parsed.projects.filter((p) => !legacyProjectIds.has(p.id))
      : DEFAULT_PORTFOLIO_DATA.projects;

    const mergedContact = {
      ...DEFAULT_PORTFOLIO_DATA.contact,
      ...(parsed.contact || {}),
      email: parsed.contact?.email || DEFAULT_PORTFOLIO_DATA.contact.email,
      linkedinUrl: parsed.contact?.linkedinUrl || DEFAULT_PORTFOLIO_DATA.contact.linkedinUrl,
      githubUrl: parsed.contact?.githubUrl || DEFAULT_PORTFOLIO_DATA.contact.githubUrl,
    };

    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: mergedProfile,
      about: mergedAbout,
      contact: mergedContact,
      skills: mergedSkills,
      projects: mergedProjects,
      education: mergedEducation,
      internships: mergedInternships,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadSavedData());
  const [resumeOpen, setResumeOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizerTab, setCustomizerTab] = useState<CustomizeTab>('profile');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [data]);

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

  const openCustomizer = (tab: CustomizeTab = 'profile') => {
    setCustomizerTab(tab);
    setCustomizerOpen(true);
  };

  const handleReset = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('Portfolio reset to default content.');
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
            onOpenCustomize={() => openCustomizer('profile')}
          />

          <AboutSection about={data.about} />

          <SkillsSection skills={data.skills} />

          {hasProjects && (
            <ProjectsSection
              projects={data.projects}
              onConfigureProjectLink={() => openCustomizer('projects')}
            />
          )}

          <ExperienceSection
            education={data.education}
            internships={data.internships}
          />

          <ContactSection
            contact={data.contact}
            name={data.profile.name}
            onDownloadResume={handleDownloadResume}
            onOpenLinksCustomizer={() => openCustomizer('links')}
          />
        </main>

        <Footer
          profile={data.profile}
          contact={data.contact}
          showProjects={hasProjects}
          onDownloadResume={handleDownloadResume}
          onOpenCustomize={() => openCustomizer('profile')}
        />

        <ResumeModal
          data={data}
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownloadPdf={handleDownloadResume}
          onEditPortfolio={() => openCustomizer('profile')}
        />

        <CustomizeDrawer
          isOpen={customizerOpen}
          initialTab={customizerTab}
          data={data}
          onChange={setData}
          onReset={handleReset}
          onClose={() => setCustomizerOpen(false)}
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
