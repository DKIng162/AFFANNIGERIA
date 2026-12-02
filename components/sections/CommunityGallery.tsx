import Image from "next/image";

const moments = [
  {
    src: "/images/magazine/magazine-page-17-02.png",
    alt: "AFFAN members gathered for a community programme",
    label: "Community, sisterhood and sport",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/magazine/magazine-page-17-03.png",
    alt: "AFFAN members celebrating together at an association event",
    label: "Former athletes moving forward",
    className: "",
  },
  {
    src: "/images/magazine/magazine-page-35-02.png",
    alt: "Athlete participating in a sporting event",
    label: "Women at every level",
    className: "",
  },
];

export function CommunityGallery() {
  return (
    <section className="bg-[#fffdf8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              The AFFAN community
            </p>
            <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
              A legacy carried forward, together.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-gray-600">
            Former athletes bringing people together and creating more
            opportunities for girls through sport.
          </p>
        </div>

        <div className="grid gap-4 md:auto-rows-[220px] md:grid-cols-3">
          {moments.map((moment) => (
            <figure
              key={moment.src}
              className={`group relative min-h-64 overflow-hidden rounded-3xl bg-brand-dark ${moment.className}`}
            >
              <Image
                src={moment.src}
                alt={moment.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 p-5 font-display text-lg font-bold text-white sm:p-6">
                {moment.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
