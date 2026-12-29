export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  accent = 'emerald',
  className = '',
}) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto';
  const badgeTone =
    accent === 'coral'
      ? 'bg-brand-coralSoft text-brand-coral border-brand-coral/20'
      : 'bg-brand-emeraldSoft text-brand-emerald border-brand-emerald/20';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border mb-4 ${badgeTone}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              accent === 'coral' ? 'bg-brand-coral' : 'bg-brand-emerald'
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-brand-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
