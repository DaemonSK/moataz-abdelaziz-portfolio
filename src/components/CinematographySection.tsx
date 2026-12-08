import { useState } from 'react';
import { Award, Check, Copy, ExternalLink, Film, Maximize2 } from 'lucide-react';
import { DP_2026_SLATE, DP_FEATURED_PROJECTS } from '../data/portfolio';
import { LightboxSlide } from './CinemaLightbox';
import { ParallaxFrame } from './ParallaxFrame';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface CinematographySectionProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

export function CinematographySection({ onOpenLightbox }: CinematographySectionProps) {
  const [copiedPwd, setCopiedPwd] = useState(false);

  const boyAndGirl = DP_FEATURED_PROJECTS[0];
  const diffProp = DP_FEATURED_PROJECTS[1];

  const boyAndGirlSlides: LightboxSlide[] = boyAndGirl.frames.map((f) => ({
    src: f.src,
    title: `${boyAndGirl.title} (${boyAndGirl.year})`,
    caption: f.caption,
    meta: `Director of Photography · Dir. ${boyAndGirl.director}`,
    links: boyAndGirl.links,
  }));

  const handleCopyPassword = (pwd: string) => {
    navigator.clipboard?.writeText(pwd);
    setCopiedPwd(true);
    window.setTimeout(() => setCopiedPwd(false), 2000);
  };

  return (
    <section id="work" className="border-b hairline bg-[#08080A] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
                02 — CINEMATOGRAPHY / DIRECTOR OF PHOTOGRAPHY
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9] sm:text-5xl">
                Selected DP Work
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#96938C]">
              Productions led as Director of Photography — separated clearly from 1st AC and Camera
              Operator credits for transparent US employer evaluation.
            </p>
          </div>
        </Reveal>
        <Reveal variant="line" className="h-px w-full bg-white/10" />

        {/* 2026 UAE Director of Photography Slate */}
        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="rounded-sm border border-[#C9A96E]/40 bg-[#C9A96E]/10 px-2.5 py-1 font-mono text-[11px] text-[#C9A96E]">
                2026 UAE SLATE
              </span>
              <h3 className="font-serif text-2xl text-[#F2EFE9]">
                Institutional, Commercial & Live Broadcast DP Credits
              </h3>
            </div>
            <span className="font-mono text-xs text-[#96938C]">Abu Dhabi & Dubai, UAE</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DP_2026_SLATE.map((item, idx) => (
              <Reveal key={item.id} variant="up" delay={(idx % 3) * 65} className="h-full">
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col justify-between rounded-sm border hairline bg-[#111115] p-6 hover:border-[#C9A96E]/50"
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#C9A96E]">
                      0{idx + 1} · {item.year}
                    </span>
                    <span className="rounded-sm border hairline px-2 py-0.5 font-mono text-[10px] text-[#96938C] uppercase">
                      {item.category}
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-2xl leading-snug text-[#F2EFE9]">
                    {item.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs text-[#C9A96E]/90">
                    {item.clientOrProduction}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#96938C]">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t hairline pt-4 font-mono text-[11px] text-[#96938C]">
                  <span>Role: Director of Photography</span>
                  <span>{item.location.replace('United Arab Emirates', 'UAE')}</span>
                </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Boy and Girl (2021) — 12 Cinematography Frames */}
        <Reveal variant="up" delay={60}>
          <div className="mt-20 border-t hairline pt-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C9A96E]">
                <Film className="h-3.5 w-3.5" />
                <span>{boyAndGirl.year} · MINI-DRAMA</span>
              </div>
              <h3 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9]">
                {boyAndGirl.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#96938C]">
                Role: {boyAndGirl.role} · Dir. {boyAndGirl.director}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#96938C]">{boyAndGirl.summary}</p>
              {boyAndGirl.visualApproach && (
                <div className="mt-5 border-l-2 border-[#C9A96E]/50 pl-4">
                  <p className="font-mono text-[10px] tracking-widest text-[#C9A96E] uppercase">
                    Visual Approach
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#96938C]">
                    {boyAndGirl.visualApproach}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  onClick={() => onOpenLightbox(boyAndGirlSlides, 0)}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#F2EFE9] px-4 py-2 font-mono text-xs font-medium text-[#08080A] transition hover:bg-[#C9A96E]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Open 12-Frame Gallery</span>
                </button>
                {boyAndGirl.links.map((lk) => (
                  <a
                    key={lk.url}
                    href={lk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border hairline px-4 py-2 font-mono text-xs text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    <span>{lk.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {boyAndGirl.frames.slice(0, 3).map((frame, i) => (
                  <Reveal
                    key={frame.src}
                    variant="curtain"
                    delay={i * 75}
                    className={
                      i === 0
                        ? 'col-span-2 aspect-video sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:h-full'
                        : 'aspect-video'
                    }
                  >
                    <button
                      onClick={() => onOpenLightbox(boyAndGirlSlides, i)}
                      className="group relative h-full w-full overflow-hidden rounded-sm border hairline bg-[#111115] text-left"
                    >
                      <img
                        src={frame.src}
                        alt={frame.caption}
                        loading="lazy"
                        className="curtain-media h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/25" />
                      <span className="absolute bottom-2 right-2 translate-y-1 rounded-sm bg-[#08080A]/85 px-2 py-0.5 font-mono text-[10px] text-[#F2EFE9] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        FRAME {String(i + 1).padStart(2, '0')}
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3">
                {boyAndGirl.frames.slice(3, 6).map((frame, i) => (
                  <Reveal key={frame.src} variant="curtain" delay={i * 65} className="aspect-video">
                    <button
                      onClick={() => onOpenLightbox(boyAndGirlSlides, i + 3)}
                      className="group relative h-full w-full overflow-hidden rounded-sm border hairline bg-[#111115] text-left"
                    >
                      <img
                        src={frame.src}
                        alt={frame.caption}
                        loading="lazy"
                        className="curtain-media h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/25" />
                      <span className="absolute bottom-2 right-2 translate-y-1 rounded-sm bg-[#08080A]/85 px-2 py-0.5 font-mono text-[10px] text-[#F2EFE9] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        FRAME {String(i + 4).padStart(2, '0')}
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {boyAndGirl.frames.slice(6).map((frame, i) => (
                  <Reveal key={frame.src} variant="fade" delay={i * 40} className="aspect-video">
                    <button
                      onClick={() => onOpenLightbox(boyAndGirlSlides, i + 6)}
                      className="group relative h-full w-full overflow-hidden rounded-sm border hairline bg-[#111115]"
                    >
                      <img
                        src={frame.src}
                        alt={frame.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Different Proportions (2016) — International Festival Laurels */}
        <Reveal variant="up" delay={60}>
          <div className="mt-20 border-t hairline pt-16">
          <div className="grid items-center gap-8 rounded-sm border hairline bg-[#111115] p-6 sm:p-8 lg:grid-cols-12">
            <Reveal variant="curtain" className="lg:col-span-6">
              <button
                onClick={() =>
                  onOpenLightbox(
                    [
                      {
                        src: diffProp.frames[0].src,
                        title: `${diffProp.title} (${diffProp.year})`,
                        caption: diffProp.frames[0].caption,
                        meta: 'Director of Photography · Co-Director · Co-Producer',
                        links: diffProp.links,
                      },
                    ],
                    0
                  )
                }
                className="group relative aspect-video w-full overflow-hidden rounded-sm border hairline bg-[#08080A]"
              >
                <ParallaxFrame strength={8} scale={1.01} className="h-full w-full">
                  <img
                    src={diffProp.frames[0].src}
                    alt={diffProp.frames[0].caption}
                    loading="lazy"
                    className="h-full w-full object-contain bg-[#08080A] transition duration-500 group-hover:scale-[1.02]"
                  />
                </ParallaxFrame>
              </button>
            </Reveal>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9A96E]/40 bg-[#C9A96E]/10 px-2.5 py-1 font-mono text-[11px] text-[#C9A96E]">
                  <Award className="h-3.5 w-3.5" />
                  <span>INTERNATIONAL FESTIVAL SELECTION</span>
                </span>
                <span className="font-mono text-xs text-[#96938C]">{diffProp.year} · Short Film</span>
              </div>

              <h3 className="mt-4 font-serif text-3xl text-[#F2EFE9] sm:text-4xl">
                {diffProp.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#96938C]">{diffProp.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#96938C]">{diffProp.summary}</p>

              {diffProp.laurels && (
                <ul className="mt-4 space-y-1.5 text-xs text-[#F2EFE9]/90">
                  {diffProp.laurels.map((laurel) => (
                    <li key={laurel} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C9A96E]" />
                      <span>{laurel}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {diffProp.links.map((lk) => (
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
                {diffProp.password && (
                  <button
                    onClick={() => handleCopyPassword(diffProp.password!)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9A96E]/40 bg-[#C9A96E]/10 px-3 py-2 font-mono text-xs text-[#C9A96E] transition hover:bg-[#C9A96E]/20"
                    title="Copy Vimeo screening password"
                  >
                    {copiedPwd ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedPwd ? 'Copied 1425' : `Vimeo Pass: ${diffProp.password}`}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
