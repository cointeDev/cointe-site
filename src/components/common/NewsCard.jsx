import { Link } from "react-router-dom";
import { ImagePlaceholder } from "./ImagePlaceholder";

/**
 * Card de notícia reutilizável entre a página inicial e a listagem completa.
 */
export function NewsCard({
  title,
  description,
  imageSrc,
  imageName,
  expectedPath,
  imageAlt,
  href,
}) {
  const cardBody = (
    <>
      <ImagePlaceholder
        src={imageSrc}
        alt={imageAlt}
        fileName={imageName}
        expectedPath={expectedPath}
        hint="356 × 382 px"
        className="aspect-[356/382] w-full rounded-2xl bg-surface-media shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]"
      >
        {imageSrc && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#303032]/70 via-transparent to-transparent"
          />
        )}
      </ImagePlaceholder>

      <div className="flex flex-col rounded-xl px-4 pt-5.5 pb-4 backdrop-blur-md">
        <h3 className="pt-1.5 text-[22px] leading-7 font-semibold tracking-[-0.33px] text-ink-title transition-colors group-hover:text-brand-hero">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-5 text-ink-body">{description}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <article className="group flex flex-col">
        <Link
          to={href}
          className="flex flex-col gap-0.75 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-hero"
        >
          {cardBody}
        </Link>
      </article>
    );
  }

  return <article className="group flex flex-col gap-0.75">{cardBody}</article>;
}
