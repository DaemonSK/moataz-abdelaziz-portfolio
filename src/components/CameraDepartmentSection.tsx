import { BadgeCheck, Camera, CheckCircle2, ExternalLink } from 'lucide-react';
import { CAMERA_DEPT_CREDITS, NETFLIX_CREDITS } from '../data/portfolio';
import { LightboxSlide } from './CinemaLightbox';
import { ParallaxFrame } from './ParallaxFrame';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface CameraDepartmentSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

export function CameraDepartmentSection({ onOpenLightbox }: CameraDepartmentSectionProps) {
  const adventurousFive = CAMERA_DEPT_CREDITS[0];
  const remainingCredits = CAMERA_DEPT_CREDITS.slice(1);

  const openCreditProof = (credit: (typeof CAMERA_DEPT_CREDITS)[number]) => {
    const src = credit.creditProofSrc || credit.stillSrc || credit.posterSrc;
    if (!src) return;
    onOpenLightbox(
      [
        {
          src,
          title: `${credit.title} (${credit.year})`,
          caption: credit.creditProofCaption || `${credit.role} — Dir. ${credit.director}`,
          meta: `${credit.role} · Credit Verification`,
          links: credit.links,
        },
      ],
      0
    );
  };

  return (
    <section id="camera-dept" className="border-b hairline bg-[#0B0B0E] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
                03 — CAMERA DEPARTMENT EXPERIENCE
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9] sm:text-5xl">
                1st AC / Focus Puller & Camera Operator
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#96938C]">
              Technical precision on large-scale Netflix Original productions, feature films, and
              prime-time television dramas — with verifiable on-screen broadcast credit grabs.
            </p>
          </div>
        </Reveal>
        <Reveal variant="line" className="h-px w-full bg-white/10" />

        {/* Netflix Originals Highlight */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#C9A96E]">
            <Camera className="h-3.5 w-3.5" />
            <span>2025 NETFLIX ORIGINAL PRODUCTIONS</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {NETFLIX_CREDITS.map((nx, idx) => (
              <Reveal key={nx.id} variant="up" delay={idx * 80} className="h-full">
                <SpotlightCard
                  className="flex h-full flex-col justify-between rounded-sm border border-white/15 bg-gradient-to-br from-[#161316] to-[#111115] p-6 sm:p-7 hover:border-white/25"
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm bg-[#E50914]/15 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#ff6b73] uppercase">
                      Netflix Original
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C9A96E]">
                      <CheckCircle2 className="h-3 w-3 text-[#C9A96E]" />
                      {nx.statusNote}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl text-[#F2EFE9]">{nx.title}</h3>
                  <p className="mt-1 font-mono text-xs text-[#C9A96E]">
                    {nx.role} · {nx.year}
                  </p>
                  <p className="mt-3 text-sm text-[#96938C]">{nx.productionOrNetwork}</p>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t hairline pt-4 font-mono text-[11px] text-[#96938C]">
                  <span>
                    {nx.category} · {nx.location}
                  </span>
                  {nx.links.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm border hairline px-2.5 py-1 text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                    >
                      <span>{lk.label}</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  ))}
                </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Feature Still: The Adventurous Five */}
        {adventurousFive && adventurousFive.stillSrc && (
          <Reveal variant="up" delay={60}>
            <div className="mt-12 grid items-center gap-8 rounded-sm border hairline bg-[#111115] p-6 sm:p-8 lg:grid-cols-12">
            <Reveal variant="curtain" className="lg:col-span-7">
              <button
                onClick={() => openCreditProof(adventurousFive)}
                className="group relative aspect-[2/1] w-full overflow-hidden rounded-sm border hairline bg-[#08080A]"
              >
                <ParallaxFrame strength={12} scale={1.04} className="h-full w-full">
                  <img
                    src={adventurousFive.stillSrc}
                    alt={`${adventurousFive.title} (${adventurousFive.year})`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </ParallaxFrame>
              </button>
            </Reveal>
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] tracking-widest text-[#C9A96E] uppercase">
                {adventurousFive.year} · {adventurousFive.role}
              </span>
              <h3 className="mt-2 font-serif text-3xl text-[#F2EFE9]">
                {adventurousFive.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#96938C]">
                Director: {adventurousFive.director} · {adventurousFive.location}
              </p>
              <p className="mt-3 text-sm text-[#96938C]">
                Period adventure television series based on the classic novels by Mahmoud Salem
                (script by Joseph Fawzy).
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {adventurousFive.links.map((lk) => (
                  <a
                    key={lk.url}
                    href={lk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border hairline bg-[#08080A] px-3.5 py-2 font-mono text-xs text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    <span>{lk.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          </Reveal>
        )}

        {/* Verified Film & Television Grid */}
        <div className="mt-14">
          <Reveal variant="fade">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-serif text-2xl text-[#F2EFE9]">
                Feature Films & Television Drama (2012–2024)
              </h3>
              <span className="hidden font-mono text-xs text-[#96938C] sm:inline">
                Click “Verify Credit” to inspect broadcast end-credit screenshots
              </span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {remainingCredits.map((credit, idx) => (
              <Reveal key={credit.id} variant="up" delay={(idx % 3) * 60} className="h-full">
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col justify-between rounded-sm border hairline bg-[#111115] p-5 hover:border-white/20"
                >
                <div>
                  <div className="flex items-start gap-4">
                    {credit.posterSrc && (
                      <img
                        src={credit.posterSrc}
                        alt={credit.title}
                        loading="lazy"
                        className="h-24 w-16 shrink-0 rounded-sm border hairline object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#C9A96E]">{credit.year}</span>
                        <span className="font-mono text-[10px] text-[#96938C] uppercase">
                          {credit.category}
                        </span>
                      </div>
                      <h4 className="mt-1.5 font-serif text-xl leading-snug text-[#F2EFE9]">
                        {credit.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#F2EFE9]/85">{credit.role}</p>
                      {credit.director && (
                        <p className="mt-1 font-mono text-[11px] text-[#96938C]">
                          Dir. {credit.director}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t hairline pt-3.5">
                  {credit.creditProofSrc && (
                    <button
                      onClick={() => openCreditProof(credit)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9A96E]/40 bg-[#C9A96E]/10 px-2.5 py-1 font-mono text-[11px] text-[#C9A96E] transition hover:bg-[#C9A96E]/20"
                    >
                      <BadgeCheck className="h-3 w-3" />
                      <span>Verify Credit</span>
                    </button>
                  )}
                  {credit.links.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm border hairline px-2.5 py-1 font-mono text-[11px] text-[#96938C] transition hover:border-white/30 hover:text-[#F2EFE9]"
                    >
                      <span>{lk.label}</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  ))}
                </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
