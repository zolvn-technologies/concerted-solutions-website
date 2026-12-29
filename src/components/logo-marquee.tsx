import { Link } from "@tanstack/react-router";

type Logo = { name: string; logo: string; link?: string };

export function LogoMarquee({
  items,
  label,
  reverse = false,
}: {
  items: Logo[];
  label: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={`logo-marquee overflow-hidden ${reverse ? "logo-marquee-reverse" : ""}`}
      role="region"
      aria-label={label}
    >
      <div className="logo-marquee-track flex w-max">
        {[false, true].map((duplicate) => (
          <ul
            key={String(duplicate)}
            aria-hidden={duplicate || undefined}
            className="logo-marquee-copy flex w-max shrink-0 items-center gap-4 pr-4"
          >
            {items.map((item) => {
              const card = (
                <span className="group relative flex h-24 w-40 shrink-0 items-center justify-center border border-line bg-white p-4 sm:h-28 sm:w-48 sm:p-5">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <img
                    src={item.logo}
                    alt={duplicate ? "" : item.name}
                    title={duplicate ? undefined : item.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
              );

              return (
                <li key={`${item.name}-${duplicate}`}>
                  {item.link ? (
                    <Link
                      to="/solutions/$slug"
                      params={{ slug: item.link }}
                      tabIndex={duplicate ? -1 : undefined}
                    >
                      {card}
                    </Link>
                  ) : (
                    card
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
