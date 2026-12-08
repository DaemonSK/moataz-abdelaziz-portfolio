import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Film, Globe, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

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
        <div className="grid gap-10 pb-14 lg:grid-cols-12">
          <Reveal variant="up" className="lg:col-span-6">
            <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
              06 — CONTACT & BOOKING INQUIRIES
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
          </Reveal>

          {/* Direct Booking & Production Overview */}
          <Reveal variant="up" delay={100} className="lg:col-span-6">
            <SpotlightCard className="rounded-sm border hairline bg-[#111115] p-6 sm:p-8 hover:border-white/20">
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.name}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-full border border-[#C9A96E]/45 object-cover object-top"
                />
                <div>
                  <p className="font-mono text-xs tracking-widest text-[#C9A96E] uppercase">
                    Production & Representation Profile
                  </p>
                  <p className="mt-1 text-sm text-[#96938C]">
                    Direct booking contact for narrative features, television drama, live broadcast,
                    and commercial campaigns.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t hairline pt-5 text-xs">
                <div className="flex items-start gap-3">
                  <Film className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-[#96938C] uppercase">
                      Available Roles
                    </p>
                    <p className="mt-0.5 text-sm text-[#F2EFE9]">
                      Director of Photography (DP) · Camera Operator · 1st AC / Focus Puller
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-[#96938C] uppercase">
                      Base Location
                    </p>
                    <p className="mt-0.5 text-sm text-[#F2EFE9]">{PROFILE.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-[#96938C] uppercase">
                      Production Markets
                    </p>
                    <p className="mt-0.5 text-sm text-[#F2EFE9]">
                      United States (Open to Relocation) · UAE · Saudi Arabia · Egypt
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t hairline pt-5">
                <a
                  href={`mailto:${PROFILE.email}?subject=Production%20Inquiry%20%E2%80%94%20Moataz%20Abdelaziz`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C9A96E] px-5 py-2.5 font-mono text-xs font-semibold text-[#08080A] uppercase transition hover:bg-[#d8bb83]"
                >
                  <span>Send Direct Inquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border hairline bg-[#08080A] px-4 py-2.5 font-mono text-xs text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@moataz.aziz8</span>
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
        <Reveal variant="line" className="h-px w-full bg-white/10" />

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
