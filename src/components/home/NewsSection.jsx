import { Button } from "../common/Button";
import { NewsBoxIcon } from "../common/Icons";
import { NewsCard } from "../common/NewsCard";
import { HOME_NEWS_SECTION } from "../../data/homeData";

/**
 * Seção de destaques de notícias na Home Page.
 */
export function NewsSection() {
  return (
    <section
      id="noticias"
      aria-labelledby="news-heading"
      className="relative flex flex-col gap-6 py-4.5 lg:gap-[22px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[524px] w-[423px] max-w-full rounded-full bg-[#5F93CC]/17 blur-[76px]"
      />

      <h2
        id="news-heading"
        className="text-3xl leading-tight font-extrabold tracking-[-0.56px] text-ink-title sm:text-[40px] sm:leading-9"
      >
        {HOME_NEWS_SECTION.title}
      </h2>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[35px]">
        {HOME_NEWS_SECTION.items.map((item) => (
          <NewsCard
            key={item.id}
            title={item.title}
            description={item.description}
            imageSrc={item.imageSrc}
            imageName={item.imageName}
            expectedPath={item.expectedPath}
            imageAlt={item.imageAlt}
            href={item.href}
          />
        ))}
      </div>

      <div className="flex justify-center pt-1">
        <Button
          variant="secondary"
          to={HOME_NEWS_SECTION.moreButtonRoute}
          icon={<NewsBoxIcon />}
          iconPosition="left"
        >
          {HOME_NEWS_SECTION.moreButtonLabel}
        </Button>
      </div>
    </section>
  );
}
