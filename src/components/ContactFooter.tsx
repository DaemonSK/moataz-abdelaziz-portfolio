import { useState } from 'react';
import { Check, Copy, Download, FileText, Instagram, Mail, Phone } from 'lucide-react';
import { PROFILE, SITE_META } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="bg-[#060608] pb-14 pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-10 border-b hairline pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
              06 — CONTACT & REPRESENTATION DOCUMENTS
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9] sm:text-5xl">
              Available for US & International Productions
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#96938C]">
              Based in {PROFILE.location}. Available for Director of Photography, Camera Operator,
              and 1st AC engagements across the United States, UAE, Saudi Arabia, and international
              locations.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-[#F2EFE9] transition hover:text-[#C9A96E]"
                >
                  <Mail className="h-4 w-4 text-[#C9A96E]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-sm border hairline px-2.5 py-1 font-mono text-[10px] text-[#96938C] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <div>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-sm text-[#F2EFE9] transition hover:text-[#C9A96E]"
                >
                  <Phone className="h-4 w-4 text-[#C9A96E]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>

              <div>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-[#F2EFE9] transition hover:text-[#C9A96E]"
                >
                  <Instagram className="h-4 w-4 text-[#C9A96E]" />
                  <span>Instagram: {PROFILE.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Direct Document Downloads */}
          <div className="lg:col-span-6">
            <div className="rounded-sm border hairline bg-[#111115] p-6 sm:p-8">
              <p className="font-mono text-xs tracking-widest text-[#C9A96E] uppercase">
                Application & Producer Package
              </p>
              <p className="mt-2 text-sm text-[#96938C]">
                Download Moataz Abdelaziz’s synchronized editorial lookbook and US-standard ATS
                resume directly.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={SITE_META.portfolioPdfUrl}
                  download
                  className="flex items-center justify-between rounded-sm bg-[#C9A96E] px-5 py-3.5 text-[#08080A] transition hover:bg-[#d8bb83]"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase">
                      Editorial Cinematography Portfolio (PDF)
                    </p>
                    <p className="mt-0.5 text-xs opacity-80">
                      14-page widescreen visual deck with clickable verification links
                    </p>
                  </div>
                  <Download className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={SITE_META.atsResumePdfUrl}
                  download
                  className="flex items-center justify-between rounded-sm border hairline bg-[#08080A] px-5 py-3.5 text-[#F2EFE9] transition hover:border-[#C9A96E]"
                >
                  <div>
                    <p className="font-mono text-xs font-medium uppercase">
                      US ATS-Optimized Resume (PDF)
                    </p>
                    <p className="mt-0.5 text-xs text-[#96938C]">
                      2-page US Letter format · Clean single-column parser layout
                    </p>
                  </div>
                  <FileText className="h-4 w-4 shrink-0 text-[#C9A96E]" />
                </a>

                <a
                  href={SITE_META.atsResumeDocxUrl}
                  download
                  className="flex items-center justify-between rounded-sm border hairline bg-[#08080A] px-5 py-3.5 text-[#F2EFE9] transition hover:border-[#C9A96E]"
                >
                  <div>
                    <p className="font-mono text-xs font-medium uppercase">
                      US ATS-Optimized Resume (DOCX)
                    </p>
                    <p className="mt-0.5 text-xs text-[#96938C]">
                      Editable Word document for Workday / Greenhouse / Lever portals
                    </p>
                  </div>
                  <Download className="h-4 w-4 shrink-0 text-[#96938C]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[11px] text-[#96938C] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.arabicCreditName}). All
            production stills & credits belong to their respective productions.
          </p>
          <p>Dubai, UAE · Cinematographer & Director of Photography</p>
        </div>
      </div>
    </footer>
  );
}
