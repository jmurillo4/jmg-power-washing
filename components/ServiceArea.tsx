import { MapPin } from "lucide-react";

const areas = [
  "Front Royal",
  "Winchester",
  "Strasburg",
  "Warren County",
  "Shenandoah County",
];

export default function ServiceArea() {
  return (
    <section id="area" className="bg-mist py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-water">
              Close to home
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold text-ink md:text-5xl">
              Local, and proud of it.
            </h2>
            <p className="mt-4 text-concrete">
              JMG Power Washing Services is based locally and runs mobile
              equipment, so we come to you fully set up and ready to work —
              no long waits, no travel fees within our service area.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-y-3 text-ink">
              {areas.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-water" />
                  <span className="font-medium">{area}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-concrete">
              Don&apos;t see your town listed? Reach out anyway — if
              you&apos;re nearby, we&apos;ll get you on the schedule.
            </p>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-sm bg-ink md:aspect-4/5">
            <div className="spray-gradient absolute inset-0 opacity-90" />
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPin className="h-16 w-16 text-white/90" strokeWidth={1.25} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-ink/80 p-5 text-white">
              <p className="font-display text-lg font-bold">
                Not sure if we cover your address?
              </p>
              <a
                href="tel:+15407103607"
                className="mt-1 inline-block text-sm font-semibold text-cyan hover:underline"
              >
                Call (540) 710-3607 and ask
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
