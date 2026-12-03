import { Download, Github, Linkedin, Mail, SlidersHorizontal } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface FooterProps {
  profile: PortfolioData['profile'];
  contact: PortfolioData['contact'];
  showProjects?: boolean;
  onDownloadResume: () => void;
  onOpenCustomize: () => void;
}

export function Footer({
  profile,
  contact,
  showProjects = false,
  onDownloadResume,
  onOpenCustomize,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050507] py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-white">{profile.name}</p>
            <p className="text-xs text-zinc-500 mt-1">
              © {year} {profile.name} · {profile.role}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
              About
            </a>
            <a href="#skills" className="hover:text-white transition-colors whitespace-nowrap">
              Skills
            </a>
            {showProjects && (
              <a href="#projects" className="hover:text-white transition-colors whitespace-nowrap">
                Projects
              </a>
            )}
            <a href="#experience" className="hover:text-white transition-colors whitespace-nowrap">
              Experience
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            {contact.githubUrl && (
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/25 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {contact.linkedinUrl && (
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/25 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/25 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}

            <button
              type="button"
              onClick={onOpenCustomize}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 rounded-lg border border-white/10 hover:text-white hover:border-white/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit Content</span>
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
