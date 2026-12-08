import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { ExternalLinkItem } from '../data/portfolio';

export interface LightboxSlide {
  src: string;
  title: string;
  caption: string;
  meta?: string;
  links?: ExternalLinkItem[];
}

interface CinemaLightboxProps {
  slides: LightboxSlide[];
  index: number;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function CinemaLightbox({
  slides,
  index,
  onClose,
  onChangeIndex,
}: CinemaLightboxProps) {
  const current = slides[index];
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % slides.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, slides.length, hasMultiple, onClose, onChangeIndex]);

  if (!current) return null;

  return (
    <div
      className="lightbox-backdrop fixed inset-0 z-50 flex flex-col bg-[#050507]/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b hairline px-4 py-3 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-[#C9A96E] uppercase">
            {current.meta || 'Cinematography Frame'}
          </span>
          {hasMultiple && (
            <span className="font-mono text-xs text-[#96938C]">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-full border hairline px-3 py-1.5 font-mono text-xs text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
          aria-label="Close lightbox"
        >
          <span>CLOSE</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main Frame */}
      <div className="relative flex flex-1 items-center justify-center px-4 py-6 sm:px-14">
        {hasMultiple && (
          <button
            onClick={() => onChangeIndex((index - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border hairline bg-[#111115]/90 p-2.5 text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E] sm:left-6"
            aria-label="Previous frame"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          key={current.src}
          src={current.src}
          alt={current.caption}
          className="lightbox-panel max-h-[72vh] max-w-full rounded-sm border hairline object-contain shadow-2xl"
        />

        {hasMultiple && (
          <button
            onClick={() => onChangeIndex((index + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border hairline bg-[#111115]/90 p-2.5 text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E] sm:right-6"
            aria-label="Next frame"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption & Links */}
      <div className="border-t hairline bg-[#0B0B0E] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-serif text-xl text-[#F2EFE9]">{current.title}</h3>
            <p className="mt-0.5 text-sm text-[#96938C]">{current.caption}</p>
          </div>
          {current.links && current.links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {current.links.map((lk) => (
                <a
                  key={lk.url}
                  href={lk.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border hairline px-3 py-1.5 font-mono text-xs text-[#F2EFE9] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                >
                  <span>{lk.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
