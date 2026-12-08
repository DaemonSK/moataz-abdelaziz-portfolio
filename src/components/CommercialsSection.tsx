import { ExternalLink } from 'lucide-react';
import { COMMERCIAL_CAMPAIGNS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function CommercialsSection() {
  const uae2025 = COMMERCIAL_CAMPAIGNS.filter((c) => c.year === '2025');
  const uae2024 = COMMERCIAL_CAMPAIGNS.filter((c) => c.year === '2024');
  const archiveEgypt = COMMERCIAL_CAMPAIGNS.filter((c) => c.year === 'Archive');

  return (
    <section id="commercials" className="border-b hairline bg-[#08080A] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
                04 — COMMERCIAL & BRANDED CAMPAIGNS
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9] sm:text-5xl">
                Regional & Global Brand Work
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#96938C]">
              High-pace agency campaigns and government documentaries across Dubai and Abu Dhabi for
              M+C Saatchi Middle East, Social Eyez, ICP UAE, and global consumer brands.
            </p>
          </div>
        </Reveal>
        <Reveal variant="line" className="h-px w-full bg-white/10" />

        {/* 2025 UAE Focus Puller Commercials */}
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-serif text-2xl text-[#F2EFE9]">
              2025 Commercial Campaigns · United Arab Emirates
            </h3>
            <span className="font-mono text-xs text-[#C9A96E]">Role: Focus Puller (1st AC)</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {uae2025.map((c, idx) => (
              <Reveal key={c.id} variant="up" delay={(idx % 3) * 55} className="h-full">
                <SpotlightCard
                  className="h-full rounded-sm border hairline bg-[#111115] p-4 hover:border-white/20"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium text-[#F2EFE9]">{c.brandOrProject}</h4>
                    <span className="shrink-0 font-mono text-[10px] text-[#96938C]">{c.year}</span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-[#C9A96E]/90">{c.clientOrAgency}</p>
                  <p className="mt-2 font-mono text-[11px] text-[#96938C]">
                    {c.role} · {c.location}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 2024 UAE Documentary & Archive TVCs */}
        <Reveal variant="up" delay={60}>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-serif text-2xl text-[#F2EFE9]">
              2024 UAE Institutional & Cultural Documentaries
            </h3>
            <div className="space-y-3">
              {uae2024.map((c) => (
                <SpotlightCard key={c.id} className="rounded-sm border hairline bg-[#111115] p-5 hover:border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C9A96E]">{c.role}</span>
                    <span className="font-mono text-[11px] text-[#96938C]">{c.location}</span>
                  </div>
                  <h4 className="mt-2 font-serif text-xl text-[#F2EFE9]">{c.brandOrProject}</h4>
                  <p className="mt-1 text-xs text-[#96938C]">{c.clientOrAgency}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-2xl text-[#F2EFE9]">
              Selected Regional TV & Social Commercial Spots
            </h3>
            <div className="space-y-3">
              {archiveEgypt.map((c) => (
                <SpotlightCard key={c.id} className="rounded-sm border hairline bg-[#111115] p-5 hover:border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C9A96E]">{c.role}</span>
                    <span className="font-mono text-[11px] text-[#96938C]">{c.location}</span>
                  </div>
                  <h4 className="mt-2 font-serif text-xl text-[#F2EFE9]">{c.brandOrProject}</h4>
                  {c.links && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {c.links.map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-sm border hairline px-2.5 py-1 font-mono text-[11px] text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                        >
                          <span>{lk.label}</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
