import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogoImage } from "./logo";
import { MenuToggle } from "./menu-toggle";
import { PageNavigator } from "./page-navigator";
import { ScrollReveal } from "./scroll-reveal";
import { SiteFooter, StickyWa, type SiteFooterData } from "./site-footer";
import { waButtonHref, composeWaMessage } from "@/lib/wa";

export type PublicShellProps = {
  /** Modifier CSS: home | category | opentrip | package. */
  variant: "home" | "category" | "opentrip" | "package";
  path?: string;
  waNumber: string;
  waMessage: string;
  /** Sapaan otomatis global yang ditempel di depan pesan WhatsApp. */
  waGreeting?: string;
  /**
   * Label tombol melayang. Kosong = label bawaan "Chat Sekarang" (lihat
   * `StickyWa` di Pengaturan admin).
   */
  stickyWaLabel?: string;
  /** Link rotator tombol melayang. Kosong = wa.me seperti biasa. */
  stickyWaLink?: string;
  /** Label tombol WhatsApp navbar. Kosong = "TANYA WHATSAPP". */
  headerWaLabel?: string;
  /** Isian khusus tombol navbar; kosong = memakai nilai WhatsApp utama. */
  headerWaNumber?: string;
  headerWaGreeting?: string;
  headerWaMessage?: string;
  /** Link rotator tombol navbar. Kosong = wa.me seperti biasa. */
  headerWaLink?: string;
  nav: { slug: string; label: string }[];
  footer: SiteFooterData;
  children: ReactNode;
};

/** Logo selalu kembali ke Beranda situs ini, bukan ke URL WordPress. */
const HOME_HREF = "/";

/**
 * Kerangka satu halaman publik: wrapper `.hb2d1n`, header, isi, footer, dan
 * tombol WhatsApp melayang — persis urutan markup legacy.
 *
 * Semua halaman memakai logo SVG penuh (`brand-logo-wrap`) supaya seragam;
 * markup legacy hanya memakai emoji (`brand-logo`) di non-beranda — diabaikan
 * lewat MISSING_ALLOW di audit-markup.mjs.
 */
export function PublicShell({
  variant,
  path,
  waNumber,
  waMessage,
  waGreeting = "",
  stickyWaLabel,
  stickyWaLink,
  headerWaLabel,
  headerWaNumber,
  headerWaGreeting,
  headerWaMessage,
  headerWaLink,
  nav,
  footer,
  children,
}: PublicShellProps) {
  const stickyMessage = composeWaMessage(waGreeting, waMessage);
  const waHref = waButtonHref(stickyWaLink, waNumber, stickyMessage);
  const headerMessage = composeWaMessage(
    headerWaGreeting || waGreeting,
    headerWaMessage || waMessage,
  );
  const headerHref = waButtonHref(headerWaLink, headerWaNumber || waNumber, headerMessage);
  const headerLabel = headerWaLabel?.trim() || "TANYA WHATSAPP";

  return (
    <div className={`hb2d1n hb2d1n--${variant}`}>
      <header className="site-header">
        <div className="header-inner">
          <BrandLogoImage href={HOME_HREF} />
          <nav className="main-nav" id="hbNav">
            {nav.map((item) => (
              <Link key={item.slug} href={`/${item.slug}/`}>
                {/* Span label: di popup menu hanya teks yang mengecil-besar
                    saat hover (zoom), sementara area klik tetap selebar menu.
                    Semua halaman memakai label yang sama dengan beranda. */}
                <span className="main-nav__label">{item.label}</span>
              </Link>
            ))}
          </nav>
          <a className="header-cta" href={headerHref} target="_blank" rel="noopener">
            {headerLabel}
            <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false">
              <path d="M0 6h15M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </a>
          <MenuToggle />
        </div>
      </header>

      <div className="hb-page" data-page-path={path}>{children}</div>

      <SiteFooter
        data={footer}
        nav={nav}
        waHref={waHref}
        waNumber={waNumber}
      />
      <StickyWa href={waHref} label={stickyWaLabel?.trim() || "Chat Sekarang"} />
      <ScrollReveal />
      <PageNavigator />
    </div>
  );
}
