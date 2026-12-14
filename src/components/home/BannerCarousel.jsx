import { useState } from "react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";

/**
 * Carrossel interativo principal da Home com suporte a navegação circular,
 * indicadores de slide e atalhos por teclado (ArrowLeft / ArrowRight).
 */
export function BannerCarousel({ banners }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = banners.length;

  function goToSlide(index) {
    if (totalSlides === 0) return;
    const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
    setActiveIndex(normalized);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }
  }

  if (totalSlides === 0) return null;

  const activeBanner = banners[activeIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Destaques principais da COINTE"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="group relative w-full overflow-hidden rounded-3xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-hero"
    >
      <p className="sr-only" aria-live="polite">
        Slide {activeIndex + 1} de {totalSlides}: {activeBanner.title}
      </p>

      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            aria-hidden={index !== activeIndex}
            className="aspect-[1140/500] min-h-[240px] w-full shrink-0 sm:min-h-[340px] lg:h-[500px]"
          >
            <ImagePlaceholder
              src={banner.imageSrc}
              alt={banner.imageAlt}
              fileName={banner.imageName}
              expectedPath={banner.expectedPath}
              label={banner.title}
              hint={`Slide ${index + 1} de ${totalSlides} • 1140 × 500 px`}
              className="h-full w-full"
            >
              {banner.imageSrc && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#303032]/25 via-[#303032]/10 to-transparent"
                />
              )}
            </ImagePlaceholder>
          </div>
        ))}
      </div>

      {totalSlides > 1 && (
        <>
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Banner anterior"
            className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-ink-title shadow-md backdrop-blur-xs transition hover:bg-white focus-visible:outline-2 focus-visible:outline-brand-hero sm:left-5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Próximo banner"
            className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-ink-title shadow-md backdrop-blur-xs transition hover:bg-white focus-visible:outline-2 focus-visible:outline-brand-hero sm:right-5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          <div
            className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900/35 px-3 py-1.5 backdrop-blur-xs"
            role="tablist"
            aria-label="Selecionar banner"
          >
            {banners.map((banner, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={banner.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Ir para slide ${index + 1}: ${banner.title}`}
                  onClick={() => goToSlide(index)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-white ${
                    isSelected
                      ? "w-6 bg-white"
                      : "w-2 bg-white/60 hover:bg-white/90"
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
