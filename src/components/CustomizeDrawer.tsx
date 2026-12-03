import { useState, useEffect } from 'react';
import { Download, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  EducationItem,
  InternshipItem,
  PortfolioData,
  ProjectItem,
  SkillItem,
} from '../data/portfolioData';

export type CustomizeTab =
  | 'profile'
  | 'links'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience';

interface CustomizeDrawerProps {
  isOpen: boolean;
  initialTab?: CustomizeTab;
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
  onReset: () => void;
  onClose: () => void;
}

export function CustomizeDrawer({
  isOpen,
  initialTab = 'profile',
  data,
  onChange,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<CustomizeTab>(initialTab);

  useEffect(() => {
    if (isOpen) setActiveTab(initialTab);
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const updateProfile = (field: keyof PortfolioData['profile'], value: string) => {
    onChange({
      ...data,
      profile: { ...data.profile, [field]: value },
    });
  };

  const updateContact = (field: keyof PortfolioData['contact'], value: string) => {
    onChange({
      ...data,
      contact: { ...data.contact, [field]: value },
    });
  };

  const updateSkill = (idx: number, patch: Partial<SkillItem>) => {
    const next = [...data.skills];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, skills: next });
  };

  const addSkill = () => {
    const next: SkillItem = {
      id: `skill-${Date.now()}`,
      name: 'New Skill',
      category: 'technical',
      levelLabel: 'Skill',
      summary: 'Describe your practical familiarity with this skill.',
      tools: [],
    };
    onChange({ ...data, skills: [...data.skills, next] });
  };

  const removeSkill = (idx: number) => {
    onChange({ ...data, skills: data.skills.filter((_, i) => i !== idx) });
  };

  const updateProject = (idx: number, patch: Partial<ProjectItem>) => {
    const next = [...data.projects];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, projects: next });
  };

  const addProject = () => {
    const next: ProjectItem = {
      id: `project-${Date.now()}`,
      title: 'New AI/ML Project',
      year: String(new Date().getFullYear()),
      category: 'ai-ml',
      categoryLabel: 'AI / Machine Learning',
      summary: 'Concise summary of what the project solves and how it works.',
      problem: 'Describe the core challenge.',
      approach: 'Describe the model or engineering architecture.',
      outcome: 'Describe the measurable or practical outcome.',
      stack: ['Python', 'Machine Learning'],
      image: '/src/assets/images/project_vision_model_1796216267655.jpg',
      imageAlt: 'Project architecture preview',
      codeSnippet: '# Add your core code snippet here',
      repoUrl: '',
      demoUrl: '',
    };
    onChange({ ...data, projects: [...data.projects, next] });
  };

  const removeProject = (idx: number) => {
    onChange({ ...data, projects: data.projects.filter((_, i) => i !== idx) });
  };

  const updateEducation = (idx: number, patch: Partial<EducationItem>) => {
    const next = [...data.education];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, education: next });
  };

  const addEducation = () => {
    const next: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: 'Degree / Certification',
      institution: 'Institution Name',
      location: 'Location',
      period: '2024 — 2026',
      status: 'In Progress',
      highlights: ['Key academic achievement or focus area.'],
      coursework: ['Machine Learning', 'Algorithms'],
    };
    onChange({ ...data, education: [...data.education, next] });
  };

  const removeEducation = (idx: number) => {
    onChange({ ...data, education: data.education.filter((_, i) => i !== idx) });
  };

  const updateInternship = (idx: number, patch: Partial<InternshipItem>) => {
    const next = [...data.internships];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, internships: next });
  };

  const addInternship = () => {
    const next: InternshipItem = {
      id: `intern-${Date.now()}`,
      role: 'Software / ML Intern',
      organization: 'Organization Name',
      location: 'Remote',
      period: '2025',
      mode: 'Internship',
      summary: 'Summary of responsibilities and project scope.',
      contributions: ['Built and evaluated key features or models.'],
      technologies: ['Python', 'JavaScript'],
    };
    onChange({ ...data, internships: [...data.internships, next] });
  };

  const removeInternship = (idx: number) => {
    onChange({ ...data, internships: data.internships.filter((_, i) => i !== idx) });
  };

  const TABS: { id: CustomizeTab; label: string }[] = [
    { id: 'profile', label: 'Hero & Profile' },
    { id: 'links', label: 'Contact & Links' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Edu & Internships' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-[#08090C] border-l border-white/15 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <h2 id="customizer-title" className="font-display text-lg font-semibold text-white">
              Customize Portfolio Content
            </h2>
            <p className="text-xs text-zinc-400">
              Edits save automatically in your browser and update your PDF resume.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-6 py-3 border-b border-white/[0.08] flex items-center gap-1.5 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <InputField
                label="Full Name"
                value={data.profile.name}
                onChange={(v) => updateProfile('name', v)}
              />
              <InputField
                label="Role"
                value={data.profile.role}
                onChange={(v) => updateProfile('role', v)}
              />
              <InputField
                label="Hero Kicker"
                value={data.profile.kicker}
                onChange={(v) => updateProfile('kicker', v)}
              />
              <InputField
                label="Hero Headline"
                value={data.profile.headline}
                onChange={(v) => updateProfile('headline', v)}
              />
              <TextareaField
                label="Hero Bio Summary"
                value={data.profile.subheadline}
                onChange={(v) => updateProfile('subheadline', v)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Location"
                  value={data.profile.location}
                  onChange={(v) => updateProfile('location', v)}
                />
                <InputField
                  label="Availability Status"
                  value={data.profile.availability}
                  onChange={(v) => updateProfile('availability', v)}
                />
                <InputField
                  label="Focus Area"
                  value={data.profile.focusArea}
                  onChange={(v) => updateProfile('focusArea', v)}
                />
                <InputField
                  label="Academic Track"
                  value={data.profile.educationSummary}
                  onChange={(v) => updateProfile('educationSummary', v)}
                />
              </div>
            </div>
          )}

          {activeTab === 'links' && (
            <div className="space-y-4">
              <InputField
                label="Public Email Address"
                placeholder="e.g. senthilnathan@example.com"
                value={data.contact.email}
                onChange={(v) => updateContact('email', v)}
              />
              <InputField
                label="LinkedIn Profile URL"
                placeholder="https://www.linkedin.com/in/your-username"
                value={data.contact.linkedinUrl}
                onChange={(v) => updateContact('linkedinUrl', v)}
              />
              <InputField
                label="GitHub Profile URL"
                placeholder="https://github.com/your-username"
                value={data.contact.githubUrl}
                onChange={(v) => updateContact('githubUrl', v)}
              />
              <InputField
                label="Personal Website / X URL (Optional)"
                placeholder="https://..."
                value={data.contact.xUrl}
                onChange={(v) => updateContact('xUrl', v)}
              />
              <InputField
                label="Contact Section Heading"
                value={data.contact.heading}
                onChange={(v) => updateContact('heading', v)}
              />
              <TextareaField
                label="Contact Section Subheading"
                value={data.contact.subheading}
                onChange={(v) => updateContact('subheading', v)}
              />
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-4">
              <InputField
                label="About Section Heading"
                value={data.about.heading}
                onChange={(v) =>
                  onChange({ ...data, about: { ...data.about, heading: v } })
                }
              />
              <TextareaField
                label="About Paragraphs (Separate paragraphs with a blank line)"
                rows={8}
                value={data.about.paragraphs.join('\n\n')}
                onChange={(v) =>
                  onChange({
                    ...data,
                    about: {
                      ...data.about,
                      paragraphs: v
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    },
                  })
                }
              />
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-400">
                  Manage your skills and associated tools.
                </p>
                <button
                  type="button"
                  onClick={addSkill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white rounded-lg bg-blue-600 hover:bg-blue-500 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Skill</span>
                </button>
              </div>

              {data.skills.map((skill, idx) => (
                <div
                  key={skill.id}
                  className="p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-blue-400">{skill.name}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(idx)}
                      aria-label={`Remove ${skill.name}`}
                      className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <InputField
                      label="Skill Name"
                      value={skill.name}
                      onChange={(v) => updateSkill(idx, { name: v })}
                    />
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Category
                      </label>
                      <select
                        value={skill.category}
                        onChange={(e) =>
                          updateSkill(idx, {
                            category: e.target.value as 'technical' | 'office',
                          })
                        }
                        className="w-full min-h-[40px] px-3 rounded-lg bg-[#050507] border border-white/10 text-xs text-zinc-100"
                      >
                        <option value="technical">Technical Skills</option>
                        <option value="office">Microsoft Office</option>
                      </select>
                    </div>
                  </div>
                  <InputField
                    label="Tools (comma-separated)"
                    value={skill.tools.join(', ')}
                    onChange={(v) =>
                      updateSkill(idx, {
                        tools: v
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                  <TextareaField
                    label="Summary"
                    rows={2}
                    value={skill.summary}
                    onChange={(v) => updateSkill(idx, { summary: v })}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-400">
                  Edit project details and attach real GitHub or live demo URLs.
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white rounded-lg bg-blue-600 hover:bg-blue-500 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              {data.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-blue-400">{proj.title}</span>
                    <button
                      type="button"
                      onClick={() => removeProject(idx)}
                      aria-label={`Remove ${proj.title}`}
                      className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <InputField
                      label="Title"
                      value={proj.title}
                      onChange={(v) => updateProject(idx, { title: v })}
                    />
                    <InputField
                      label="Year"
                      value={proj.year}
                      onChange={(v) => updateProject(idx, { year: v })}
                    />
                    <InputField
                      label="GitHub Repository URL"
                      placeholder="https://github.com/..."
                      value={proj.repoUrl}
                      onChange={(v) => updateProject(idx, { repoUrl: v })}
                    />
                    <InputField
                      label="Live Demo URL (Optional)"
                      placeholder="https://..."
                      value={proj.demoUrl}
                      onChange={(v) => updateProject(idx, { demoUrl: v })}
                    />
                  </div>
                  <InputField
                    label="Tech Stack (comma-separated)"
                    value={proj.stack.join(', ')}
                    onChange={(v) =>
                      updateProject(idx, {
                        stack: v
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                  <TextareaField
                    label="Summary"
                    rows={2}
                    value={proj.summary}
                    onChange={(v) => updateProject(idx, { summary: v })}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-6">
              {/* Education Editor */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">Education</h3>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white rounded-lg bg-blue-600 hover:bg-blue-500 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Education</span>
                  </button>
                </div>

                {data.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-400">{edu.degree}</span>
                      <button
                        type="button"
                        onClick={() => removeEducation(idx)}
                        className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <InputField
                      label="Degree"
                      value={edu.degree}
                      onChange={(v) => updateEducation(idx, { degree: v })}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputField
                        label="Institution"
                        value={edu.institution}
                        onChange={(v) => updateEducation(idx, { institution: v })}
                      />
                      <InputField
                        label="Period"
                        value={edu.period}
                        onChange={(v) => updateEducation(idx, { period: v })}
                      />
                    </div>
                    <TextareaField
                      label="Highlights (one per line)"
                      rows={2}
                      value={edu.highlights.join('\n')}
                      onChange={(v) =>
                        updateEducation(idx, {
                          highlights: v
                            .split('\n')
                            .map((h) => h.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                ))}
              </div>

              {/* Internships Editor */}
              <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">Internships</h3>
                  <button
                    type="button"
                    onClick={addInternship}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white rounded-lg bg-purple-600 hover:bg-purple-500 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Internship</span>
                  </button>
                </div>

                {data.internships.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-purple-400">{exp.role}</span>
                      <button
                        type="button"
                        onClick={() => removeInternship(idx)}
                        className="text-zinc-500 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputField
                        label="Role"
                        value={exp.role}
                        onChange={(v) => updateInternship(idx, { role: v })}
                      />
                      <InputField
                        label="Organization"
                        value={exp.organization}
                        onChange={(v) => updateInternship(idx, { organization: v })}
                      />
                      <InputField
                        label="Period"
                        value={exp.period}
                        onChange={(v) => updateInternship(idx, { period: v })}
                      />
                      <InputField
                        label="Location / Mode"
                        value={exp.location}
                        onChange={(v) => updateInternship(idx, { location: v })}
                      />
                    </div>
                    <TextareaField
                      label="Contributions (one bullet per line)"
                      rows={3}
                      value={exp.contributions.join('\n')}
                      onChange={(v) =>
                        updateInternship(idx, {
                          contributions: v
                            .split('\n')
                            .map((c) => c.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-[#050507] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-400 rounded-lg border border-white/10 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 rounded-lg border border-white/10 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-400 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#050507] border border-white/10 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-400 mb-1.5">{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg bg-[#050507] border border-white/10 text-xs text-zinc-100 focus:outline-none focus:border-blue-500 resize-y"
      />
    </div>
  );
}
