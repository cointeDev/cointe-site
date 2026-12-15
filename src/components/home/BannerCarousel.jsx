import { useEffect, useRef, useState } from "react";
import { ImagePlaceholder } from "../common/ImagePlaceholder";

const AUTOPLAY_INTERVAL_MS = 7000;
const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const SWIPE_THRESHOLD_PX = 50;

function getMediaMatch(query) {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(query).matches;
}

/**
 * Carrossel interativo principal da Home com rotação automática acessível em desktop,
 * barra de progresso animada sincronizada ao autoplay, navegação circular,
 * indicadores, atalhos por teclado e swipe horizontal no mobile.
 */
export function BannerCarousel({ banners }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    getMediaMatch(DESKTOP_MEDIA_QUERY),
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    getMediaMatch(REDUCED_MOTION_QUERY),
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isAutoplayStopped, setIsAutoplayStopped] = useState(false);

  const remainingMsRef = useRef(AUTOPLAY_INTERVAL_MS);
  const startedAtRef = useRef(null);
  const lastSlideIndexRef = useRef(0);
  const touchStartRef = useRef(null);

  const totalSlides = banners.length;
  const isPaused = isHovered || isFocusedWithin;
  const canAutoplay = totalSlides > 1 && isDesktop && !prefersReducedMotion;
  const isAutoplayActive = canAutoplay && !isAutoplayStopped;
  const isProgressVisible = isAutoplayActive && !isPaused;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;

    const desktopMedia = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const reducedMotionMedia = window.matchMedia(REDUCED_MOTION_QUERY);

    const handleDesktopChange = (event) => setIsDesktop(event.matches);
    const handleReducedMotionChange = (event) =>
      setPrefersReducedMotion(event.matches);

    desktopMedia.addEventListener("change", handleDesktopChange);
    reducedMotionMedia.addEventListener("change", handleReducedMotionChange);

    return () => {
      desktopMedia.removeEventListener("change", handleDesktopChange);
      reducedMotionMedia.removeEventListener(
        "change",
        handleReducedMotionChange,
      );
    };
  }, []);

  useEffect(() => {
    if (lastSlideIndexRef.current !== activeIndex) {
      remainingMsRef.current = AUTOPLAY_INTERVAL_MS;
      lastSlideIndexRef.current = activeIndex;
    }

    if (!isAutoplayActive) {
      remainingMsRef.current = AUTOPLAY_INTERVAL_MS;
      startedAtRef.current = null;
      return undefined;
    }

    if (isPaused) {
      return undefined;
    }

    startedAtRef.current = Date.now();
    const timeoutId = window.setTimeout(() => {
      remainingMsRef.current = AUTOPLAY_INTERVAL_MS;
      startedAtRef.current = null;
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, remainingMsRef.current);

    return () => {
      window.clearTimeout(timeoutId);
      if (startedAtRef.current !== null) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
        startedAtRef.current = null;
      }
    };
  }, [activeIndex, isAutoplayActive, isPaused, totalSlides]);

  function handleManualNavigation(index) {
    if (totalSlides === 0) return;
    setIsAutoplayStopped(true);
    const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
    setActiveIndex(normalized);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleManualNavigation(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleManualNavigation(activeIndex + 1);
    }
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocusedWithin(false);
    }
  }

  function handleTouchStart(event) {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length === 0) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      if (deltaX < 0) {
        handleManualNavigation(activeIndex + 1);
      } else {
        handleManualNavigation(activeIndex - 1);
      }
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusedWithin(true)}
      onBlur={handleBlur}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group relative w-full touch-pan-y overflow-hidden rounded-3xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-hero"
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
            className="aspect-[4/5] w-full shrink-0 md:aspect-[1140/500] md:min-h-[340px] lg:h-[500px]"
          >
            <ImagePlaceholder
              src={banner.imageSrc}
              mobileSrc={banner.mobileImageSrc}
              alt={banner.imageAlt}
              fileName={banner.imageName}
              expectedPath={banner.expectedPath}
              label={banner.title}
              hint={`Slide ${index + 1} de ${totalSlides} • 1140 × 500 px`}
              loading={index === 0 ? "eager" : "lazy"}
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
            onClick={() => handleManualNavigation(activeIndex - 1)}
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
            onClick={() => handleManualNavigation(activeIndex + 1)}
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
                  onClick={() => handleManualNavigation(index)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-white ${
                    isSelected
                      ? "w-6 bg-white"
                      : "w-2 bg-white/60 hover:bg-white/90"
                  }`}
                />
              );
            })}
          </div>

          {canAutoplay && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[3px] bg-slate-900/15 transition-opacity duration-300 ease-out ${
                isProgressVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                key={activeIndex}
                className="carousel-progress-fill h-full"
                style={{
                  animationDuration: `${AUTOPLAY_INTERVAL_MS}ms`,
                  animationPlayState:
                    isPaused || isAutoplayStopped ? "paused" : "running",
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
