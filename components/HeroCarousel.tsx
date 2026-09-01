"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const photos = [1, 2, 3, 4, 5].flatMap((n) => [
  { src: `/gallery/jmg-bf${n}.png`, label: "Before" },
  { src: `/gallery/jmg-af${n}.png`, label: "After" },
]);

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, 5000);
    return () => clearTimeout(id);
  }, [index]);

  const goTo = (i: number) => setIndex((i + photos.length) % photos.length);
  const current = photos[index];

  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm shadow-2xl">
      <Image
        src={current.src}
        alt={`${current.label} power washing`}
        fill
        priority={index === 0}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />

      <span
        className={`absolute bottom-3 left-3 rounded-sm px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white ${
          current.label === "Before" ? "bg-black/50" : "bg-ink/80"
        }`}
      >
        {current.label}
      </span>

      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous photo"
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white hover:bg-black/60 transition-colors"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next photo"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white hover:bg-black/60 transition-colors"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute top-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {photos.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to photo ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-5 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
