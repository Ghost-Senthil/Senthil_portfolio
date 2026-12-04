import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Clock, Code2, ExternalLink, Layers, Sparkles, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

type ProjectFilter = 'all' | 'ai-ml' | 'web';

function ProjectImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0B1020] via-[#0D0E12] to-[#170E26]">
        <Layers className="w-9 h-9 text-blue-400/80 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-zinc-400 text-center">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const hasPublishedProjects = projects.some((p) => p.status !== 'coming-soon');
  const filteredProjects =
    !hasPublishedProjects || filter === 'all'
      ? projects
      : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-white/[0.06] relative">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 w-[480px] h-[360px] rounded-full bg-purple-600/10 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-blue-400 mb-2.5">Selected Works</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          {hasPublishedProjects && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0D0E12] border border-white/[0.08] self-start md:self-auto"
            >
              {[
                { id: 'all' as const, label: 'All Projects' },
                { id: 'ai-ml' as const, label: 'AI / ML' },
                { id: 'web' as const, label: 'Web Engineering' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    filter === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => {
            const isComingSoon = project.status === 'coming-soon';

            if (isComingSoon) {
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col rounded-2xl bg-[#0D0E12] border border-white/[0.08] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40"
                >
                  {/* Placeholder Visual Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0B1020] via-[#0D0E12] to-[#170E26] border-b border-white/[0.06] flex flex-col items-center justify-center p-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_55%)]"
                    />
                    <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 border border-white/10 flex items-center justify-center text-blue-400 mb-3 group-hover:scale-105 transition-transform duration-200">
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-blue-500/10 border border-blue-500/30 text-blue-300">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>Coming Soon</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono tabular-nums text-blue-400">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>
                      <span className="text-[11px] font-medium text-purple-300">Coming Soon</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-white mb-2.5 group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-zinc-400 mb-5 flex-1">
                      {project.summary}
                    </p>

                    {project.stack.length > 0 && (
                      <div className="text-xs text-zinc-500 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        {project.stack.map((tech, tIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span className="text-zinc-300">{tech}</span>
                            {tIdx < project.stack.length - 1 && (
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-blue-400"
                        />
                        <span>In Development</span>
                      </span>
                      <span className="text-xs font-medium text-zinc-500">Coming Soon</span>
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-2xl bg-[#0D0E12] border border-white/[0.08] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40"
              >
                {/* Media Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#08090C] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-transparent to-transparent opacity-80"
                  />
                </button>

                {/* Card Body */}
                <div className="flex-1 flex flex-col p-6">
                  {/* Clean unboxed metadata */}
                  <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2.5">
                    <span className="font-mono tabular-nums text-blue-400">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white mb-2.5 group-hover:text-blue-300 transition-colors">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400 mb-5 flex-1">
                    {project.summary}
                  </p>

                  {/* Unboxed stack line */}
                  <div className="text-xs text-zinc-500 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {project.stack.map((tech, tIdx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span className="text-zinc-300">{tech}</span>
                        {tIdx < project.stack.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-purple-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Case Study &amp; Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-4">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Repository</span>
                        </a>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0E12] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/70 border border-white/15 text-zinc-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#08090C]">
              <ProjectImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                title={selectedProject.title}
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                  <span className="font-mono tabular-nums text-blue-400">
                    {selectedProject.year}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.categoryLabel}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/[0.08]">
                <div>
                  <h4 className="text-xs font-semibold text-blue-400 mb-1.5">Problem</h4>
                  <p className="text-sm leading-relaxed text-zinc-300">{selectedProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-purple-400 mb-1.5">Approach</h4>
                  <p className="text-sm leading-relaxed text-zinc-300">{selectedProject.approach}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-zinc-200 mb-1.5">Outcome</h4>
                  <p className="text-sm leading-relaxed text-zinc-300">{selectedProject.outcome}</p>
                </div>
              </div>

              {selectedProject.codeSnippet && (
                <div className="pt-2">
                  <h4 className="text-xs font-semibold text-zinc-400 mb-2">
                    Core Implementation Snippet
                  </h4>
                  <pre className="p-4 rounded-xl bg-[#050507] border border-white/[0.08] overflow-x-auto text-xs font-mono leading-relaxed text-blue-200">
                    <code>{selectedProject.codeSnippet}</code>
                  </pre>
                </div>
              )}

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  {selectedProject.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      <span className="text-zinc-200">{tech}</span>
                      {idx < selectedProject.stack.length - 1 && (
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all whitespace-nowrap shrink-0"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Source Code</span>
                    </a>
                  )}

                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-100 rounded-lg border border-white/15 hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
