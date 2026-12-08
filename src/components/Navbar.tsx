import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#work', id: 'work', index: '02', label: 'DP Work' },
  { href: '#camera-dept', id: 'camera-dept', index: '03', label: 'Camera Dept' },
  { href: '#commercials', id: 'commercials', index: '04', label: 'Commercials' },
  { href: '#filmography', id: 'filmography', index: '05', label: 'Filmography' },
  { href: '#contact', id: 'contact', index: '06', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80) {
          setActiveId('contact');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0, 0.15, 0.4],
      }
    );

    const onScrollEdge = () => {
      if (window.scrollY < 160) {
        setActiveId('');
      } else if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80) {
        setActiveId('contact');
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScrollEdge, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollEdge);
    };
  }, []);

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
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-1.5 text-xs tracking-wide transition ${
                  isActive ? 'text-[#F2EFE9]' : 'text-[#96938C] hover:text-[#F2EFE9]'
                }`}
              >
                <span
                  className={`font-mono text-[10px] transition ${
                    isActive ? 'text-[#C9A96E]' : 'text-[#C9A96E]/70 group-hover:text-[#C9A96E]'
                  }`}
                >
                  {item.index}
                </span>
                <span className={isActive ? 'border-b border-[#C9A96E]/70 pb-0.5' : ''}>
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9A96E]/50 bg-[#C9A96E]/10 px-3.5 py-1.5 font-mono text-[11px] text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#08080A]"
          >
            <span>Book / Inquire</span>
            <ArrowUpRight className="h-3 w-3" />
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
          </div>
        </div>
      )}
    </header>
  );
}
