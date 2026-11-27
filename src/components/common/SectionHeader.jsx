export default function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] uppercase ${
          dark ? 'text-white' : 'text-vyora-black'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            dark ? 'text-white/75' : 'text-vyora-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

