import { Cpu, GraduationCap, Languages, Wrench } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function TechnicalAndAbout() {
  return (
    <section className="border-b hairline bg-[#08080A] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Bio & Education */}
          <Reveal variant="up" className="lg:col-span-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
                  PROFILE · EDUCATION · WORKFLOWS
                </span>
                <h2 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9]">
                  Background & Craft
                </h2>
              </div>

              <Reveal variant="curtain" delay={80} className="shrink-0">
                <figure className="overflow-hidden rounded-sm border border-[#C9A96E]/35 bg-[#111115] p-1">
                  <img
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.name} — Director of Photography`}
                    loading="lazy"
                    className="curtain-media h-28 w-28 object-cover object-top sm:h-32 sm:w-32"
                  />
                </figure>
              </Reveal>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#96938C]">
              {PROFILE.bioParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <SpotlightCard className="rounded-sm border hairline bg-[#111115] p-5 hover:border-white/20">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C9A96E]">
                  <GraduationCap className="h-4 w-4" />
                  <span>EDUCATION</span>
                </div>
                <p className="mt-3 text-sm font-medium text-[#F2EFE9]">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-1 text-xs text-[#96938C]">{PROFILE.education.institution}</p>
                <p className="mt-2 font-mono text-[11px] text-[#C9A96E]">
                  Graduated: {PROFILE.education.graduated}
                </p>
              </SpotlightCard>

              <SpotlightCard className="rounded-sm border hairline bg-[#111115] p-5 hover:border-white/20">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C9A96E]">
                  <Languages className="h-4 w-4" />
                  <span>LANGUAGES</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs">
                  {PROFILE.languages.map((lang) => (
                    <li key={lang.name} className="flex flex-col">
                      <span className="font-medium text-[#F2EFE9]">{lang.name}</span>
                      <span className="text-[#96938C]">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>
          </Reveal>

          {/* Camera Systems, Competencies & AI Pre-Vis */}
          <Reveal variant="up" delay={90} className="space-y-6 lg:col-span-6">
            <SpotlightCard className="rounded-sm border hairline bg-[#111115] p-6 hover:border-white/20">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C9A96E]">
                <Wrench className="h-4 w-4" />
                <span>CAMERA SYSTEMS & PRODUCTION ECOSYSTEMS</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {PROFILE.cameraSystems.map((cam) => (
                  <div key={cam.brand} className="rounded-sm border hairline bg-[#08080A] px-3.5 py-3 transition hover:border-[#C9A96E]/40">
                    <p className="font-mono text-sm font-medium text-[#F2EFE9]">{cam.brand}</p>
                    <p className="mt-0.5 text-[11px] text-[#96938C]">{cam.note}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-sm border hairline bg-[#111115] p-6 hover:border-white/20">
              <p className="font-mono text-xs tracking-widest text-[#C9A96E] uppercase">
                Core Competencies
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.competencies.map((comp) => (
                  <span
                    key={comp}
                    className="rounded-sm border hairline bg-[#08080A] px-3 py-1.5 text-xs text-[#F2EFE9]/90"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-sm border hairline bg-[#111115] p-6 hover:border-white/20">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C9A96E]">
                <Cpu className="h-4 w-4" />
                <span>AI & GENERATIVE PRE-VISUALIZATION WORKFLOWS</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#96938C]">
                {PROFILE.aiPrevis.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-[#F2EFE9]/85">
                {[
                  ...PROFILE.aiPrevis.videoTools,
                  ...PROFILE.aiPrevis.imageTools,
                  ...PROFILE.aiPrevis.researchTools,
                ].map((tool) => (
                  <span key={tool} className="rounded-sm border hairline bg-[#08080A] px-2.5 py-1">
                    {tool}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
