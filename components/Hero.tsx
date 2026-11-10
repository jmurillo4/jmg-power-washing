import { Shield, Clock, Star } from "lucide-react";
import HeroCarousel from "./HeroCarousel";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-24 pt-14 md:grid-cols-2 md:items-center md:pb-32 md:pt-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan">
            Veteran owned &amp; operated
          </p>
          <h1 className="font-display mt-3 text-5xl font-extrabold leading-[0.95] md:text-6xl">
            Grime doesn&apos;t
            <br />
            stand a chance.
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/80">
            JMG Power Washing Services strips years of dirt, algae, and stains
            off your driveway, siding, deck, and patio — and gives it back to
            you looking new. Free estimates, every time.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#estimate"
              className="spray-gradient rounded-sm px-6 py-3 font-semibold shadow-lg shadow-cyan/20 hover:opacity-90 transition-opacity"
            >
              Get My Free Estimate
            </a>
            <a
              href={PHONE_HREF}
              className="rounded-sm border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition-colors"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-sm">
            <div className="flex items-start gap-2">
              <Clock className="h-5 w-5 shrink-0 text-cyan" />
              <span className="text-white/80">Fast, flexible scheduling</span>
            </div>
            <div className="flex items-start gap-2">
              <Shield className="h-5 w-5 shrink-0 text-cyan" />
              <span className="text-white/80">Surface-safe methods</span>
            </div>
            <div className="flex items-start gap-2">
              <Star className="h-5 w-5 shrink-0 text-cyan" />
              <span className="text-white/80">Satisfaction guaranteed</span>
            </div>
          </div>
        </div>

        {/* Before / after wipe reveal */}
        <div className="relative">
          <div className="spray-gradient wipe-cut-up absolute inset-0 -z-10 translate-x-1 translate-y-1 opacity-70 blur-sm" />
          <HeroCarousel />
        </div>
      </div>

      <div className="wipe-cut-down absolute inset-x-0 bottom-0 h-16 bg-white md:h-24" />
    </section>
  );
}
