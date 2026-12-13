"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { waButtonHref } from "@/lib/wa";

import type { PackageCardData } from "./package-card";
import { V3Image } from "./v3-image";

const FILTERS = [
  { label: "SEMUA RUTE", terms: [] },
  { label: "IJEN", terms: ["ijen", "blue fire"] },
  { label: "BALURAN", terms: ["baluran", "savana"] },
  { label: "DJAWATAN", terms: ["djawatan", "de jawatan"] },
  { label: "KAWAH WURUNG", terms: ["wurung"] },
  { label: "PANTAI", terms: ["pantai", "pulau merah", "green island", "mustika", "bangsring"] },
];

function cleanText(value: string | null | undefined) {
  return (value ?? "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function Arrow() {
  return (
    <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <path d="M0 6h15M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function RouteCard({
  pkg,
  waNumber,
  categoryLabel,
}: {
  pkg: PackageCardData;
  waNumber: string;
  categoryLabel: string;
}) {
  const isWhatsapp = pkg.cardLinkMode === "whatsapp";
  const href = isWhatsapp
    ? waButtonHref(pkg.cardWaLink, waNumber, pkg.waMessage)
    : `/${pkg.slug}/`;
  const price = pkg.cardPrices[0];
  const loc = cleanText(pkg.cardLoc);
  const rating = cleanText(pkg.cardRating).replace(/\s*review\b/i, "").trim();
  const badge = cleanText(pkg.cardTag) || categoryLabel;
  const desc =
    cleanText(pkg.cardHighlight) ||
    pkg.cardDays
      .map((d) => cleanText(d.title))
      .filter(Boolean)
      .slice(0, 2)
      .join(" / ") ||
    pkg.cardFacilities
      .map((f) => cleanText(f.label))
      .filter(Boolean)
      .slice(0, 3)
      .join(" · ");
  const action = cleanText(pkg.cardButtonLabel) || (isWhatsapp ? "TANYA JADWAL" : "LIHAT DETAIL");

  const inner = (
    <>
      <div className={`v3-route-card__media${pkg.cardImage ? "" : " is-empty"}`}>
        {pkg.cardImage ? (
          <V3Image
            src={pkg.cardImage}
            alt={pkg.cardImageAlt || pkg.name}
            sizes="(max-width: 760px) 100vw, 33vw"
            fallbackText={`${pkg.name} ${pkg.cardLoc} ${pkg.cardHighlight}`}
          />
        ) : (
          <span>FOTO PAKET</span>
        )}
        <span className="v3-route-card__badge">{badge}</span>
        {loc ? <span className="v3-route-card__loc">{loc}</span> : null}
      </div>
      <div className="v3-route-card__body">
        <div className="v3-route-card__topline">
          <span>{rating || "LOKAL TRIP"}</span>
          <span>{pkg.cardDays.length > 0 ? `${pkg.cardDays.length} HARI` : "FLEKSIBEL"}</span>
        </div>
        <h3>{pkg.name}</h3>
        {desc ? <p>{desc}</p> : null}
        <div className="v3-route-card__foot">
          <span className="v3-route-card__price">
            <small>{price?.label || "MULAI DARI"}</small>
            <strong>{price ? `${price.value}${price.unit ? ` ${price.unit}` : ""}` : "TANYA HARGA"}</strong>
          </span>
          <span className="v3-route-card__action">
            {action}
            <b>
              <Arrow />
            </b>
          </span>
        </div>
      </div>
    </>
  );

  if (isWhatsapp) {
    return (
      <a className="v3-route-card" href={href} target="_blank" rel="noopener">
        {inner}
      </a>
    );
  }

  return (
    <Link className="v3-route-card" href={href}>
      {inner}
    </Link>
  );
}

export function V3Listing({
  packages,
  waNumber,
  categoryLabel,
  showFilters = false,
}: {
  packages: PackageCardData[];
  waNumber: string;
  categoryLabel: string;
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState(FILTERS[0].label);
  const shown = useMemo(() => {
    const active = FILTERS.find((item) => item.label === filter);
    if (!active || active.terms.length === 0) return packages;
    return packages.filter((pkg) => {
      const haystack = [
        pkg.name,
        pkg.cardLoc,
        pkg.cardTag,
        pkg.cardHighlight,
        ...pkg.cardDays.map((d) => d.title),
        ...pkg.cardFacilities.map((f) => f.label),
      ]
        .map((v) => cleanText(v))
        .join(" ")
        .toLowerCase();
      return active.terms.some((term) => haystack.includes(term));
    });
  }, [filter, packages]);

  return (
    <div className="v3-listing">
      {showFilters ? (
        <div className="v3-listing__filters" aria-label="Filter rute">
          {FILTERS.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`v3-filter${filter === item.label ? " is-active" : ""}`}
              onClick={() => setFilter(item.label)}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
      <div className="v3-route-grid">
        {shown.map((pkg) => (
          <RouteCard
            key={pkg.slug}
            pkg={pkg}
            waNumber={waNumber}
            categoryLabel={categoryLabel}
          />
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="v3-listing__empty">Belum ada rute untuk filter ini. Coba pilih “Semua Rute”.</p>
      ) : null}
    </div>
  );
}
