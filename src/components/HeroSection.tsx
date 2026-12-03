import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, FileText, SlidersHorizontal, Cpu } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  profile: PortfolioData['profile'];
  hasProjects?: boolean;
  onOpenResumePreview: () => void;
  onOpenCustomize: () => void;
}

export function HeroSection({
  profile,
  hasProjects = false,
  onOpenResumePreview,
  onOpenCustomize,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
      {/* Controlled atmospheric blue-purple gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[960px] h-[480px] rounded-full bg-gradient-to-r from-blue-600/18 via-indigo-600/14 to-purple-600/18 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-blue-400 mb-4">
              {profile.kicker}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white [text-wrap:balance] mb-4">
              {profile.name}
            </h1>

            <p className="font-display text-xl sm:text-2xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 [text-wrap:balance] mb-6">
              {profile.headline}
            </p>

            <p className="text-base sm:text-[17px] leading-[1.65] text-zinc-400 max-w-2xl mb-8">
              {profile.subheadline}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={hasProjects ? '#projects' : '#skills'}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-150 shadow-md shadow-blue-950/40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>{hasProjects ? 'Explore Projects' : 'View Skills'}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-zinc-200 rounded-lg bg-[#0D0E12] border border-white/10 hover:border-blue-500/40 hover:text-white transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <FileText className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomize}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-zinc-400 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <SlidersHorizontal className="w-4 h-4 text-purple-400" aria-hidden="true" />
                <span>Customize Portfolio</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Visual Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[280px] lg:h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0D0E12] shadow-2xl shadow-black/60">
              {!imageError && profile.heroImage ? (
                <img
                  src={profile.heroImage}
                  alt={profile.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                />
              ) : (
                <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B0F1A] via-[#0D0E12] to-[#130D1F]">
                  <Cpu className="w-12 h-12 text-blue-400/80 mb-3" aria-hidden="true" />
                  <span className="font-display text-sm font-medium text-zinc-300">
                    {profile.name}
                  </span>
                  <span className="text-xs text-zinc-500 mt-1">{profile.focusArea}</span>
                </div>
              )}

              {/* Subtle gradient scrim for visual integration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-zinc-300">
                <span>{profile.role}</span>
                <span aria-hidden="true" className="text-zinc-500">
                  ·
                </span>
                <span className="text-zinc-400">{profile.location}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-white/[0.08]">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Focus Area</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-100">{profile.focusArea}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Core Stack</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-100">{profile.coreStack}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Academic Track</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-100">
              {profile.educationSummary}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Status</p>
            <p className="text-sm sm:text-base font-semibold text-blue-400">
              {profile.availability}
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-16 border-y border-white/[0.06] bg-[#08090C]/70 py-3 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee text-xs font-medium tracking-wider text-zinc-500">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>python engineering</span>
              <span className="text-blue-500/70">·</span>
              <span>machine learning pipelines</span>
              <span className="text-purple-500/70">·</span>
              <span>artificial intelligence</span>
              <span className="text-blue-500/70">·</span>
              <span>semantic html5 &amp; css3</span>
              <span className="text-purple-500/70">·</span>
              <span>interactive javascript</span>
              <span className="text-blue-500/70">·</span>
              <span>computer vision &amp; nlp</span>
              <span className="text-purple-500/70">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
