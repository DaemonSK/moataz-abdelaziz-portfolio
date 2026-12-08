import { useEffect, useState } from 'react';
import { ArrowDownRight, Film, Mail, MapPin } from 'lucide-react';
import { HERO_FRAMES, PROFILE } from '../data/portfolio';
import { CountUp } from './CountUp';
import { ParallaxFrame } from './ParallaxFrame';
import { Reveal } from './Reveal';

export function Hero() {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const current = HERO_FRAMES[frameIdx];

  return (
    <section id="top" className="relative overflow-hidden border-b hairline bg-[#08080A]">
      {/* Subtle Ambient Tungsten Glow */}
      <div
        className="ambient-glow pointer-events-none absolute -right-24 top-8 h-[440px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.12)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
        <Reveal variant="fade">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">01 — COVER</span>
              <span className="h-px w-8 bg-white/15" />
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#96938C]">
                <MapPin className="h-3 w-3 text-[#C9A96E]" />
                {PROFILE.location} · {PROFILE.availability}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {HERO_FRAMES.map((frame, i) => (
                <button
                  key={frame.src}
                  onClick={() => setFrameIdx(i)}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                    i === frameIdx ? 'w-9 bg-white/20' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Show cover frame ${i + 1}: ${frame.project}`}
                >
                  {i === frameIdx && (
                    <span
                      key={frameIdx}
                      className="hero-reel-fill absolute inset-0 rounded-full bg-[#C9A96E]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Main Hero Split Layout */}
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="animate-fade-slow font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
              Director of Photography · 1st AC · Camera Operator
            </p>
            <h1 className="mt-4 font-serif text-5xl font-light leading-[0.98] tracking-tight text-[#F2EFE9] sm:text-7xl">
              <span className="mask-line-outer">
                <span className="mask-line-inner" style={{ animationDelay: '70ms' }}>
                  Moataz
                </span>
              </span>
              <span className="mask-line-outer">
                <span className="mask-line-inner" style={{ animationDelay: '170ms' }}>
                  Abdelaziz
                </span>
              </span>
            </h1>
            <p
              className="animate-fade-slow mt-6 max-w-md text-sm leading-relaxed text-[#96938C] sm:text-base"
              style={{ animationDelay: '240ms' }}
            >
              {PROFILE.bioParagraphs[0]}
            </p>

            <div
              className="animate-fade-slow mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: '320ms' }}
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-sm bg-[#F2EFE9] px-5 py-2.5 text-xs font-medium tracking-wider text-[#08080A] uppercase transition hover:bg-[#C9A96E]"
              >
                <span>Explore DP Work</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#filmography"
                className="inline-flex items-center gap-2 rounded-sm border hairline bg-[#111115] px-4 py-2.5 font-mono text-xs text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                <Film className="h-3.5 w-3.5" />
                <span>Complete Filmography</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm border hairline px-4 py-2.5 font-mono text-xs text-[#96938C] transition hover:border-[#C9A96E] hover:text-[#F2EFE9]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          <Reveal variant="curtain" delay={140} className="lg:col-span-7">
            <div className="relative aspect-video w-full overflow-hidden rounded-sm border hairline bg-[#111115] shadow-2xl">
              <ParallaxFrame strength={14} className="h-full w-full">
                {HERO_FRAMES.map((frame, i) => (
                  <img
                    key={frame.src}
                    src={frame.src}
                    alt={`${frame.project} (${frame.year}) — ${frame.role}`}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                      i === frameIdx ? 'hero-frame-active opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </ParallaxFrame>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4 sm:p-6">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C9A96E] uppercase">
                    {current.role} · {current.year}
                  </span>
                  <p className="mt-0.5 font-serif text-xl text-[#F2EFE9] sm:text-2xl">
                    {current.project}
                  </p>
                </div>
                <span className="hidden font-mono text-[11px] text-[#96938C] sm:inline">
                  FRAME {String(frameIdx + 1).padStart(2, '0')} / {String(HERO_FRAMES.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Verified Highlights Strip */}
        <Reveal variant="up" delay={180}>
          <div className="mt-12 grid grid-cols-2 gap-4 border-t hairline pt-8 sm:grid-cols-4">
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">
                <CountUp target={18} suffix="+" />
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[#96938C] uppercase">
                Years On Set (UAE · KSA · Egypt)
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">
                <CountUp target={5} suffix=" DP Credits" />
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[#96938C] uppercase">
                2026 Abu Dhabi & Dubai Slate
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">
                <CountUp target={2} suffix=" Netflix" />
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[#96938C] uppercase">
                Original Productions (2025 1st AC)
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">RGU Nominee</p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[#96938C] uppercase">
                Belmont Filmhouse, Scotland
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
