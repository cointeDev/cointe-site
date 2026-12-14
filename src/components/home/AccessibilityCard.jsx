import {
  InclusiveBadgeIcon,
  VlibrasHandIcon,
  VlibrasSupportIcon,
} from "../common/Icons";

/**
 * Card lateral informativo de Acessibilidade & VLibras (sem widget externo).
 */
export function AccessibilityCard({
  title,
  description,
  statusLabel,
  guidelinesTitle,
  guidelinesDescription,
}) {
  return (
    <aside
      aria-label={title}
      className="flex w-full shrink-0 flex-col items-center rounded-3xl bg-white p-8 shadow-[-2px_2px_4px_rgba(0,0,0,0.08)] lg:w-[368px]"
    >
      <div className="bg-brand-gradient flex h-20 w-20 shrink-0 items-center justify-center rounded-full shadow-[0_4px_6px_rgba(0,0,0,0.1)]">
        <VlibrasHandIcon />
      </div>

      <div className="mt-6 flex flex-col items-center gap-[6.75px] text-center">
        <h3 className="text-[22px] leading-7 font-semibold tracking-[-0.33px] text-ink-title">
          {title}
        </h3>
        <p className="text-sm leading-[22.75px] text-ink-body">{description}</p>
      </div>

      <div className="mt-6 flex h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-surface-pill px-4 py-3 text-[13px] leading-[18px] font-medium tracking-[-0.065px] text-ink-title">
        <VlibrasSupportIcon />
        <span>{statusLabel}</span>
      </div>

      <div className="mt-6 flex w-full flex-col gap-2 rounded-2xl bg-surface-subtle px-4 pt-3 pb-4">
        <div className="flex items-center gap-2">
          <InclusiveBadgeIcon />
          <span className="text-[11px] leading-4 font-bold tracking-[0.55px] text-brand-teal uppercase">
            {guidelinesTitle}
          </span>
        </div>
        <p className="text-sm leading-5 text-ink-body">
          {guidelinesDescription}
        </p>
      </div>
    </aside>
  );
}
