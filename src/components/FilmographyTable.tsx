import { useMemo, useState } from 'react';
import { BadgeCheck, ExternalLink, Search } from 'lucide-react';
import {
  COMPLETE_FILMOGRAPHY,
  CreditRoleCategory,
  FilmographyRow,
} from '../data/portfolio';
import { LightboxSlide } from './CinemaLightbox';
import { Reveal } from './Reveal';

interface FilmographyTableProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

const ROLE_FILTERS: ('All' | CreditRoleCategory)[] = [
  'All',
  'Director of Photography',
  'Camera Operator',
  '1st AC / Focus Puller',
];

export function FilmographyTable({ onOpenLightbox }: FilmographyTableProps) {
  const [roleFilter, setRoleFilter] = useState<'All' | CreditRoleCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPLETE_FILMOGRAPHY.filter((row) => {
      if (roleFilter !== 'All' && row.roleCategory !== roleFilter) return false;
      if (!q) return true;
      return (
        row.title.toLowerCase().includes(q) ||
        row.role.toLowerCase().includes(q) ||
        row.productionOrAgency.toLowerCase().includes(q) ||
        row.location.toLowerCase().includes(q) ||
        row.year.includes(q)
      );
    });
  }, [roleFilter, query]);

  const openProof = (row: FilmographyRow) => {
    if (!row.creditProofSrc) return;
    onOpenLightbox(
      [
        {
          src: row.creditProofSrc,
          title: `${row.title} (${row.year})`,
          caption: `${row.role} — ${row.productionOrAgency}`,
          meta: 'On-Screen Credit Verification',
          links: row.links,
        },
      ],
      0
    );
  };

  return (
    <section id="filmography" className="border-b hairline bg-[#0B0B0E] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#C9A96E]">
                05 — COMPLETE FILMOGRAPHY & CREDIT INDEX
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light text-[#F2EFE9] sm:text-5xl">
                Verified Production History
              </h2>
            </div>
            <p className="font-mono text-xs text-[#96938C]">
              Showing {filtered.length} of {COMPLETE_FILMOGRAPHY.length} documented credits (2012–2026)
            </p>
          </div>
        </Reveal>
        <Reveal variant="line" className="h-px w-full bg-white/10" />

        {/* Controls */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition ${
                  roleFilter === role
                    ? 'border-[#C9A96E] bg-[#C9A96E] text-[#08080A] font-medium'
                    : 'hairline bg-[#111115] text-[#96938C] hover:border-white/25 hover:text-[#F2EFE9]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#96938C]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter title, agency, director, year..."
              className="w-full rounded-sm border hairline bg-[#111115] py-2 pl-9 pr-3 text-xs text-[#F2EFE9] placeholder:text-[#96938C]/70 focus:border-[#C9A96E] focus:outline-none"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <Reveal variant="fade" delay={80}>
          <div className="mt-6 overflow-x-auto rounded-sm border hairline bg-[#111115]">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b hairline bg-[#0E0E12] font-mono text-[10px] tracking-widest text-[#96938C] uppercase">
                <th className="px-4 py-3.5">Year</th>
                <th className="px-4 py-3.5">Production / Campaign</th>
                <th className="px-4 py-3.5">Credited Role</th>
                <th className="px-4 py-3.5">Production / Agency / Director</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5 text-right">Links / Proof</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-xs">
              {filtered.map((row, idx) => (
                <tr
                  key={`${roleFilter}-${row.id}`}
                  className="row-fade transition hover:bg-white/[0.02]"
                  style={{ animationDelay: `${Math.min(idx * 16, 200)}ms` }}
                >
                  <td className="px-4 py-3.5 font-mono text-[#C9A96E]">{row.year}</td>
                  <td className="px-4 py-3.5">
                    <span className="font-medium text-[#F2EFE9]">{row.title}</span>
                    {row.highlight && (
                      <span className="ml-2 inline-block rounded-sm border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#C9A96E] uppercase">
                        {row.highlight}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-[#F2EFE9]/90">{row.role}</td>
                  <td className="px-4 py-3.5 text-[#96938C]">{row.productionOrAgency}</td>
                  <td className="px-4 py-3.5 font-mono text-[11px] text-[#96938C]">
                    {row.location.replace('United Arab Emirates', 'UAE')}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex flex-wrap justify-end gap-1.5">
                      {row.creditProofSrc && (
                        <button
                          onClick={() => openProof(row)}
                          className="inline-flex items-center gap-1 rounded-sm border border-[#C9A96E]/40 px-2 py-0.5 font-mono text-[10px] text-[#C9A96E] hover:bg-[#C9A96E]/15"
                        >
                          <BadgeCheck className="h-3 w-3" />
                          <span>Credit</span>
                        </button>
                      )}
                      {row.links.slice(0, 1).map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-sm border hairline px-2 py-0.5 font-mono text-[10px] text-[#96938C] hover:border-white/30 hover:text-[#F2EFE9]"
                        >
                          <span>Link</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center font-mono text-xs text-[#96938C]">
                    No matching credits for this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
