import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE, SITE_META } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#work', index: '02', label: 'DP Work' },
  { href: '#camera-dept', index: '03', label: 'Camera Dept' },
  { href: '#commercials', index: '04', label: 'Commercials' },
  { href: '#filmography', index: '05', label: 'Filmography' },
  { href: '#contact', index: '06', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b hairline bg-[#08080A]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-3">
          <span className="font-serif text-xl tracking-[0.14em] text-[#F2EFE9] uppercase transition group-hover:text-[#C9A96E]">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#96938C] uppercase lg:inline">
            Cinematographer · DP
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 text-xs tracking-wide text-[#96938C] transition hover:text-[#F2EFE9]"
            >
              <span className="font-mono text-[10px] text-[#C9A96E]/80 group-hover:text-[#C9A96E]">
                {item.index}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE_META.atsResumePdfUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-sm border hairline px-3 py-1.5 font-mono text-[11px] text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
          >
            <Download className="h-3 w-3" />
            <span>US CV</span>
          </a>
          <a
            href={SITE_META.portfolioPdfUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#C9A96E] px-3 py-1.5 font-mono text-[11px] font-medium text-[#08080A] transition hover:bg-[#d8bb83]"
          >
            <Download className="h-3 w-3" />
            <span>Portfolio PDF</span>
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-sm border hairline p-2 text-[#F2EFE9] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t hairline bg-[#0D0D11] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-1 text-sm text-[#F2EFE9]"
              >
                <span className="font-mono text-xs text-[#C9A96E]">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t hairline pt-3">
              <a
                href={SITE_META.atsResumePdfUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-sm border hairline px-3 py-1.5 font-mono text-xs text-[#F2EFE9]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>US CV (PDF)</span>
              </a>
              <a
                href={SITE_META.portfolioPdfUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#C9A96E] px-3 py-1.5 font-mono text-xs font-medium text-[#08080A]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Portfolio PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
