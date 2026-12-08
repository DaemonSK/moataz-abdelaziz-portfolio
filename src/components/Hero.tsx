import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, Film, Mail, MapPin } from 'lucide-react';
import { HERO_FRAMES, PROFILE } from '../data/portfolio';
import { CountUp } from './CountUp';
import { Reveal } from './Reveal';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

interface StageGeometry {
  stageW: number;
  stageH: number;
  slotLeft: number;
  slotTop: number;
  slotW: number;
  slotH: number;
}

export function Hero() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [scrollP, setScrollP] = useState(0);
  const [geom, setGeom] = useState<StageGeometry | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
      : false
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const slotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % HERO_FRAMES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqWidth = window.matchMedia('(min-width: 1024px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsDesktop(mqWidth.matches);
      setReduced(mqMotion.matches);
    };
    sync();
    mqWidth.addEventListener?.('change', sync);
    mqMotion.addEventListener?.('change', sync);
    return () => {
      mqWidth.removeEventListener?.('change', sync);
      mqMotion.removeEventListener?.('change', sync);
    };
  }, []);

  const stickyActive = isDesktop && !reduced;

  useLayoutEffect(() => {
    if (!stickyActive) {
      setGeom(null);
      return;
    }

    const measure = () => {
      const stage = stageRef.current;
      const slot = slotRef.current;
      if (!stage || !slot) return;
      const sr = stage.getBoundingClientRect();
      const tr = slot.getBoundingClientRect();
      if (sr.width <= 0 || tr.width <= 0) return;
      setGeom({
        stageW: sr.width,
        stageH: sr.height,
        slotLeft: tr.left - sr.left,
        slotTop: tr.top - sr.top,
        slotW: tr.width,
        slotH: tr.height,
      });
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) {
      if (stageRef.current) ro.observe(stageRef.current);
      if (slotRef.current) ro.observe(slotRef.current);
    }
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [stickyActive]);

  useEffect(() => {
    if (!stickyActive) {
      setScrollP(1);
      return;
    }

    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const sec = sectionRef.current;
      const stage = stageRef.current;
      if (!sec || !stage) return;
      const rect = sec.getBoundingClientRect();
      const stickyOffset = 57;
      const totalTravel = Math.max(1, rect.height - (window.innerHeight - stickyOffset));
      const traveled = stickyOffset - rect.top;
      const p = clamp01(traveled / totalTravel);
      setScrollP((prev) => (Math.abs(prev - p) > 0.0015 ? p : prev));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [stickyActive]);

  const current = HERO_FRAMES[frameIdx];

  if (!stickyActive) {
    return (
      <section id="top" className="relative overflow-hidden border-b hairline bg-[#08080A]">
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

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
                Director of Photography · 1st AC · Camera Operator
              </p>
              <h1 className="mt-4 font-serif text-5xl font-light leading-[0.98] tracking-tight text-[#F2EFE9] sm:text-7xl">
                Moataz
                <br />
                Abdelaziz
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#96938C] sm:text-base">
                {PROFILE.bioParagraphs[0]}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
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

            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-sm border hairline bg-[#111115] shadow-2xl">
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
                </div>
              </div>
            </div>
          </div>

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
        </div>
      </section>
    );
  }

  // Scroll-driven Sticky Hero Transition progress phases (p in [0, 1])
  const shrinkRaw = clamp01(scrollP / 0.56);
  const shrinkT = 1 - Math.pow(1 - shrinkRaw, 3);
  const openingOpacity = clamp01(1 - scrollP / 0.25);
  const textReveal = clamp01((scrollP - 0.34) / 0.34);
  const barReveal = clamp01((scrollP - 0.38) / 0.3);
  const statsReveal = clamp01((scrollP - 0.56) / 0.3);
  const captionOpacity = clamp01((scrollP - 0.45) / 0.25);

  const stageW = geom?.stageW ?? 1440;
  const stageH = geom?.stageH ?? 840;
  const targetLeft = geom?.slotLeft ?? stageW * 0.43;
  const targetTop = geom?.slotTop ?? stageH * 0.16;
  const targetW = geom?.slotW ?? stageW * 0.51;
  const targetH = geom?.slotH ?? targetW * (9 / 16);

  const curLeft = targetLeft * shrinkT;
  const curTop = targetTop * shrinkT;
  const curW = stageW + (targetW - stageW) * shrinkT;
  const curH = stageH + (targetH - stageH) * shrinkT;
  const curRadius = 4 * shrinkT;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[205vh] border-b hairline bg-[#08080A]"
    >
      <div
        ref={stageRef}
        className="sticky top-[57px] flex h-[calc(100vh-57px)] w-full items-center overflow-hidden"
      >
        {/* Subtle Ambient Tungsten Glow (appears as frame docks) */}
        <div
          className="ambient-glow pointer-events-none absolute -right-24 top-8 h-[440px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.12)_0%,transparent_70%)] blur-3xl"
          style={{ opacity: 0.45 * shrinkT }}
          aria-hidden="true"
        />

        {/* Layer 1: Morphing Cinema Frame (Full-Bleed -> Docked Right Column Slot) */}
        <div
          data-testid="sticky-hero-frame"
          className="pointer-events-none absolute z-10 overflow-hidden bg-[#111115] shadow-2xl will-change-transform"
          style={{
            left: `${curLeft}px`,
            top: `${curTop}px`,
            width: `${curW}px`,
            height: `${curH}px`,
            borderRadius: `${curRadius}px`,
            border: `1px solid rgba(255, 255, 255, ${(0.1 * shrinkT).toFixed(3)})`,
          }}
        >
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
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                openingOpacity > 0.02
                  ? `linear-gradient(to top, rgba(8,8,10,${0.92 - 0.1 * shrinkT}) 0%, rgba(8,8,10,${0.32 * openingOpacity}) 50%, rgba(8,8,10,${0.48 * openingOpacity}) 100%)`
                  : 'linear-gradient(to top, rgba(8,8,10,0.88) 0%, transparent 55%)',
            }}
          />

          {/* Docked Frame Caption */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6"
            style={{ opacity: captionOpacity }}
          >
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#C9A96E] uppercase">
                {current.role} · {current.year}
              </span>
              <p className="mt-0.5 font-serif text-2xl text-[#F2EFE9]">{current.project}</p>
            </div>
            <span className="font-mono text-[11px] text-[#96938C]">
              FRAME {String(frameIdx + 1).padStart(2, '0')} / {String(HERO_FRAMES.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Layer 2: Opening Full-Bleed Cinema Title Card (p: 0 -> 0.25) */}
        <div
          data-testid="hero-opening-overlay"
          className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between px-8 py-10 sm:px-12 sm:py-12"
          style={{
            opacity: openingOpacity,
            transform: `translate3d(0, ${-26 * (1 - openingOpacity)}px, 0)`,
          }}
        >
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
            <span className="font-mono text-xs tracking-[0.25em] text-[#C9A96E] uppercase">
              01 — CINEMATOGRAPHY PORTFOLIO
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-[#EAE6DF]/80 uppercase">
              Dubai, UAE · US & International
            </span>
          </div>

          <div className="mx-auto w-full max-w-7xl">
            <p className="animate-fade-slow font-mono text-xs tracking-[0.24em] text-[#C9A96E] uppercase">
              Director of Photography · 1st AC · Camera Operator
            </p>
            <h1 className="mt-3 font-serif text-6xl font-light leading-[0.94] tracking-tight text-[#F2EFE9] xl:text-8xl">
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
              className="animate-fade-slow mt-4 max-w-xl text-base leading-relaxed text-[#E3DFD7]/90"
              style={{ animationDelay: '250ms' }}
            >
              18+ years of narrative cinema, commercial campaigns, live broadcast, and Netflix
              Original production craft across the UAE, Saudi Arabia, and Egypt.
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/15 pt-5">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#F2EFE9] uppercase">
              <ArrowDown className="scroll-cue h-3.5 w-3.5 text-[#C9A96E]" />
              <span>Scroll to Explore</span>
            </div>
            <span className="font-mono text-xs text-[#EAE6DF]/75">
              {current.project} · {current.year}
            </span>
          </div>
        </div>

        {/* Layer 3: Settled Editorial Identity & Layout Target Slot (p: 0.34 -> 1.0) */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-8">
          <div
            className="mb-7 flex flex-wrap items-center justify-between gap-3"
            style={{
              opacity: barReveal,
              pointerEvents: barReveal > 0.35 ? 'auto' : 'none',
            }}
          >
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

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div
              className="lg:col-span-5"
              style={{
                opacity: textReveal,
                transform: `translate3d(0, ${(1 - textReveal) * 26}px, 0)`,
                pointerEvents: scrollP > 0.4 ? 'auto' : 'none',
              }}
            >
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#C9A96E] uppercase">
                Director of Photography · 1st AC · Camera Operator
              </p>
              <h2 className="mt-4 font-serif text-6xl font-light leading-[0.98] tracking-tight text-[#F2EFE9] xl:text-7xl">
                Moataz
                <br />
                Abdelaziz
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#96938C]">
                {PROFILE.bioParagraphs[0]}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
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

            {/* Invisible Layout Slot for Docked Frame Coordinates */}
            <div className="lg:col-span-7" aria-hidden="true">
              <div ref={slotRef} className="aspect-video w-full" />
            </div>
          </div>

          <div
            className="mt-10 grid grid-cols-4 gap-4 border-t hairline pt-7"
            style={{
              opacity: statsReveal,
              transform: `translate3d(0, ${(1 - statsReveal) * 20}px, 0)`,
              pointerEvents: statsReveal > 0.35 ? 'auto' : 'none',
            }}
          >
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">
                <CountUp target={18} suffix="+" startWhen={scrollP > 0.52} />
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[#96938C] uppercase">
                Years On Set (UAE · KSA · Egypt)
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">
                <CountUp target={5} suffix=" DP Credits" startWhen={scrollP > 0.52} />
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[#96938C] uppercase">
                2026 Abu Dhabi & Dubai Slate
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#F2EFE9]">
                <CountUp target={2} suffix=" Netflix" startWhen={scrollP > 0.52} />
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
        </div>
      </div>
    </section>
  );
}
