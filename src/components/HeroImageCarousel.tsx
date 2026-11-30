"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { CaretLeft as ChevronLeft, CaretRight as ChevronRight } from "@phosphor-icons/react";

const slides = [
  {
    src: "/images/hero.jpg",
    alt: "LUCIANA-REV CHARITY FOUNDATION — Community Impact",
  },
  {
    src: "/images/foundation.jpg",
    alt: "LUCIANA-REV CHARITY FOUNDATION — Solid Foundation",
  },
  {
    src: "/images/uniform_guide.jpg",
    alt: "LUCIANA-REV CHARITY FOUNDATION — Youth and Education Support",
  },
];

export function HeroImageCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="group relative aspect-[4/4.8] w-full overflow-hidden rounded-3xl border border-border-base bg-surface shadow-2xl dark:border-white/10 sm:aspect-[4/4.5] lg:aspect-[4/4.8]">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover object-center"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Navigation Arrows (revealed on hover) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous image"
        className="absolute left-3.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md opacity-0 transition-all group-hover:opacity-100 hover:bg-black/70 hover:scale-105"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next image"
        className="absolute right-3.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md opacity-0 transition-all group-hover:opacity-100 hover:bg-black/70 hover:scale-105"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-md">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all ${
              index === current
                ? "w-6 bg-gold-400"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function HeroMobileBackground() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-25 dark:opacity-20" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Atmospheric gradient overlay for optimal text contrast and reading comfort */}
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/90 via-canvas/80 to-canvas dark:from-canvas/92 dark:via-canvas/85 dark:to-canvas" />
    </div>
  );
}

