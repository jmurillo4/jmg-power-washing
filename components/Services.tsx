import {
  Droplets,
  Home,
  Fence,
  Waves,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, type ServiceTitle } from "@/lib/site";

const icons: Record<ServiceTitle, LucideIcon> = {
  "House & Siding Washing": Home,
  "Driveway & Concrete": Droplets,
  "Decks, Patios & Fences": Fence,
  "Roof & Gutter Washing": Waves,
  "Commercial Properties": Building2,
};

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
          {SERVICES.map(({ title, copy }) => {
            const Icon = icons[title];
            return (
              <div key={title} className="bg-white p-7">
                <Icon className="h-8 w-8 text-water" strokeWidth={1.75} />
                <h3 className="font-display mt-4 text-xl font-bold text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-concrete">
                  {copy}
                </p>
              </div>
            );
          })}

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
