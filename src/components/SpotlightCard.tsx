import { MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
}: SpotlightCardProps) {
  const Tag = as;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
