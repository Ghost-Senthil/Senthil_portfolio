import { useEffect } from 'react';
import { Download, SlidersHorizontal, X } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  data: PortfolioData;
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
  onEditPortfolio: () => void;
}

export function ResumeModal({
  data,
  isOpen,
  onClose,
  onDownloadPdf,
  onEditPortfolio,
}: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0D0E12] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08] bg-[#08090C]">
          <div>
            <h2 id="resume-preview-title" className="font-display text-base font-semibold text-white">
              Resume Preview
            </h2>
            <p className="text-xs text-zinc-400">
              Automatically synced with your portfolio sections
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEditPortfolio();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 rounded-lg border border-white/10 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit Details</span>
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Document Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-zinc-950">
          <div className="bg-white text-zinc-900 rounded-xl p-6 sm:p-10 shadow-xl space-y-6">
            {/* Sheet Header */}
            <div className="pb-4 border-b border-zinc-200">
              <h3 className="font-display text-2xl font-bold text-zinc-950">
                {data.profile.name}
              </h3>
              <p className="text-sm font-medium text-blue-700 mt-0.5">{data.profile.role}</p>
              <p className="text-xs text-zinc-600 mt-2 flex flex-wrap gap-x-3 gap-y-1">
                <span>{data.profile.location}</span>
                {data.contact.email && <span>· {data.contact.email}</span>}
                {data.contact.linkedinUrl && <span>· {data.contact.linkedinUrl}</span>}
                {data.contact.githubUrl && <span>· {data.contact.githubUrl}</span>}
              </p>
            </div>

            {/* Summary */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
                Summary
              </h4>
              <p className="text-sm leading-relaxed text-zinc-700">{data.profile.subheadline}</p>
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-700">
                {data.skills.map((skill) => (
                  <div key={skill.id}>
                    <span className="font-semibold text-zinc-900">{skill.name}</span>
                    {skill.tools.length > 0 ? (
                      <span>: {skill.tools.join(', ')}</span>
                    ) : (
                      skill.levelLabel && <span> — {skill.levelLabel}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Education
              </h4>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-zinc-900">
                      <span>{edu.degree}</span>
                      <span className="text-xs font-medium text-zinc-500">{edu.period}</span>
                    </div>
                    <p className="text-xs text-zinc-600">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Internships */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Internship Experience
              </h4>
              <div className="space-y-3">
                {data.internships.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-zinc-900">
                      <span>
                        {exp.organization ? `${exp.role} — ${exp.organization}` : exp.role}
                      </span>
                      <span className="text-xs font-medium text-zinc-500">{exp.period}</span>
                    </div>
                    {exp.summary && (
                      <p className="mt-1 text-xs text-zinc-700 leading-relaxed">{exp.summary}</p>
                    )}
                    {exp.contributions.length > 0 && (
                      <ul className="mt-1 space-y-1 text-xs text-zinc-700 list-disc list-inside">
                        {exp.contributions.map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            {data.projects.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Projects
                </h4>
                <div className="space-y-2.5">
                  {data.projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-zinc-900">
                        <span>{proj.title}</span>
                        <span className="text-xs font-medium text-zinc-500">
                          {proj.stack.join(' · ')}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-700 mt-0.5">{proj.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
