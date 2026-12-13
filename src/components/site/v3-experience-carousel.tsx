"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { imageUnoptimized } from "@/lib/media";

type Slide = { src: string; alt: string };

const FALLBACK_SLIDES: Slide[] = [
  { src: "/v3/design/experience.webp", alt: "Trip experience Holiday Banyuwangi" },
  { src: "/v3/gallery-4.webp", alt: "Sunset trip bareng squad" },
  { src: "/v3/ijen.webp", alt: "Kawah Ijen Holiday Banyuwangi" },
];

function normalizeSlides(slides: Slide[]): Slide[] {
  const unique = Array.from(new Map(slides.map((slide) => [slide.src, slide])).values());
  return unique.length > 0 ? unique : FALLBACK_SLIDES;
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d={direction === "left" ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function V3ExperienceCarousel({ slides }: { slides: Slide[] }) {
  const items = normalizeSlides(slides);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [instant, setInstant] = useState(false);
  const current = index % items.length;
  const hasMultiple = items.length > 1;

  const go = useCallback(
    (direction: -1 | 1) => {
      const next = (current + direction + items.length) % items.length;
      const wraps = direction === 1 ? current === items.length - 1 : current === 0;
      if (wraps) {
        setInstant(true);
        setIndex(next);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => setInstant(false));
        });
        return;
      }
      setInstant(false);
      setIndex(next);
    },
    [current, items.length],
  );

  useEffect(() => {
    if (!hasMultiple || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => go(1), 4200);
    return () => window.clearTimeout(timer);
  }, [go, hasMultiple, paused]);

  return (
    <div
      className="v3-experience__photos"
      role="region"
      aria-roledescription="carousel"
      aria-label="Foto pengalaman trip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="v3-experience__viewport">
        <div
          className="v3-experience__track"
          style={{
            transform: `translate3d(-${current * 100}%, 0, 0)`,
            transition: instant ? "none" : undefined,
          }}
        >
          {items.map((item, itemIndex) => (
            <div
              className={`v3-experience__slide${itemIndex === current ? " is-active" : ""}`}
              key={item.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${itemIndex + 1} dari ${items.length}`}
              aria-hidden={itemIndex === current ? undefined : true}
            >
              <Image
                src={item.src}
                alt={itemIndex === current ? item.alt : ""}
                fill
                sizes="(min-width: 900px) 58vw, 92vw"
                unoptimized={imageUnoptimized(item.src)}
              />
            </div>
          ))}
        </div>
      </div>

      {hasMultiple ? (
        <div className="v3-experience__controls">
          <button
            type="button"
            className="v3-experience__arrow"
            onClick={() => go(-1)}
            aria-label="Foto sebelumnya"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            className="v3-experience__arrow"
            onClick={() => go(1)}
            aria-label="Foto berikutnya"
          >
            <Chevron direction="right" />
          </button>
        </div>
      ) : null}

      <span className="v3-visually-hidden" aria-live={paused ? "polite" : "off"}>
        Foto {current + 1} dari {items.length}
      </span>
    </div>
  );
}
