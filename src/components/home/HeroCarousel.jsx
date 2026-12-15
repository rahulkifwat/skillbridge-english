"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageSlot } from "@/components/ui/primitives";

// Top banner from the upgrade spec, section 1: three slides, 5–6 seconds each, with arrows and dots.
// A pause button is included because the slides move on their own. Users who ask for reduced motion
// get no automatic rotation; they can still use the arrows and dots.
const INTERVAL_MS = 5500;

export default function HeroCarousel({ slides, labels, pendingImage }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, count]);

  const go = (next) => setIndex(((next % count) + count) % count);

  return (
    <section aria-roledescription="carousel" aria-label={labels.label} className="bg-ink py-14 text-white sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid">
          {slides.map((slide, i) => {
            const active = i === index;
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div
                key={slide.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} ${labels.of} ${count}`}
                aria-hidden={!active}
                inert={!active}
                className={`col-start-1 row-start-1 grid gap-10 transition-opacity duration-700 lg:grid-cols-[1.2fr_1fr] lg:items-center ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <div>
                  <Heading className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{slide.title}</Heading>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{slide.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {slide.ctas.map((cta, n) => (
                      <Link
                        key={cta.href + cta.label}
                        href={cta.href}
                        className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition ${
                          n === 0 ? "bg-teal-600 text-white hover:bg-teal-700" : "border border-white/40 text-white hover:bg-white/10"
                        }`}
                      >
                        {cta.label}
                      </Link>
                    ))}
                  </div>
                </div>
                {slide.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
                    <Image
                      src={slide.image}
                      alt={slide.visual}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                      priority={i === 0}
                    />
                  </div>
                ) : (
                  <ImageSlot
                    label={slide.visual}
                    pendingLabel={pendingImage.label}
                    pendingText={pendingImage.text}
                    className="min-h-56 bg-white/5 text-white"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => go(index - 1)} aria-label={labels.previous} className="rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold hover:bg-white/10">
            ←
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label={labels.next} className="rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold hover:bg-white/10">
            →
          </button>
          <ul className="flex items-center gap-2">
            {slides.map((slide, i) => (
              <li key={slide.title}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${labels.goTo} ${i + 1} ${labels.of} ${count}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-3 w-3 rounded-full ${i === index ? "bg-teal-300" : "bg-white/40 hover:bg-white/70"}`}
                />
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold hover:bg-white/10">
            {paused ? labels.play : labels.pause}
          </button>
        </div>
      </div>
    </section>
  );
}
