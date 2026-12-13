import Image from "next/image";
import type { ReactNode } from "react";

import { imageUnoptimized } from "@/lib/media";
import { safeHref } from "@/lib/wa";

import type { BenefitData } from "./home-blocks";
import { V3ExperienceCarousel } from "./v3-experience-carousel";
import { V3TestimonialSlider } from "./v3-testimonial-slider";

export type HomeVibeData = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  price: string;
  href: string;
};

type MediaProp = { src: string; alt: string } | undefined;

function Arrow() {
  return (
    <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <path d="M0 6h15M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function LineTitle({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\s+/)
        .filter(Boolean)
        .map((word, index) => (
          <span key={`${word}-${index}`}>{word}</span>
        ))}
    </>
  );
}

export function V3SectionHead({
  tag,
  title,
  accent,
  suffix,
  desc,
  sticker,
  note,
  mobileTag,
  mobileTitle,
  mobileDesc,
}: {
  tag: string;
  title: string;
  accent?: string;
  suffix?: string;
  desc?: string;
  sticker?: string;
  note?: string;
  mobileTag?: string;
  mobileTitle?: string;
  mobileDesc?: string;
}) {
  return (
    <header className={`v3-head${mobileTitle ? " v3-head--mobile-copy" : ""}`}>
      <div className="v3-head__copy">
        {tag ? <p className="v3-eyebrow">{tag}</p> : null}
        <h2 className="v3-head__title">
          {title ? <span>{title}</span> : null}
          {accent ? <span className="v3-head__accent">{accent}</span> : null}
          {suffix ? <span>{suffix}</span> : null}
        </h2>
      </div>
      {mobileTitle ? (
        <div className="v3-head__copy v3-head__copy--mobile">
          {mobileTag ? <p className="v3-eyebrow">{mobileTag}</p> : null}
          <h2 className="v3-head__title">
            <span>{mobileTitle}</span>
          </h2>
          {mobileDesc ? <p className="v3-head__desc">{mobileDesc}</p> : null}
        </div>
      ) : null}
      {desc || sticker ? (
        <div className="v3-head__aside">
          {desc ? <p className="v3-head__desc">{desc}</p> : null}
          {sticker ? <span className="v3-sticker">{sticker}</span> : null}
        </div>
      ) : null}
      {note ? <p className="v3-head__note">{note}</p> : null}
    </header>
  );
}

export function FinalHomeHero({
  badges,
  title,
  accent,
  note,
  sticker,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryAnchor,
  media,
  scrollLabel = "Scroll untuk mulai petualangan",
}: {
  badges: string[];
  title: string;
  accent: string;
  note: string;
  sticker: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryAnchor: string;
  media?: MediaProp;
  scrollLabel?: string;
}) {
  const [stickerLead, ...stickerRest] = sticker.split(/\s*[•·]\s*/).filter(Boolean);
  return (
    <section className="v3-hero" id="beranda" data-parallax="16">
      {media ? (
        <Image
          className="v3-hero__photo"
          src={media.src}
          alt={media.alt}
          fill
          priority
          sizes="100vw"
          unoptimized={imageUnoptimized(media.src)}
        />
      ) : null}
      <div className="v3-hero__inner container">
        <div className="v3-hero__tagrow">
          {badges.length > 0 ? (
            badges.map((badge, index) => (
              <span className="v3-pill" key={`${badge}-${index}`}>
                {badge}
              </span>
            ))
          ) : (
            <span className="v3-pill">OPEN TRIP & PRIVATE</span>
          )}
          {note ? <span className="v3-hero__note">{note}</span> : null}
        </div>
        <h1 className="v3-hero__title">
          <LineTitle text={title} />
        </h1>
        {accent ? <p className="v3-hero__accent">{accent}</p> : null}
        {description ? <p className="v3-hero__desc">{description}</p> : null}
        <div className="v3-hero__actions">
          <a className="v3-btn v3-btn--solid" href={primaryHref} target="_blank" rel="noopener">
            {primaryLabel}
            <Arrow />
          </a>
          <a className="v3-btn v3-btn--ghost" href={safeHref(secondaryAnchor)}>
            {secondaryLabel}
          </a>
        </div>
        <div className="v3-hero__scroll">
          <span>{scrollLabel}</span>
          <span className="v3-hero__scroll-dot">
            <svg viewBox="0 0 16 10" aria-hidden="true" focusable="false">
              <path d="M1 1l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </span>
        </div>
      </div>
      {sticker ? (
        <span className="v3-hero__sticker">
          <span>{stickerLead}</span>
          {stickerRest.length > 0 ? (
            <span className="v3-hero__sticker-rest"> • {stickerRest.join(" • ")}</span>
          ) : null}
        </span>
      ) : null}
      <span className="v3-wave" aria-hidden="true">
        <svg
          className="v3-wave__desktop"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path d="M0 10.752C240 -26.495 480 48 720 10.752C960 -26.495 1200 48 1440 10.752L1440 48L0 48L0 10.752Z" />
        </svg>
        <svg
          className="v3-wave__mobile"
          viewBox="0 0 390 20"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path d="M0 4.48C65 -11.04 130 20 195 4.48C260 -11.04 325 20 390 4.48L390 20L0 20L0 4.48Z" />
        </svg>
      </span>
    </section>
  );
}

