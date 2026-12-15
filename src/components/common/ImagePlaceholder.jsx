/**
 * Renderiza a imagem definitiva quando `src` estiver definido ou um placeholder
 * proporcional indicando o nome esperado do arquivo para inserção futura.
 */
export function ImagePlaceholder({
  src,
  mobileSrc,
  mobileMedia = "(max-width: 767px)",
  alt,
  fileName,
  expectedPath,
  label,
  hint,
  className = "",
  imgClassName = "h-full w-full object-cover",
  loading = "lazy",
  children,
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {mobileSrc ? (
          <picture className="block h-full w-full">
            <source media={mobileMedia} srcSet={mobileSrc} />
            <img
              src={src}
              alt={alt}
              className={imgClassName}
              loading={loading}
            />
          </picture>
        ) : (
          <img src={src} alt={alt} className={imgClassName} loading={loading} />
        )}
        {children}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt || `Espaço reservado para a imagem ${fileName}`}
      className={`relative flex flex-col items-center justify-center overflow-hidden border border-dashed border-brand-hero/30 bg-linear-to-br from-slate-100 via-sky-50/80 to-slate-200/70 p-6 text-center ${className}`}
    >
      <div className="flex max-w-md flex-col items-center gap-2.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-brand-hero shadow-xs ring-1 ring-slate-200/80">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </span>

        {label && (
          <span className="text-sm font-semibold text-ink-title">{label}</span>
        )}

        <code className="rounded-lg bg-white/90 px-3 py-1 font-mono text-xs font-semibold text-brand-hero shadow-2xs ring-1 ring-brand-hero/15">
          {fileName}
        </code>

        {(expectedPath || hint) && (
          <span className="text-xs text-ink-muted">
            {[expectedPath, hint].filter(Boolean).join(" • ")}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
