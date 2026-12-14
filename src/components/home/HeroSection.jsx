import { Button } from "../common/Button";
import { ArrowDownIcon, NewsBoxIcon } from "../common/Icons";
import { HERO_BANNERS, HERO_CONTENT } from "../../data/homeData";
import { BannerCarousel } from "./BannerCarousel";

/**
 * Seção inicial (Hero) com título institucional, carrossel de 3 banners e CTAs.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-col items-center gap-8 lg:gap-11"
    >
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-4.75">
        <div className="flex w-full flex-col items-center pt-1.25 pb-3.5">
          <h1
            id="hero-heading"
            className="text-center text-4xl leading-tight font-extrabold tracking-[-1px] text-ink-strong sm:text-5xl sm:tracking-[-1.5px] md:text-6xl lg:text-[76px] lg:leading-[84px] lg:tracking-[-2.1px]"
          >
            {HERO_CONTENT.titleStart}
            <br className="hidden sm:inline" />{" "}
            {HERO_CONTENT.titlePrefixHighlight}
            <span className="text-brand-gradient">
              {HERO_CONTENT.titleHighlight}
            </span>
          </h1>
        </div>

        <p className="max-w-[690px] text-center text-base leading-relaxed text-ink-muted sm:text-lg lg:text-[22px] lg:leading-8 lg:tracking-[-0.6px]">
          {HERO_CONTENT.subtitle}
        </p>
      </div>

      <div className="relative z-20 flex w-full flex-col items-center py-2 lg:py-6.25">
        <BannerCarousel banners={HERO_BANNERS} />
      </div>

      <div className="relative z-30 flex w-full flex-wrap items-center justify-center gap-4 pt-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-44 w-full max-w-[1279px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#5F93CC]/23 blur-[64px]"
        />

        <Button
          variant="primary"
          href={HERO_CONTENT.primaryCta.href}
          icon={<ArrowDownIcon />}
          iconPosition="right"
        >
          {HERO_CONTENT.primaryCta.label}
        </Button>

        <Button
          variant="secondary"
          href={HERO_CONTENT.secondaryCta.href}
          icon={<NewsBoxIcon />}
          iconPosition="left"
        >
          {HERO_CONTENT.secondaryCta.label}
        </Button>
      </div>
    </section>
  );
}