export function ExperienceSection({
  tag,
  title,
  accent,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryAnchor,
  slides = [],
}: {
  tag: string;
  title: string;
  accent: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryAnchor: string;
  slides?: { src: string; alt: string }[];
}) {
  const descriptionMatch = description.match(/^(.*?\bguide lokal\b)(.*)$/i);
  return (
    <section className="v3-experience container" data-reveal>
      <V3ExperienceCarousel slides={slides} />
      <div className="v3-experience__card">
        <p className="v3-eyebrow">{tag}</p>
        <h2 className="v3-experience__title">
          {title} {accent ? <em>{accent}</em> : null}
        </h2>
        <p className="v3-experience__desc">
          {descriptionMatch ? (
            <>
              {descriptionMatch[1]}
              <span className="v3-mobile-copy-extra">{descriptionMatch[2]}</span>
            </>
          ) : (
            description
          )}
        </p>
        <div className="v3-experience__actions">
          <a className="v3-btn v3-btn--dark" href={primaryHref} target="_blank" rel="noopener">
            {primaryLabel}
            <Arrow />
          </a>
          <a className="v3-btn v3-btn--outline" href={safeHref(secondaryAnchor)}>
            {secondaryLabel}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

const STATEMENT_HIGHLIGHTS = ["API BIRU KAWAH IJEN", "BARENG SQUAD"];

function StatementText({ text }: { text: string }) {
  const parts = text.split(/(API BIRU KAWAH IJEN|BARENG SQUAD)/i);
  return (
    <>
      {parts.map((part, index) =>
        STATEMENT_HIGHLIGHTS.includes(part.toUpperCase()) ? (
          <span className="v3-statement__highlight" key={`${part}-${index}`}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function StatementSection({ text, media }: { text: string; media?: MediaProp }) {
  return (
    <section className="v3-statement" data-reveal>
      <p className="v3-statement__text container">
        <StatementText text={text} />
      </p>
      {media ? (
        <div className="v3-statement__photo" data-parallax="22">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="100vw"
            unoptimized={imageUnoptimized(media.src)}
          />
          <span>REAL TRIP / GOLDEN HOUR</span>
        </div>
      ) : null}
    </section>
  );
}

export function HomeTicker({ text }: { text: string }) {
  const items = text
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean);
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="v3-ticker" aria-label={text}>
      <div className="v3-ticker__track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} aria-hidden={index >= items.length ? true : undefined}>
            {item} <i>/</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function VibeIcon({ icon }: { icon: string }) {
  const name = icon.toLowerCase();
  if (name.includes("sun")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 17h16M6 13a6 6 0 0 1 12 0M12 3v2M4.5 6.5l1.5 1.5M19.5 6.5L18 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes("pantai") || name.includes("water") || name.includes("beach")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M3 16c2 0 2-1.5 4-1.5S9 16 11 16s2-1.5 4-1.5S17 16 19 16s2-1.5 2-1.5M3 20c2 0 2-1.5 4-1.5S9 20 11 20s2-1.5 4-1.5S17 20 19 20s2-1.5 2-1.5M12 4v7M9 7l3-3 3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes("hutan") || name.includes("forest")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3l4 6h-2l4 6H6l4-6H8l4-6ZM12 15v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name.includes("snorkel") || name.includes("mask")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M3 8h13a4 4 0 0 1 0 8h-2M3 8v4a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V9M20 12h2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 3l2.3 5.2L20 9l-4 4.1 1 5.9-5-2.9-5 2.9 1-5.9L4 9l5.7-.8L12 3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function resolveVibeHref(href: string) {
  const clean = href.trim();
  const path = clean.replace(/\/+$/, "");
  return safeHref(path === "" || path === "/open-trip" ? "/open-trip-banyuwangi" : clean);
}

export function VibeGrid({ items }: { items: HomeVibeData[] }) {
  return (
    <div className="v3-vibes">
      {items.map((vibe) => (
        <a className="v3-vibe" href={resolveVibeHref(vibe.href)} key={vibe.id}>
          <span className="v3-vibe__icon">
            <VibeIcon icon={vibe.icon} />
          </span>
          {vibe.price ? <span className="v3-vibe__price">{vibe.price}</span> : null}
          <strong className="v3-vibe__title">{vibe.title}</strong>
          <span className="v3-vibe__subtitle">{vibe.subtitle}</span>
          <span className="v3-vibe__arrow">
            <Arrow />
          </span>
        </a>
      ))}
    </div>
  );
}

function BenefitIcon({ name }: { name: string }) {
  if (name === "armada") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 25h30v-6l-4-7H12l-4 7H5v6Z" strokeLinejoin="round" />
        <path d="M12 12v7h20M5 25v4h5m20-4v4h5" strokeLinecap="round" />
        <circle cx="12" cy="29" r="3" />
        <circle cx="29" cy="29" r="3" />
      </svg>
    );
  }
  if (name === "guide") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="20" cy="13" r="5" />
        <path d="M9 34c1-8 5-12 11-12s10 4 11 12" strokeLinecap="round" />
        <path d="M31 4v10l4-3-4-3" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "harga") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 5H7v14l14 14 14-14L21 5Z" strokeLinejoin="round" />
        <circle cx="13" cy="11" r="2.5" />
      </svg>
    );
  }
  if (name === "rating") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" fill="currentColor">
        <path d="m20 4 4.7 10 11 1.3-8.2 7.4 2.3 10.8L20 28.2l-9.8 5.3 2.3-10.8-8.2-7.4 11-1.3L20 4Z" />
      </svg>
    );
  }
  return <>{name}</>;
}

export function WhySection({
  tag,
  title,
  accent,
  description,
  media,
  sticker,
  overline,
  overlayTitle,
  overlayText,
  benefits,
}: {
  tag: string;
  title: string;
  accent: string;
  description: string;
  media?: MediaProp;
  sticker: string;
  overline: string;
  overlayTitle: string;
  overlayText: string;
  benefits: BenefitData[];
}) {
  return (
    <section className="v3-why container" data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} desc={description} />
      <div className="v3-why__grid">
        <div className="v3-why__photo" data-parallax="18">
          {media ? (
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes="(min-width: 900px) 45vw, 94vw"
              unoptimized={imageUnoptimized(media.src)}
            />
          ) : null}
          <div className="v3-why__overlay">
            {sticker ? <span className="v3-pill v3-pill--butter">{sticker}</span> : null}
            <span className="v3-why__overline">{overline}</span>
            <strong>{overlayTitle}</strong>
            <p>{overlayText}</p>
          </div>
        </div>
        <div className="v3-why__benefits">
          {benefits.map((benefit) => (
            <article className="v3-benefit" key={benefit.id}>
              {benefit.icon ? (
                <span className="v3-benefit__icon">
                  <BenefitIcon name={benefit.icon} />
                </span>
              ) : null}
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
              <span className="v3-benefit__brand">HOLIDAY BANYUWANGI</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalTestimonialGrid({
  items,
}: {
  items: { stars: number; quote: string; author: string; location: string }[];
}) {
  if (items.length === 0) return null;
  return <V3TestimonialSlider items={items} />;
}

export function FinalTestimonialHead({
  tag,
  title,
  accent,
  description,
  score,
  note,
}: {
  tag: string;
  title: string;
  accent: string;
  description: string;
  score: string;
  note: string;
}) {
  return (
    <header className="v3-testi-head container">
      <V3SectionHead tag={tag} title={title} accent={accent} desc={description} />
      <div className="v3-testi-score">
        <strong>{score}</strong>
        <span>{note}</span>
      </div>
    </header>
  );
}

export function SectionShell({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section className={`v3-section ${className}`.trim()} id={id} data-reveal>
      {children}
    </section>
  );
}
