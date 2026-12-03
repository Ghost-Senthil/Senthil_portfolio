import { useState, FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  Send,
  Settings2,
} from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  contact: PortfolioData['contact'];
  name: string;
  onDownloadResume: () => void;
  onOpenLinksCustomizer: () => void;
}

export function ContactSection({
  contact,
  name,
  onDownloadResume,
  onOpenLinksCustomizer,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!contact.email) {
      onOpenLinksCustomizer();
      return;
    }
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onOpenLinksCustomizer();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormNotice(null);

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice({
        type: 'error',
        text: 'Please complete your name, email address, and message before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormNotice({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (contact.email) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setFormNotice({
        type: 'success',
        text: 'Opening your default mail client with your composed message.',
      });
      return;
    }

    // If public email is not yet configured, copy message cleanly to clipboard so the form still works usefully
    const formattedDraft = `To: ${name}\nFrom: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setFormNotice({
        type: 'success',
        text: 'Message draft copied to clipboard. Add your public email in Customize Portfolio to enable direct mailto launch.',
      });
    } catch {
      setFormNotice({
        type: 'success',
        text: 'Message validated. Add your public email in Customize Portfolio to send directly via mailto.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Subtle bottom gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-gradient-to-r from-blue-600/12 to-purple-600/12 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Links & Social Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-blue-400 mb-2.5">Get in Touch</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance] mb-4">
                {contact.heading}
              </h2>
              <p className="text-base leading-relaxed text-zinc-400">{contact.subheading}</p>
            </div>

            {/* Direct Contact Channels (never fake links!) */}
            <div className="space-y-3">
              {/* Email Channel */}
              <div className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-150">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:text-blue-300 group-hover:border-blue-500/40 transition-colors shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Email</p>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm font-medium text-zinc-100 hover:text-blue-400 transition-colors truncate block"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenLinksCustomizer}
                        className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors cursor-pointer text-left"
                      >
                        Not set yet — Click to add your email
                      </button>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={contact.email ? 'Copy email address' : 'Configure email address'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-blue-400" />
                  ) : contact.email ? (
                    <Copy className="w-4 h-4" />
                  ) : (
                    <Settings2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* LinkedIn Channel */}
              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:text-blue-300 group-hover:border-blue-500/40 transition-colors shrink-0">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">LinkedIn</p>
                      <p className="text-sm font-medium text-zinc-100 group-hover:text-blue-400 transition-colors truncate">
                        {contact.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-zinc-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] hover:border-blue-500/35 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">LinkedIn</p>
                      <button
                        type="button"
                        onClick={onOpenLinksCustomizer}
                        className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors cursor-pointer text-left"
                      >
                        Not set yet — Click to add LinkedIn URL
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenLinksCustomizer}
                    aria-label="Edit LinkedIn URL"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"
                  >
                    <Settings2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* GitHub Channel */}
              {contact.githubUrl ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] hover:border-purple-500/40 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:text-purple-300 group-hover:border-purple-500/40 transition-colors shrink-0">
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">GitHub</p>
                      <p className="text-sm font-medium text-zinc-100 group-hover:text-purple-400 transition-colors truncate">
                        {contact.githubUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-zinc-500 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0D0E12] border border-white/[0.08] hover:border-purple-500/35 transition-colors">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">GitHub</p>
                      <button
                        type="button"
                        onClick={onOpenLinksCustomizer}
                        className="text-sm font-medium text-zinc-400 hover:text-purple-400 transition-colors cursor-pointer text-left"
                      >
                        Not set yet — Click to add GitHub URL
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenLinksCustomizer}
                    aria-label="Edit GitHub URL"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"
                  >
                    <Settings2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Social Media Icon Row & Resume Download */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {contact.githubUrl ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 hover:-translate-y-0.5 transition-all duration-150"
                >
                  <Github className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLinksCustomizer}
                  aria-label="Configure GitHub Profile"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:border-purple-500/50 transition-colors cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                </button>
              )}

              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all duration-150"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLinksCustomizer}
                  aria-label="Configure LinkedIn Profile"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:border-blue-500/50 transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              )}

              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Send Email"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 hover:-translate-y-0.5 transition-all duration-150"
                >
                  <Mail className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLinksCustomizer}
                  aria-label="Configure Email Address"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:border-blue-500/50 transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                </button>
              )}

              {contact.xUrl && (
                <a
                  href={contact.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Website or Social Link"
                  className="w-11 h-11 rounded-lg bg-[#0D0E12] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-purple-500/50 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}

              <button
                type="button"
                onClick={onDownloadResume}
                className="ml-auto inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#0D0E12] border border-white/[0.08] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                <h3 className="font-display text-lg font-semibold text-white">Send a Message</h3>
                <button
                  type="button"
                  onClick={onOpenLinksCustomizer}
                  className="text-xs font-medium text-blue-400 hover:text-purple-300 transition-colors cursor-pointer"
                >
                  Configure Contact Info
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#050507] border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-400 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#050507] border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about an internship, AI/ML project, or collaboration..."
                  className="w-full px-3.5 py-3 rounded-lg bg-[#050507] border border-white/10 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 transition-colors resize-y"
                />
              </div>

              {formNotice && (
                <div
                  role="status"
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                    formNotice.type === 'error'
                      ? 'bg-rose-950/30 border-rose-500/30 text-rose-200'
                      : 'bg-blue-950/30 border-blue-500/30 text-blue-200'
                  }`}
                >
                  {formNotice.text}
                </div>
              )}

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{contact.email ? 'Send via Email' : 'Prepare Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
