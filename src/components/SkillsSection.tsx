import { motion } from 'motion/react';
import { FileSpreadsheet, FileText, Presentation, Terminal } from 'lucide-react';
import { SkillItem } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: SkillItem[];
}

function getSkillIcon(id: string) {
  switch (id) {
    case 'python':
      return Terminal;
    case 'ms-word':
      return FileText;
    case 'ms-excel':
      return FileSpreadsheet;
    case 'ms-powerpoint':
      return Presentation;
    default:
      return Terminal;
  }
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const technicalSkills = skills.filter((skill) => skill.category === 'technical');
  const officeSkills = skills.filter((skill) => skill.category === 'office');

  const renderSkillCard = (skill: SkillItem, idx: number, accent: 'blue' | 'purple') => {
    const Icon = getSkillIcon(skill.id);
    const borderHover =
      accent === 'blue' ? 'hover:border-blue-500/40' : 'hover:border-purple-500/40';
    const iconColor =
      accent === 'blue'
        ? 'text-blue-400 group-hover:text-blue-300'
        : 'text-purple-400 group-hover:text-purple-300';

    return (
      <motion.article
        key={skill.id}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.35,
          delay: idx * 0.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`group relative rounded-2xl bg-[#0D0E12] border border-white/[0.08] p-6 transition-all duration-200 hover:-translate-y-0.5 ${borderHover}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-purple-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        />

        <div className="flex items-start justify-between gap-4 mb-4">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 border border-white/[0.08] flex items-center justify-center transition-colors ${iconColor}`}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          {skill.levelLabel && (
            <span className="text-xs font-medium text-zinc-500">{skill.levelLabel}</span>
          )}
        </div>

        <h4 className="font-display text-lg font-semibold text-white mb-2">{skill.name}</h4>

        <p className="text-sm leading-relaxed text-zinc-400">{skill.summary}</p>
      </motion.article>
    );
  };

  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-white/[0.06] relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-medium text-purple-400 mb-2.5">Skills</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            Technical &amp; Office Skills
          </h2>
        </div>

        <div className="space-y-12">
          {/* Technical Skills Category */}
          <div>
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/[0.08]">
              <h3 className="font-display text-lg font-semibold text-white">Technical Skills</h3>
              <span className="text-xs text-zinc-500">Programming Foundation</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {technicalSkills.map((skill, idx) => renderSkillCard(skill, idx, 'blue'))}
            </div>
          </div>

          {/* Microsoft Office Category */}
          <div>
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/[0.08]">
              <h3 className="font-display text-lg font-semibold text-white">Microsoft Office</h3>
              <span className="text-xs text-zinc-500">Productivity Suite</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {officeSkills.map((skill, idx) => renderSkillCard(skill, idx, 'purple'))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
