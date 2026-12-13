import Link from "next/link";

import { DEFAULT_TRIP_NOTES } from "@/lib/trip-notes";
import { scheduleDateLabel } from "@/lib/schedule-date";
import { safeHref, waButtonHref } from "@/lib/wa";

import { V3SectionHead } from "./home-v3";
import type { PackageCardData } from "./package-card";
import type { FacilityGroupData, ItineraryDayData, ScheduleItemData } from "./package-sections";
import type { PricingData } from "./pricing-gallery";
import { V3Calculator } from "./v3-calculator";
import { V3Image } from "./v3-image";
import { V3Listing } from "./v3-listing";

function Arrow() {
  return (
    <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <path d="M0 6h15M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function cleanText(value: string | null | undefined) {
  return (value ?? "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function mediaFor(
  src: string | null | undefined,
  alt: string,
  fallbackText: string,
  fallbackSrc?: string,
) {
  if (!src) return null;
  return (
    <V3Image
      src={src}
      alt={alt}
      priority
      sizes="100vw"
      fallbackText={fallbackText}
      fallbackSrc={fallbackSrc}
    />
  );
}

export type V3Breadcrumb = { label: string; href?: string };

export function V3PageHero({
  mode,
  overline,
  title,
  accent,
  suffix,
  description,
  badges,
  image,
  imageAlt,
  fallbackImage,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryAnchor,
  stickerLabel,
  stickerValue,
  stickerNote,
  priceLabel,
  priceValue,
  priceUnit,
  breadcrumb = [],
}: {
  mode: "category" | "package";
  overline: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  badges: string[];
  image: string | null | undefined;
  imageAlt: string;
  fallbackImage?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryAnchor: string;
  stickerLabel: string;
  stickerValue: string;
  stickerNote?: string;
  priceLabel?: string;
  priceValue?: string;
  priceUnit?: string;
  breadcrumb?: V3Breadcrumb[];
}) {
  const chipSource = breadcrumb.length > 0 ? badges : badges.slice(1);
  const chips = chipSource.map(cleanText).filter(Boolean).slice(0, 4);
  const external = /^https?:\/\//i.test(primaryHref);

  return (
    <section className={`v3-page-hero v3-page-hero--${mode}`} id="atas" data-parallax="18">
      <div className="v3-page-hero__media">
        {mediaFor(image, imageAlt, `${title} ${accent} ${description}`, fallbackImage)}
      </div>
      <div className="container v3-page-hero__inner">
        {breadcrumb.length > 0 ? (
          <nav className="v3-page-hero__crumb" aria-label="Breadcrumb">
            {breadcrumb.map((item, index) => (
              <span key={`${item.label}-${index}`}>
                {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
                {index < breadcrumb.length - 1 ? <i>/</i> : null}
              </span>
            ))}
          </nav>
        ) : (
          <p className="v3-page-hero__overline">{overline}</p>
        )}

        <div className="v3-page-hero__copy">
          <h1 className="v3-page-hero__title">
            <span>{title}</span>
            {accent ? <strong>{accent}</strong> : null}
            {suffix ? <em>{suffix}</em> : null}
          </h1>
          {description ? <p className="v3-page-hero__desc">{description}</p> : null}
          <div className="v3-page-hero__chips">
            {chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
          {priceValue ? (
            <div className="v3-page-hero__price">
              <small>{priceLabel || "MULAI DARI"}</small>
              <strong>{priceValue}</strong>
              {priceUnit ? <span>{priceUnit}</span> : null}
            </div>
          ) : null}
          <div className="v3-page-hero__actions">
            <a
              className="v3-btn v3-btn--orange"
              href={primaryHref}
              {...(external ? { target: "_blank", rel: "noopener" } : {})}
            >
              {primaryLabel || "TANYA WHATSAPP"}
              <Arrow />
            </a>
            {secondaryLabel ? (
              <a className="v3-btn v3-btn--ghost" href={safeHref(`#${secondaryAnchor}`)}>
                {secondaryLabel}
              </a>
            ) : null}
          </div>
        </div>

        <aside className="v3-page-hero__sticker">
          <span>{stickerLabel}</span>
          <strong>{stickerValue}</strong>
          <i aria-hidden="true">★</i>
        </aside>
        {stickerNote ? (
          <span className="v3-page-hero__sticker-note">{stickerNote}</span>
        ) : null}

        <span className="v3-page-hero__scroll" aria-hidden="true">
          <i />
          SCROLL
        </span>
      </div>
      <span className="v3-wave v3-page-hero__wave" aria-hidden="true">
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

export function V3ListingSection({
  tag,
  title,
  accent,
  suffix,
  description,
  anchor,
  packages,
  waNumber,
  categoryLabel,
  showFilters,
  mobileTag,
  mobileTitle,
  mobileDescription,
  note,
}: {
  tag: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  anchor: string;
  packages: PackageCardData[];
  waNumber: string;
  categoryLabel: string;
  showFilters: boolean;
  mobileTag?: string;
  mobileTitle?: string;
  mobileDescription?: string;
  note?: string | null;
}) {
  return (
    <section className="v3-listing-section container" id={anchor} data-reveal>
      <V3SectionHead
        tag={tag}
        title={title}
        accent={accent}
        suffix={suffix}
        desc={description}
        mobileTag={mobileTag}
        mobileTitle={mobileTitle}
        mobileDesc={mobileDescription}
      />
      <V3Listing
        packages={packages}
        waNumber={waNumber}
        categoryLabel={categoryLabel}
        showFilters={showFilters}
      />
      {note === null ? null : (
        <p className="v3-listing-note">
          {note ?? (
            <>
              SEMUA HARGA PER PAX <i>/</i> TANYA KETERSEDIAAN JADWAL
            </>
          )}
        </p>
      )}
    </section>
  );
}

export function V3Flagship({
  pkg,
  waNumber,
  tag = "FLAGSHIP ROUTE",
  fallbackLabel = "FLAGSHIP TRIP",
}: {
  pkg: PackageCardData;
  waNumber: string;
  tag?: string;
  fallbackLabel?: string;
}) {
  const isWhatsapp = pkg.cardLinkMode === "whatsapp";
  const href = isWhatsapp
    ? waButtonHref(pkg.cardWaLink, waNumber, pkg.waMessage)
    : `/${pkg.slug}/`;
  const price = pkg.cardPrices[0];
  const title = cleanText(pkg.name).toUpperCase();
  const desc =
    cleanText(pkg.cardHighlight) ||
    pkg.cardFacilities
      .map((f) => cleanText(f.label))
      .filter(Boolean)
      .slice(0, 5)
      .join(" / ");
  const action = cleanText(pkg.cardButtonLabel) || (isWhatsapp ? "TANYA PAKET" : "LIHAT PAKET");

  const inner = (
    <>
      <div className="v3-flagship__media">
        {pkg.cardImage ? (
          <V3Image
            src={pkg.cardImage}
            alt={pkg.cardImageAlt || pkg.name}
            sizes="(max-width: 900px) 100vw, 34vw"
            fallbackText={`${pkg.name} ${pkg.cardLoc} ${pkg.cardHighlight}`}
          />
        ) : (
          <span>{fallbackLabel}</span>
        )}
        <i aria-hidden="true" />
      </div>
      <div className="v3-flagship__body">
        <p className="v3-flagship__tag">{tag}</p>
        <h3>{title}</h3>
        {desc ? <p className="v3-flagship__desc">{desc}</p> : null}
        <div className="v3-flagship__days">
          {pkg.cardDays.slice(0, 3).map((day, index) => (
            <span key={`${day.label}-${index}`}>
              <b>{day.label || `DAY ${index + 1}`}</b>
              {day.title}
            </span>
          ))}
          {pkg.cardDays.length === 0
            ? pkg.cardFacilities.slice(0, 3).map((f, index) => (
                <span key={`${f.label}-${index}`}>
                  <b>0{index + 1}</b>
                  {f.label}
                </span>
              ))
            : null}
        </div>
        <div className="v3-flagship__foot">
          <div>
            <small>{price?.label || "MULAI DARI"}</small>
            <strong>{price ? `${price.value}${price.unit ? ` ${price.unit}` : ""}` : "TANYA HARGA"}</strong>
            {price?.unit ? <em>{price.unit}</em> : null}
          </div>
          <span className="v3-flagship__cta">
            {action}
            <b>
              <Arrow />
            </b>
          </span>
        </div>
        <span className="v3-flagship__note">
          {pkg.cardDays.length > 0 ? `${pkg.cardDays.length} HARI ${Math.max(0, pkg.cardDays.length - 1)} MALAM` : "FLEKSIBEL"}
        </span>
      </div>
    </>
  );

  return isWhatsapp ? (
    <a className="v3-flagship" href={href} target="_blank" rel="noopener" data-reveal data-parallax="12">
      {inner}
    </a>
  ) : (
    <Link className="v3-flagship" href={href} data-reveal data-parallax="12">
      {inner}
    </Link>
  );
}

const STEPS = [
  { title: "PILIH RUTE", text: "Cek rute favorit, pilih tanggal, dan tanya slot lewat WhatsApp." },
  { title: "KONFIRMASI", text: "Kami kirim detail meeting point, itinerary, dan total biaya." },
  { title: "BERANGKAT", text: "Duduk manis, guide lokal antar ke spot paling estetik." },
];

export function V3BookingSteps({
  tag = "03 / CARA BOOKING",
  title = "3 LANGKAH,",
  accent = "LANGSUNG JALAN.",
  description = "Nggak pakai ribet. Pilih rute, chat, transfer, lalu ketemu di titik jemput.",
  steps,
}: {
  tag?: string;
  title?: string;
  accent?: string;
  description?: string;
  steps?: { title: string; text: string }[];
} = {}) {
  const items = steps && steps.length > 0 ? steps.slice(0, 3) : STEPS;
  return (
    <section className="v3-booking container" id="cara-booking" data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} desc={description} />
      <div className="v3-steps">
        {items.map(({ title: stepTitle, text }, index) => (
          <article className={`v3-step${index === 1 ? " is-butter" : ""}`} key={`${stepTitle}-${index}`}>
            <span>{`0${index + 1}`}</span>
            <i aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {index === 0 ? (
                  <>
                    <path d="M4 4h16v12H9l-5 4z" />
                    <path d="M8 8h8M8 12h5" />
                  </>
                ) : index === 1 ? (
                  <path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.14 1 5.86L12 16.9l-5.25 2.8 1-5.86L3.5 9.7l5.9-.9z" />
                ) : (
                  <>
                    <path d="M3 16.5V18a1 1 0 001 1h16a1 1 0 001-1v-1.5" />
                    <path d="M5 16.5V12l2-5h10l2 5v4.5" />
                    <path d="M7 16.5v2M17 16.5v2" />
                    <path d="M8.5 12h.01M15.5 12h.01" />
                  </>
                )}
              </svg>
            </i>
            <h3>{stepTitle}</h3>
            <p>{text}</p>
            <small>HOLIDAY BANYUWANGI</small>
          </article>
        ))}
      </div>
    </section>
  );
}

export function V3DetailItinerary({
  tag,
  title,
  accent,
  suffix,
  description,
  anchor,
  days,
}: {
  tag: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  anchor: string;
  days: ItineraryDayData[];
}) {
  if (days.length === 0) return null;
  return (
    <section className="v3-detail-section container" id={anchor} data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} suffix={suffix} desc={description} />
      <div className="v3-itinerary-grid">
        {days.map((day) => (
          <article className="v3-itinerary-card" key={day.id}>
            <header>
              <span>{day.emoji || "☀"}</span>
              <div>
                <small>{day.label}</small>
                <h3>{day.title}</h3>
              </div>
            </header>
            <ol>
              {day.items.map((item, index) => (
                <li key={`${day.id}-${index}`}>
                  <span>{item.time}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}

export function V3DetailFacilities({
  tag,
  title,
  accent,
  suffix,
  description,
  groups,
}: {
  tag: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  groups: FacilityGroupData[];
}) {
  if (groups.length === 0) return null;
  const ordered = [...groups].sort((a, b) => {
    const rank = (v: string) => (v.toLowerCase() === "include" ? 0 : 1);
    return rank(a.variant) - rank(b.variant);
  });
  return (
    <section className="v3-detail-section container" id="fasilitas" data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} suffix={suffix} desc={description} />
      <div className="v3-facility-grid">
        {ordered.map((group) => {
          const included = group.variant.toLowerCase() === "include";
          return (
            <article
              className={`v3-facility-card${included ? " is-include" : " is-exclude"}`}
              key={group.id}
            >
              <header>
                <span>
                  {included ? "INCLUDE" : "EXCLUDE"} / {group.items.length} ITEM
                </span>
                <h3>{group.title || (included ? "Yang termasuk" : "Belum termasuk")}</h3>
              </header>
              <ul>
                {group.items.map((item, index) => (
                  <li key={`${group.id}-${index}`}>
                    <i aria-hidden="true">{included ? "✓" : "×"}</i>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              <small>{included ? "SUDAH DIPIKIRKAN." : "TANPA BIAYA TERSEMBUNYI."}</small>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function V3DetailSchedule({
  tag,
  title,
  accent,
  suffix,
  description,
  anchor,
  items,
}: {
  tag: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  anchor: string;
  items: ScheduleItemData[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="v3-detail-section container" id={anchor} data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} suffix={suffix} desc={description} />
      <div className="v3-schedule-grid">
        {items.map((item) => (
          <article className="v3-schedule-card" key={item.id}>
            <div className="v3-schedule-card__date">
              <strong>{scheduleDateLabel(item)}</strong>
            </div>
            <div className="v3-schedule-card__copy">
              <small>SIAP BERANGKAT</small>
              <p>{item.description || "Tanggal tersedia. Chat untuk cek sisa slot."}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function V3DetailCalculator({
  tag,
  title,
  accent,
  suffix,
  description,
  simulationLabel,
  estimatorTitle,
  pricing,
  packageName,
  waLabel,
  waNumber,
  waMessage,
  waLink,
}: {
  tag: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  simulationLabel: string;
  estimatorTitle: string;
  pricing: PricingData | null;
  packageName: string;
  waLabel: string;
  waNumber: string;
  waMessage: string;
  waLink?: string | null;
}) {
  if (!pricing) return null;
  return (
    <section className="v3-detail-section v3-detail-section--calc" id="harga" data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} suffix={suffix} />
      <V3Calculator
        pricing={pricing}
        packageName={packageName}
        simulationLabel={simulationLabel}
        estimatorTitle={estimatorTitle}
        waLabel={waLabel}
        waNumber={waNumber}
        waMessage={waMessage}
        waLink={waLink}
        description={description}
      />
    </section>
  );
}

export function V3DetailGallery({
  tag,
  title,
  accent,
  suffix,
  description,
  images,
  sticker,
}: {
  tag: string;
  title: string;
  accent: string;
  suffix: string;
  description: string;
  images: { id: string; url: string; alt: string }[];
  sticker: string;
}) {
  if (images.length === 0) return null;
  return (
    <section className="v3-detail-section container" id="galeri" data-reveal>
      <V3SectionHead tag={tag} title={title} accent={accent} suffix={suffix} desc={description} />
      <div
        className={`v3-gallery is-count-${Math.min(images.length, 6)}${images.length === 1 ? " is-single" : ""}`}
      >
        {images.slice(0, 6).map((image, index) => (
          <figure key={image.id} className={`v3-gallery__item is-${index + 1}`}>
            <V3Image
              src={image.url}
              alt={image.alt}
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
              fallbackText={`${image.alt} ${sticker}`}
            />
          </figure>
        ))}
        <span className="v3-gallery__sticker">
          <b>REAL TRIP</b>
          {sticker}
        </span>
      </div>
    </section>
  );
}

const FALLBACK_NOTES = DEFAULT_TRIP_NOTES.map((note) => [note.label, note.text]);

export function V3TripNotes({
  notes,
}: {
  notes: { id: string; icon: string; text: string }[];
}) {
  const items =
    notes.length > 0
      ? notes.map((note, index) => [
          note.icon || ["NOTE", "INFO", "TIPS", "CEK"][index % 4],
          note.text,
        ])
      : FALLBACK_NOTES;
  return (
    <section className="v3-trip-notes" data-reveal>
      <div className="v3-trip-notes__head">
        <p>05 / TRIP NOTES</p>
        <h2>CATAT DULU.</h2>
      </div>
      <div className="v3-trip-notes__grid">
        {items.slice(0, 4).map(([label, text], index) => (
          <span key={`${label}-${index}`}>
            <i aria-hidden="true">{["▤", "◫", "☼", "↗"][index % 4]}</i>
            <b>{label}</b>
            <em>{text}</em>
          </span>
        ))}
      </div>
    </section>
  );
}
