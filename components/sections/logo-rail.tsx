import { logoRailItems } from "@/data/logo-rail";

const repeatedRailItems = [
  ...logoRailItems,
  ...logoRailItems,
  ...logoRailItems,
  ...logoRailItems,
];

export function LogoRail() {
  return (
    <section
      aria-label="RushiCo project and proof name rail"
      className="border-y border-line bg-bg/80"
    >
      <div className="relative mx-auto h-16 max-w-7xl overflow-hidden px-5 sm:px-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" />
        <div className="logo-rail-track flex h-full w-max items-center">
          {repeatedRailItems.map((item, index) => (
            <div
              key={`${item.slug}-${index}`}
              className="logo-rail-item group flex h-full min-w-52 items-center justify-center border-r border-line px-8 text-center"
            >
              {item.logoSrc ? (
                <img
                  src={item.logoSrc}
                  alt={item.name}
                  className="max-h-6 max-w-36 opacity-75 transition duration-200 group-hover:opacity-100 group-active:opacity-100"
                />
              ) : (
                <span className="text-sm font-semibold uppercase text-text/72 transition duration-200 group-hover:text-accent group-active:text-accent sm:text-base">
                  {item.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
