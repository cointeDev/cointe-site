import { HubStudioIcon } from "../common/Icons";
import { ABOUT_CONTENT, ACCESSIBILITY_INFO } from "../../data/homeData";
import { AccessibilityCard } from "./AccessibilityCard";

/**
 * Seção institucional "Quem Somos" com polos regionais e card lateral de acessibilidade.
 */
export function AboutSection() {
  return (
    <section
      id="quem-somos"
      aria-labelledby="about-heading"
      className="relative pt-14 lg:pt-20 lg:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 -z-10 h-44 w-full max-w-[533px] -translate-y-1/2 rounded-full bg-[#5F93CC]/16 blur-[64px]"
      />

      <div className="flex flex-col items-start gap-8 px-1 lg:flex-row lg:items-center lg:gap-[30px]">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] leading-4 font-bold tracking-[0.55px] text-brand-hero uppercase">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-1 text-3xl leading-tight font-extrabold tracking-[-0.56px] text-ink-title sm:text-[40px] sm:leading-9"
          >
            {ABOUT_CONTENT.title}
          </h2>

          <div className="mt-6 space-y-4 text-justify text-base leading-[26px] tracking-[-0.08px] text-ink-body">
            {ABOUT_CONTENT.paragraphs.map((segments, index) => (
              <p key={index}>
                {segments.map((segment, segmentIndex) =>
                  segment.strong ? (
                    <strong
                      key={segmentIndex}
                      className={
                        segment.emphasized
                          ? "text-brand-gradient text-[17px] font-bold"
                          : "text-brand-gradient font-bold"
                      }
                    >
                      {segment.text}
                    </strong>
                  ) : (
                    <span key={segmentIndex}>{segment.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>

          <ul
            aria-label="Polos e estúdios regionais da COINTE"
            className="mt-6 flex flex-wrap gap-2 pt-2"
          >
            {ABOUT_CONTENT.regionalHubs.map((hub) => (
              <li
                key={hub.id}
                className="bg-brand-gradient inline-flex h-[30px] items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] leading-[18px] font-medium tracking-[-0.065px] text-white"
              >
                <HubStudioIcon />
                <span>{hub.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <AccessibilityCard
          title={ACCESSIBILITY_INFO.title}
          description={ACCESSIBILITY_INFO.description}
          statusLabel={ACCESSIBILITY_INFO.statusLabel}
          guidelinesTitle={ACCESSIBILITY_INFO.guidelinesTitle}
          guidelinesDescription={ACCESSIBILITY_INFO.guidelinesDescription}
        />
      </div>
    </section>
  );
}
