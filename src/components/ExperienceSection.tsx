import { motion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EducationItem, InternshipItem } from '../data/portfolioData';

interface ExperienceSectionProps {
  education: EducationItem[];
  internships: InternshipItem[];
}

export function ExperienceSection({ education, internships }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <p className="text-xs font-medium text-purple-400 mb-2.5">Background &amp; Training</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            Education &amp; Internship Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 pb-4 mb-8 border-b border-white/[0.08]">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl bg-[#0D0E12] border border-white/[0.08] p-6 hover:border-blue-500/35 transition-colors duration-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 mb-3">
                    <span className="font-mono tabular-nums text-blue-400">
                      0{idx + 1}. {edu.period}
                    </span>
                    <span>{edu.status}</span>
                  </div>

                  <h4 className="font-display text-lg font-semibold text-white mb-1.5">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-medium text-zinc-300 mb-1">{edu.institution}</p>
                  {edu.location && (
                    <p className="text-sm text-zinc-400">{edu.location}</p>
                  )}

                  {edu.highlights.length > 0 && (
                    <ul className="space-y-2 mt-4 mb-5">
                      {edu.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="text-sm leading-relaxed text-zinc-300">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {edu.coursework.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-white/[0.06]">
                      <p className="text-xs font-medium text-zinc-500 mb-1.5">Key Coursework</p>
                      <p className="text-xs leading-relaxed text-zinc-300">
                        {edu.coursework.join(' · ')}
                      </p>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>

          {/* Internship Experience Column */}
          <div>
            <div className="flex items-center gap-3 pb-4 mb-8 border-b border-white/[0.08]">
              <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                Internship Experience
              </h3>
            </div>

            <div className="space-y-6">
              {internships.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl bg-[#0D0E12] border border-white/[0.08] p-6 hover:border-purple-500/35 transition-colors duration-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 mb-3">
                    <span className="font-mono tabular-nums text-purple-400">
                      0{idx + 1}. {exp.period}
                    </span>
                    <span>{exp.mode}</span>
                  </div>

                  <h4 className="font-display text-lg font-semibold text-white mb-2">
                    {exp.role}
                  </h4>

                  {(exp.organization || exp.location) && (
                    <p className="text-sm text-zinc-400 mb-3">
                      {[exp.organization, exp.location].filter(Boolean).join(' · ')}
                    </p>
                  )}

                  {exp.summary && (
                    <p className="text-sm leading-relaxed text-zinc-300">{exp.summary}</p>
                  )}

                  {exp.contributions.length > 0 && (
                    <ul className="space-y-2 mt-4 mb-5">
                      {exp.contributions.map((item, cIdx) => (
                        <li key={cIdx} className="text-sm leading-relaxed text-zinc-400 flex gap-2.5">
                          <span aria-hidden="true" className="text-purple-400 select-none">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.technologies.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-white/[0.06]">
                      <p className="text-xs font-medium text-zinc-500 mb-1.5">Tools Applied</p>
                      <p className="text-xs leading-relaxed text-zinc-300">
                        {exp.technologies.join(' · ')}
                      </p>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
