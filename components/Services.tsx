import { Droplets, Home, Fence, Waves, Building2 } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "House & Siding Washing",
    copy:
      "Vinyl, brick, stucco, and wood siding lose their shine to mildew and pollen year over year. A soft wash lifts it all off without stripping paint or forcing water behind your siding.",
  },
  {
    icon: Droplets,
    title: "Driveway & Concrete",
    copy:
      "Oil stains, tire marks, and ground-in dirt come off concrete, asphalt, and pavers with the right pressure and the right chemical — restored to an even, bright finish.",
  },
  {
    icon: Fence,
    title: "Decks, Patios & Fences",
    copy:
      "Wood, composite, stone, and vinyl all need a different touch. We clean each surface at the pressure it can actually handle, so nothing gets damaged in the process.",
  },
  {
    icon: Waves,
    title: "Roof & Gutter Washing",
    copy:
      "Those black streaks are algae, not dirt, and pressure alone won't fix them. A low-pressure soft wash clears roofs and gutters safely, without voiding your shingle warranty.",
  },
  {
    icon: Building2,
    title: "Commercial Properties",
    copy:
      "Storefronts, sidewalks, and parking areas make the first impression for your business. We work around your hours to keep the property looking sharp for customers.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-water">
          What we clean
        </p>
        <h2 className="font-display mt-2 max-w-xl text-4xl font-extrabold text-ink md:text-5xl">
          Every exterior surface, one crew.
        </h2>
        <p className="mt-4 max-w-lg text-concrete">
          Not sure which service you need? Tell us what&apos;s bothering you
          about your property and we&apos;ll recommend the right approach —
          no upsells, just what actually gets it clean.
        </p>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-mist md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="bg-white p-7">
              <Icon className="h-8 w-8 text-water" strokeWidth={1.75} />
              <h3 className="font-display mt-4 text-xl font-bold text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-concrete">
                {copy}
              </p>
            </div>
          ))}

          <div className="spray-gradient flex flex-col justify-center p-7 text-white">
            <h3 className="font-display text-xl font-bold">
              Don&apos;t see it listed?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/90">
              If it&apos;s outside and it&apos;s dirty, there&apos;s a good
              chance we can clean it. Ask us.
            </p>
            <a
              href="#estimate"
              className="mt-4 inline-block w-fit rounded-sm bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-white/90 transition-colors"
            >
              Ask About It
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
