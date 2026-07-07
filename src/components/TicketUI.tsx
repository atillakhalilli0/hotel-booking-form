import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

export const FontStyles: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');
    :root{
      --ink:#16233F; --ink-soft:#2C3B5C; --parchment:#F6F1E4; --paper:#FFFDF7;
      --coral:#E1613D; --brass:#AD8A46; --pine:#3E6659; --muted:#6B6459;
    }
    .font-display{ font-family:'Fraunces',serif; }
    .font-body{ font-family:'IBM Plex Sans',sans-serif; }
    .font-mono{ font-family:'IBM Plex Mono',monospace; }
  `}</style>
);

export const Perforation: React.FC<{ notchColor?: string; className?: string }> = ({
  notchColor = 'var(--parchment)',
  className = '',
}) => (
  <div className={`relative h-0 ${className}`}>
    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full" style={{ backgroundColor: notchColor }} />
    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full" style={{ backgroundColor: notchColor }} />
    <div className="w-full border-t-2 border-dashed" style={{ borderColor: 'var(--brass)', opacity: 0.5 }} />
  </div>
);

export const CornerMarks: React.FC<{ color?: string }> = ({ color = 'var(--brass)' }) => (
  <>
    <span className="pointer-events-none absolute left-3 top-3 w-4 h-4 border-l-2 border-t-2" style={{ borderColor: color, opacity: 0.6 }} />
    <span className="pointer-events-none absolute right-3 top-3 w-4 h-4 border-r-2 border-t-2" style={{ borderColor: color, opacity: 0.6 }} />
    <span className="pointer-events-none absolute left-3 bottom-3 w-4 h-4 border-l-2 border-b-2" style={{ borderColor: color, opacity: 0.6 }} />
    <span className="pointer-events-none absolute right-3 bottom-3 w-4 h-4 border-r-2 border-b-2" style={{ borderColor: color, opacity: 0.6 }} />
  </>
);

export const StampBadge: React.FC<{ text?: string; color?: string; className?: string }> = ({
  text = 'CONFIRMED',
  color = 'var(--pine)',
  className = '',
}) => (
  <div
    className={`inline-flex items-center justify-center rounded-full border-4 border-double px-5 py-3 -rotate-[9deg] select-none ${className}`}
    style={{ borderColor: color, color, mixBlendMode: 'multiply' }}
  >
    <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.25em]">{text}</span>
  </div>
);

export const IconCompass: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  style,
  ...props
}) => (
  <svg
  viewBox="0 0 24 24"
  fill="none"
  className={className}
  style={style}
  {...props}
>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    <path d="M15 9l-2.2 5.4L9 16.5l2.2-5.4L15 9z" fill="currentColor" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  style,
  ...props
}) => (
  <svg
  viewBox="0 0 20 20"
  fill="currentColor"
  className={className}
  style={style}
  {...props}
>
    <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
  </svg>
);

export const IconChevron: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  style,
  ...props
}) => (
  <svg
  viewBox="0 0 20 20"
  fill="none"
  className={className}
  style={style}
  {...props}
>
    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconBed: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  style,
  ...props
}) => (
  <svg
  viewBox="0 0 24 24"
  fill="none"
  className={className}
  style={style}
  {...props}
>
    <path d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 18v2M21 18v2M3 13V8h8v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="6.5" cy="10" r="1.2" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const IconUtensils: React.FC<IconProps & { half?: boolean }> = ({
  className = 'w-6 h-6',
  style,
  half,
  ...props
}) => (
  <svg
  viewBox="0 0 24 24"
  fill="none"
  className={className}
  style={style}
  {...props}
>
    <path d="M7 2v8M5 2v5a2 2 0 002 2 2 2 0 002-2V2M7 12v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    {!half && <path d="M17 2c-1.5 1.5-2 3-2 5s.5 3.5 2 5v10M17 2v20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
    {half && <circle cx="17" cy="15" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />}
  </svg>
);

export const IconMoon: React.FC<IconProps> = ({
  className = 'w-6 h-6',
  style,
  ...props
}) => (
  <svg
  viewBox="0 0 24 24"
  fill="none"
  className={className}
  style={style}
  {...props}
>
    <path d="M20 14.5A8 8 0 1110 3a6.5 6.5 0 0010 11.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const IconPrint: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  style,
  ...props
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} style={style} {...props}>
    <path d="M6 9V3h12v6M6 18H4a1 1 0 01-1-1v-6a1 1 0 011-1h16a1 1 0 011 1v6a1 1 0 01-1 1h-2M6 14h12v7H6v-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconArrowLeft: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  style,
  ...props
}) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} style={style} {...props}>
    <path d="M12 15l-5-5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconSparkle: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  style,
  ...props
}) => (
  <svg viewBox="0 0 20 20" fill="currentColor" className={className} style={style} {...props}>
    <path d="M10 2l1.4 5.1L16.5 8l-5.1 1.4L10 14.5 8.6 9.4 3.5 8l5.1-1.4L10 2z" />
  </svg>
);