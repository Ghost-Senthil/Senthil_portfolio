import { motion } from 'motion/react';
import { PortfolioData } from '../data/portfolioData';

interface AboutSectionProps {
  about: PortfolioData['about'];
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left Column: Section Heading & Structured Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p
              className={`text-xs font-medium text-blue-400 ${
                about.heading ? 'mb-2.5' : 'mb-6'
              }`}
            >
              About Me
            </p>
            {about.heading && (
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance] mb-8">
                {about.heading}
              </h2>
            )}

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {about.highlights.map((item) => (
                <div key={item.label} className="py-4 flex flex-col gap-1">
                  <span className="text-xs font-medium text-zinc-500">{item.label}</span>
                  <span className="text-sm font-medium text-zinc-200">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-6 lg:pt-8"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] lg:text-[14px] leading-[1.7] text-zinc-300"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
