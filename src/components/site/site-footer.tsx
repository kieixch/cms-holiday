import Image from "next/image";

import { LogoImage } from "./logo";
import { imageUnoptimized } from "@/lib/media";
import { mailtoHref, safeHref } from "@/lib/wa";

const DEFAULT_FOOTER_MOMENTS = [
  "/v3/design/footer-moment-1.webp",
  "/v3/design/footer-moment-2.webp",
  "/v3/design/footer-moment-3.webp",
];

function InstagramIcon() {
  return (
    <svg
      className="hbgl-social-ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <line x1="17.6" y1="6.4" x2="17.61" y2="6.4" />
    </svg>
  );
}

function TiktokIcon() {
  return (
    <svg className="hbgl-social-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      className="hbgl-social-ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="3.5" />
      <path d="m22 7-9.5 6a1 1 0 0 1-.96 0L2 7" />
    </svg>
  );
}

export type SiteFooterData = {
  siteUrl: string;
  email: string;
  instagram: string;
  tiktok: string;
  footerText: string;
  footerHeading: string;
  copyrightText: string;
  footerMadeWith: string;
  footerLocation: string;
  footerHeart: string;
  footerMomentImages: string[];
};

/**
 * Footer publik.
 *
 * Hanya beranda yang memakai blok logo SVG (`footer-logo-wrap`); halaman lain
 * memakai judul teks `footerHeading`. Karena itu penanda logo lewat prop
 * `showLogo`, bukan lewat pengaturan global.
 */
export function SiteFooter({
  data,
  nav = [],
  waHref = "",
  waNumber = "",
}: {
  data: SiteFooterData;
  nav?: { slug: string; label: string }[];
  waHref?: string;
  waNumber?: string;
}) {
  const headingLines = data.footerHeading.split(/\r?\n/).filter(Boolean);
  const instagramHandle = data.instagram.match(/instagram\.com\/([^/?#]+)/i)?.[1];
  const [copyrightMain, ...copyrightRest] = data.copyrightText.split(/\s+\/\s+/);
  const footerMoments =
    data.footerMomentImages.length > 0
      ? data.footerMomentImages.slice(0, 3)
      : DEFAULT_FOOTER_MOMENTS;

  return (
    <footer className="site-footer">
      <svg
        className="site-footer__wave"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M0 24C115.2 -8 230.4 -8 360 24C475.2 56 590.4 56 720 24C835.2 -8 950.4 -8 1080 24C1195.2 56 1310.4 56 1440 24L1440 64L0 64L0 24Z" />
      </svg>
      <span className="site-footer__blob" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <LogoImage />
            </div>
            <p className="footer-brand__heading">
              {headingLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <p>{data.footerText}</p>
            <span className="footer-brand__made">
              {data.footerMadeWith} {data.footerHeart} {data.footerLocation}
            </span>
            <div className="footer-brand__social">
              <a href={safeHref(data.instagram)} target="_blank" rel="noopener" aria-label="Instagram">
                <InstagramIcon />
                <span>Instagram</span>
              </a>
              <a href={safeHref(data.tiktok)} target="_blank" rel="noopener" aria-label="TikTok">
                <TiktokIcon />
                <span>TikTok</span>
              </a>
              <a href={safeHref(mailtoHref(data.email))} aria-label="Email">
                <EmailIcon />
                <span>Email</span>
              </a>
            </div>
          </div>
          <div className="footer-col footer-col--trip">
            <span className="footer-col__title">TRIP</span>
            {nav.map((item) => (
              <a key={item.slug} href={`/${item.slug}/`}>
                {item.label.replace(/^Private\s+/i, "")}
              </a>
            ))}
          </div>
          <div className="footer-col footer-col--contact">
            <span className="footer-col__title">KONTAK</span>
            {waNumber ? (
              <a href={safeHref(waHref)} target="_blank" rel="noopener">
                WA {waNumber}
              </a>
            ) : null}
            <a href={safeHref(mailtoHref(data.email))}>{data.email}</a>
            <a href={safeHref(data.instagram)} target="_blank" rel="noopener">
              {instagramHandle ? `@${instagramHandle}` : "Instagram"}
            </a>
            {waHref ? (
              <a className="v3-btn v3-btn--butter footer-cta" href={waHref} target="_blank" rel="noopener">
                CHAT WHATSAPP
                <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false">
                  <path d="M0 6h15M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </a>
            ) : null}
          </div>
        </div>
        <div className="footer-moments">
          <span className="footer-moments__title">TRIP MOMENTS</span>
          <div className="footer-moments__grid">
            {footerMoments.map((src, index) => (
              <span key={`${src}-${index}`}>
                <Image
                  src={src}
                  alt=""
                  width={216}
                  height={208}
                  sizes="108px"
                  unoptimized={imageUnoptimized(src)}
                />
              </span>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            {copyrightMain}
            {copyrightRest.length > 0 ? (
              <span className="footer-copyright-rest"> / {copyrightRest.join(" / ")}</span>
            ) : null}
          </span>
        </div>
      </div>
    </footer>
  );
}

/** Tombol WhatsApp melayang di kanan bawah, ada di semua halaman. */
export function StickyWa({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="sticky-wa" target="_blank" rel="noopener">
      💬 <span className="label">{label}</span>
    </a>
  );
}
