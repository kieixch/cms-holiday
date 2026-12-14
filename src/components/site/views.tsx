import type { ReactNode } from "react";

import { PublicShell } from "./public-shell";
import { type CardContext, type PackageCardData } from "./package-card";
import { TypeCardGrid, type BenefitData, type TestimonialData, type TypeCardData } from "./home-blocks";
import {
  ExperienceSection,
  FinalHomeHero,
  FinalTestimonialGrid,
  FinalTestimonialHead,
  HomeTicker,
  SectionShell,
  StatementSection,
  V3SectionHead,
  VibeGrid,
  WhySection,
  type HomeVibeData,
} from "./home-v3";
import { InstagramGlyph } from "./instagram-glyph";
import { V3Reels } from "./v3-reels";
import { type PageCardData } from "./page-cards";
import { CtaBanner } from "./cta-banner";
import { composeWaMessage, safeHref, waButtonHref } from "@/lib/wa";
import type { FacilityGroupData, ItineraryDayData, ScheduleItemData } from "./package-sections";
import type { GalleryImageData, PricingData } from "./pricing-gallery";
import type { InstagramPostData } from "@/lib/instagram-feed";
import {
  V3BookingSteps,
  V3DetailCalculator,
  V3DetailFacilities,
  V3DetailGallery,
  V3DetailItinerary,
  V3DetailSchedule,
  V3Flagship,
  V3ListingSection,
  V3PageHero,
  V3TripNotes,
} from "./page-v3";

/**
 * Tampilan halaman publik yang dipakai dua tempat: route publik dan live
 * preview di panel admin.
 *
 * Dipisah dari `page.tsx` supaya keduanya benar-benar merender komponen yang
 * sama. Kalau view-nya hanya ada di route publik, preview akan menyimpang
 * sendiri begitu markup publik berubah — dan perubahan kecil seperti
 * `object-cover` tidak akan terlihat sampai audit gagal.
 *
 * Modul ini sengaja tidak memakai `import "server-only"` dan tidak menyentuh
 * Prisma. Semua prop-nya data biasa, jadi bisa di-render di server (halaman
 * publik) maupun di client (live preview admin) tanpa perbedaan hasil.
 */

/**
 * Cara membungkus satu section halaman.
 *
 * Route publik tidak mengoper apa pun, jadi `children` dirender polos dan
 * markup tetap sama persis dengan sebelumnya. Live preview di panel admin
 * mengoper fungsi yang membungkus tiap section dengan penanda `data-section`,
 * sehingga klik pada preview bisa dipetakan balik ke field di panel kiri.
 *
 * Nama section di sini harus sama dengan nilai `section` pada spec field.
 */
export type SectionWrap = (section: string, node: ReactNode) => ReactNode;

/** Bungkus tanpa mengubah apa pun — perilaku default route publik. */
export const identityWrap: SectionWrap = (_section, node) => node;

export type FooterData = Parameters<typeof PublicShell>[0]["footer"];
export type NavItem = { slug: string; label: string };

/**
 * Data kerangka halaman publik, tanpa `children`.
 *
 * Dipakai live preview panel admin untuk merender `<PublicShell>` sungguhan,
 * bukan potongan markup yang mirip. Karena bentuknya sama persis dengan props
 * `PublicShell`, perubahan di sana (mis. tambahan kolom di footer) otomatis
 * ikut terbawa dan preview tidak bisa diam-diam tertinggal.
 */
export type ShellData = Omit<Parameters<typeof PublicShell>[0], "children">;

/* ------------------------------------------------------------------ */
/* Beranda                                                             */
/* ------------------------------------------------------------------ */

export type HomeSettings = {
  waNumber: string;
  waMessage: string;
  /** Sapaan otomatis yang ditempel di depan pesan WhatsApp. */
  waGreeting: string;
  homeHeroBadges: string[];
  homeHeroTitle: string;
  homeHeroAccent: string;
  homeHeroSuffix: string;
  homeHeroText: string;
  homeHeroDecos: string[];
  /** Catatan kecil di samping badge hero V3. */
  homeHeroNote: string;
  /** Stiker rating di kanan atas hero V3. */
  homeHeroSticker: string;
  /** Foto latar hero beranda. Kosong = foto paket favorit pertama. */
  homeHeroImage: string | null;
  homeHeroImageAlt: string | null;
  homeHeroPrimaryLabel: string;
  /** Link rotator tombol WhatsApp utama hero beranda. Kosong = wa.me. */
  homeHeroWaLink: string;
  homeHeroSecondaryLabel: string;
  homeHeroSecondaryAnchor: string;
  homeExpTag: string;
  homeExpTitle: string;
  homeExpAccent: string;
  homeExpDesc: string;
  homeExpImages: string[];
  homeExpImageAlts: string[];
  homeExpPrimaryLabel: string;
  homeExpPrimaryAnchor: string;
  homeExpSecondaryLabel: string;
  homeExpSecondaryAnchor: string;
  homeExpEnabled: boolean;
  homeStatementText: string;
  homeStatementPhoto: string | null;
  homeStatementPhotoAlt: string | null;
  homeStatementEnabled: boolean;
  homeTickerText: string;
  homeTickerEnabled: boolean;
  homeTypesAnchor: string;
  homeTypesTag: string;
  homeTypesTitle: string;
  homeTypesAccent: string;
  homeTypesSuffix: string;
  homeTypesDesc: string;
  homeTypesSticker: string;
  homeTypesNote: string;
  /** Tampilkan seksi pilihan tipe trip. Hero & CTA selalu tampil. */
  homeTypesEnabled: boolean;
  homeVibeTag: string;
  homeVibeTitle: string;
  homeVibeAccent: string;
  homeVibeDesc: string;
  homeVibeSticker: string;
  homeVibeEnabled: boolean;
  homeFavTag: string;
  homeFavTitle: string;
  homeFavAccent: string;
  homeFavSuffix: string;
  homeFavDesc: string;
  /** Tampilkan seksi paket favorit. */
  homeFavEnabled: boolean;
  /** Kepala seksi kartu tautan halaman HTML (`/adm-cms-hb/halaman`, `scope: page`). */
  homePgTag: string;
  homePgTitle: string;
  homePgAccent: string;
  homePgSuffix: string;
  homePgDesc: string;
  homePgAnchor: string;
  /** Tampilkan seksi kartu halaman HTML. */
  homePgEnabled: boolean;
  homeGridColumns: number;
  homeBenefitsTag: string;
  homeBenefitsTitle: string;
  homeBenefitsAccent: string;
  homeBenefitsSuffix: string;
  homeBenefitsDesc: string;
  homeWhyImage: string | null;
  homeWhyImageAlt: string | null;
  homeWhySticker: string;
  homeWhyOverline: string;
  homeWhyOverlayTitle: string;
  homeWhyOverlayText: string;
  /** Tampilkan seksi keunggulan. */
  homeBenefitsEnabled: boolean;
  homeTestiTag: string;
  homeTestiTitle: string;
  homeTestiAccent: string;
  homeTestiSuffix: string;
  homeTestiDesc: string;
  homeTestiScore: string;
  homeTestiScoreNote: string;
  /** Tampilkan seksi testimoni. */
  homeTestiEnabled: boolean;
  /** Tag seksi feed Instagram. */
  homeIgTag: string;
  homeIgTitle: string;
  homeIgAccent: string;
  homeIgSuffix: string;
  /** Teks di samping logo pada baris brand seksi Instagram. */
  homeIgDesc: string;
  /** Tampilkan seksi feed Instagram. */
  homeIgEnabled: boolean;
  /** Kepala seksi galeri pengunjung (dikelola dari editor Beranda). */
  homeGalleryTag: string;
  homeGalleryTitle: string;
  homeGalleryAccent: string;
  homeGallerySuffix: string;
  homeGalleryDesc: string;
  homeGalleryAnchor: string;
  /** Kolom grid galeri pengunjung di desktop. */
  homeGalleryColumns: number;
  /** Tampilkan seksi galeri pengunjung. */
  homeGalleryEnabled: boolean;
  /** URL profil Instagram — tujuan logo dan baris deskripsi. */
  instagram: string;
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  ctaMessage: string;
  /** Nomor WhatsApp khusus banner CTA global. Kosong = waNumber. */
  ctaWaNumber: string;
  /** Sapaan otomatis khusus banner CTA global. Kosong = waGreeting. */
  ctaWaGreeting: string;
  /** Link rotator tombol banner CTA global. Kosong = wa.me. */
  ctaWaLink: string;
  /** Foto latar banner CTA. Kosong = gradasi hijau seperti semula. */
  ctaBackground: string | null;
};

export type HomeTypeCardData = TypeCardData & { name: string };

export type HomeBodyProps = {
  settings: HomeSettings;
  stats: { num: string; label: string }[];
  benefits: BenefitData[];
  testimonials: TestimonialData[];
  favorites: PackageCardData[];
  types: HomeTypeCardData[];
  vibes: HomeVibeData[];
  /**
   * Kartu halaman HTML mandiri yang dipilih admin tampil di beranda
   * (`/adm-cms-hb/halaman`). Opsional; kosong = seksi kartu tidak dirender.
   */
  pages?: PageCardData[];
  /**
   * Foto seksi "Galeri Pengunjung", dikelola dari editor Beranda. Kepala seksi
   * mengikuti `homeGalleryEnabled`; grid-nya kosong sampai foto ditambahkan.
   */
  gallery?: GalleryImageData[];
  /** Batch pertama feed Instagram asli untuk seksi "Feed Banyuwangi". */
  igPosts?: InstagramPostData[];
  /** Masih ada postingan setelah batch pertama? */
  igHasMore?: boolean;
  wrap?: SectionWrap;
};

/** Isi halaman beranda, tanpa header/footer. */
export function HomeBody({
  settings,
  benefits,
  testimonials,
  favorites,
  types,
  vibes,
  igPosts = [],
  igHasMore = false,
  wrap = identityWrap,
}: HomeBodyProps) {
  const heroMedia = settings.homeHeroImage
    ? { src: settings.homeHeroImage, alt: settings.homeHeroImageAlt ?? "" }
    : favorites[0]?.cardImage
      ? { src: favorites[0].cardImage, alt: favorites[0].cardImageAlt ?? "" }
      : undefined;
  const experienceSlides =
    settings.homeExpImages.length > 0
      ? settings.homeExpImages.map((src, index) => ({
          src,
          alt:
            settings.homeExpImageAlts[index]?.trim() ||
            "Trip experience Holiday Banyuwangi",
        }))
      : [
          {
            src: "/v3/design/experience.webp",
            alt: "Trip experience Holiday Banyuwangi",
          },
          {
            src: "/v3/gallery-4.webp",
            alt: "Sunset trip bareng squad",
          },
          {
            src: "/v3/ijen.webp",
            alt: "Kawah Ijen Holiday Banyuwangi",
          },
        ];
  const statementMedia = settings.homeStatementPhoto
    ? { src: settings.homeStatementPhoto, alt: settings.homeStatementPhotoAlt ?? "" }
    : favorites[2]?.cardImage
      ? { src: favorites[2].cardImage, alt: favorites[2].cardImageAlt ?? "" }
      : favorites[0]?.cardImage
        ? { src: favorites[0].cardImage, alt: favorites[0].cardImageAlt ?? "" }
        : undefined;
  const whyMedia = settings.homeWhyImage
    ? { src: settings.homeWhyImage, alt: settings.homeWhyImageAlt ?? "" }
    : favorites[3]?.cardImage
      ? { src: favorites[3].cardImage, alt: favorites[3].cardImageAlt ?? "" }
      : favorites[0]?.cardImage
        ? { src: favorites[0].cardImage, alt: favorites[0].cardImageAlt ?? "" }
        : undefined;

  return (
    <>
      {wrap(
        "hero",
        <FinalHomeHero
          badges={settings.homeHeroBadges}
          title={settings.homeHeroTitle}
          accent={settings.homeHeroAccent}
          note={settings.homeHeroNote}
          sticker={settings.homeHeroSticker}
          description={settings.homeHeroText}
          primaryLabel={settings.homeHeroPrimaryLabel}
          primaryHref={waButtonHref(
            settings.homeHeroWaLink,
            settings.waNumber,
            composeWaMessage(settings.waGreeting, settings.waMessage),
          )}
          secondaryLabel={settings.homeHeroSecondaryLabel}
          secondaryAnchor={settings.homeHeroSecondaryAnchor}
          media={heroMedia}
        />,
      )}

      {settings.homeExpEnabled
        ? wrap(
            "experience",
            <ExperienceSection
              tag={settings.homeExpTag}
              title={settings.homeExpTitle}
              accent={settings.homeExpAccent}
              description={settings.homeExpDesc}
              primaryLabel={settings.homeExpPrimaryLabel}
              primaryHref={
                settings.homeExpPrimaryAnchor
                  ? safeHref(settings.homeExpPrimaryAnchor)
                  : waButtonHref(
                      null,
                      settings.waNumber,
                      composeWaMessage(settings.waGreeting, settings.waMessage),
                    )
              }
              secondaryLabel={settings.homeExpSecondaryLabel}
              secondaryAnchor={settings.homeExpSecondaryAnchor}
              slides={experienceSlides}
            />,
          )
        : null}

      {settings.homeStatementEnabled
        ? wrap(
            "statement",
            <StatementSection text={settings.homeStatementText} media={statementMedia} />,
          )
        : null}

      {settings.homeTickerEnabled
        ? wrap("ticker", <HomeTicker text={settings.homeTickerText} />)
        : null}

      {settings.homeTypesEnabled
        ? wrap(
            "types",
            <SectionShell className="container v3-types" id={settings.homeTypesAnchor}>
              <V3SectionHead
                tag={settings.homeTypesTag}
                title={settings.homeTypesTitle}
                accent={settings.homeTypesAccent}
                suffix={settings.homeTypesSuffix}
                desc={settings.homeTypesDesc}
                sticker={settings.homeTypesSticker}
              />
              <TypeCardGrid items={types} />
              {settings.homeTypesNote ? (
                <p className="v3-types__note">{settings.homeTypesNote}</p>
              ) : null}
            </SectionShell>,
          )
        : null}

      {settings.homeVibeEnabled
        ? wrap(
            "vibe",
            <SectionShell className="container v3-vibe-section">
              <V3SectionHead
                tag={settings.homeVibeTag}
                title={settings.homeVibeTitle}
                accent={settings.homeVibeAccent}
                desc={settings.homeVibeDesc}
                sticker={settings.homeVibeSticker}
              />
              <VibeGrid items={vibes} />
            </SectionShell>,
          )
        : null}

      {settings.homeBenefitsEnabled
        ? wrap(
            "benefits",
            <WhySection
              tag={settings.homeBenefitsTag}
              title={settings.homeBenefitsTitle}
              accent={settings.homeBenefitsAccent}
              description={settings.homeBenefitsDesc}
              media={whyMedia}
              sticker={settings.homeWhySticker}
              overline={settings.homeWhyOverline}
              overlayTitle={settings.homeWhyOverlayTitle}
              overlayText={settings.homeWhyOverlayText}
              benefits={benefits}
            />,
          )
        : null}

      {settings.homeTestiEnabled
        ? wrap(
            "testimonials",
            <SectionShell className="v3-testimonials">
              <FinalTestimonialHead
                tag={settings.homeTestiTag}
                title={settings.homeTestiTitle}
                accent={settings.homeTestiAccent}
                description={settings.homeTestiDesc}
                score={settings.homeTestiScore}
                note={settings.homeTestiScoreNote}
              />
              <div className="container">
                <FinalTestimonialGrid items={testimonials} />
              </div>
            </SectionShell>,
          )
        : null}

      {settings.homeIgEnabled
        ? wrap(
            "instagram",
            <SectionShell className="container v3-ig" id="instagram">
              <header className="v3-head v3-ig__head">
                <div className="v3-head__copy">
                  {settings.homeIgTag ? (
                    <p className="v3-eyebrow">{settings.homeIgTag}</p>
                  ) : null}
                  <h2 className="v3-head__title">
                    {settings.homeIgTitle ? <span>{settings.homeIgTitle}</span> : null}
                    {settings.homeIgAccent ? (
                      <span className="v3-head__accent">{settings.homeIgAccent}</span>
                    ) : null}
                    {settings.homeIgSuffix ? <span>{settings.homeIgSuffix}</span> : null}
                  </h2>
                </div>
                <div className="v3-ig__aside">
                  {settings.homeIgDesc ? (
                    <p className="v3-head__desc">{settings.homeIgDesc}</p>
                  ) : null}
                  <a
                    className="v3-ig__handle"
                    href={safeHref(settings.instagram)}
                    target="_blank"
                    rel="noopener"
                  >
                    <InstagramGlyph size={15} />
                    <span>@HOLIDAY.BANYUWANGI</span>
                  </a>
                </div>
              </header>
              <V3Reels
                href={settings.instagram}
                initialPosts={igPosts}
                initialHasMore={igHasMore}
                tag="TAG @HOLIDAY.BANYUWANGI DI FOTO LIBURANMU / KIRIM DM BUAT JADWAL"
              />
            </SectionShell>,
          )
        : null}

      {wrap(
        "cta",
        <CtaBanner
          title={settings.ctaTitle}
          text={settings.ctaText}
          label={settings.ctaLabel}
          background={settings.ctaBackground}
          waNumber={settings.ctaWaNumber || settings.waNumber}
          waMessage={composeWaMessage(
            settings.ctaWaGreeting || settings.waGreeting,
            settings.ctaMessage || settings.waMessage,
          )}
          link={settings.ctaWaLink}
        />,
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Kategori / listing                                                  */
/* ------------------------------------------------------------------ */

function cleanLabel(value: string | null | undefined) {
  return (value ?? "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function priceFromPricing(pricing: PricingData | null) {
  if (!pricing) return "";
  const values = [
    ...pricing.rows.flatMap((row) => row.values.map((value) => value.value)),
    ...pricing.items.map((item) => item.value),
  ];
  const amounts = values
    .map((value) => Number((value ?? "").replace(/[^\d]/g, "")))
    .filter((amount) => Number.isFinite(amount) && amount > 0);
  if (amounts.length === 0) return "";
  return `Rp${Math.min(...amounts).toLocaleString("id-ID")}`;
}

function lowestPrice(packages: PackageCardData[]) {
  const amounts = packages
    .flatMap((pkg) => pkg.cardPrices.map((price) => Number(price.value.replace(/[^\d]/g, ""))))
    .filter((amount) => Number.isFinite(amount) && amount > 0);
  if (amounts.length === 0) return "";
  return `Rp${Math.min(...amounts).toLocaleString("id-ID")}`;
}

function countSpots(pkg: PackageBodyData) {
  const parts = new Set<string>();
  for (const day of pkg.itinerary) {
    for (const part of day.title.split(/[\/,&+]/)) {
      const label = cleanLabel(part);
      if (label.length > 2) parts.add(label.toLowerCase());
    }
  }
  return String(parts.size || Math.max(1, pkg.itinerary.length));
}

export type CategoryBodyData = {
  slug: string;
  name: string;
  navLabel: string;
  kind: string;
  gridColumns: number;
  heroBadges: string[];
  heroTitle: string;
  heroAccent: string;
  heroSuffix: string;
  /// Stiker pada foto hero. Kosong = jumlah rute/paket otomatis.
  heroSticker: string;
  heroDescription: string;
  heroDecos: string[];
  /// Foto latar cinematic kategori. Kosong berarti pakai foto paket pertama.
  heroImage: string | null;
  heroImageAlt: string | null;
  /** Link rotator tombol WhatsApp utama hero. Kosong = wa.me. */
  heroWaLink: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  ctaSecondaryAnchor: string;
  ctaMessage: string;
  /** Nomor WhatsApp khusus banner CTA halaman ini. Kosong = waNumber halaman/global. */
  ctaWaNumber: string;
  /** Sapaan otomatis khusus banner CTA halaman ini. Kosong = waGreeting halaman/global. */
  ctaWaGreeting: string;
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  /** Link rotator tombol banner CTA halaman ini. Kosong = wa.me. */
  ctaWaLink: string;
  /// Foto latar banner CTA halaman ini. Kosong = foto global (SiteSettings).
  ctaBackground: string | null;
  /** Nomor WhatsApp khusus kategori. Kosong = pakai nomor situs. */
  waNumber: string;
  /** Sapaan pesan otomatis khusus kategori. Kosong = pakai sapaan situs. */
  waGreeting: string;
  /** Pesan WhatsApp khusus kategori. Kosong = pakai pesan situs. */
  waMessage: string;
  listingTag: string;
  listingTitle: string;
  listingAccent: string;
  listingSuffix: string;
  listingDescription: string;
  listingAnchor: string;
  listingNoteIcon: string | null;
  listingNoteText: string | null;
  flagshipTag: string;
  flagshipFallbackLabel: string;
  stepsTag: string;
  stepsTitle: string;
  stepsAccent: string;
  stepsDescription: string;
  stepsTitleLines: string[];
  stepsTextLines: string[];
  pgAnchor: string;
  pgTag: string;
  pgTitle: string;
  pgAccent: string;
  pgSuffix: string;
  pgDesc: string;
  benefitsTag: string;
  benefitsTitle: string;
  benefitsAccent: string;
  benefitsSuffix: string;
  benefitsDescription: string;
  benefits: BenefitData[];
  packages: PackageCardData[];
};

export type CategoryBodyProps = {
  category: CategoryBodyData;
  waNumber: string;
  waMessage: string;
  /** Sapaan otomatis global (SiteSettings); kategori bisa menimpanya. */
  waGreeting?: string;
  /**
   * Foto latar banner CTA dari pengaturan global (SiteSettings) — dipakai
   * sebagai fallback saat kategori tidak punya latar sendiri.
   */
  ctaBackground?: string | null;
  /**
   * Kartu halaman HTML mandiri yang dipilih admin tampil di semua halaman
   * kategori (`/adm-cms-hb/halaman`). Opsional; kosong = seksi tidak dirender.
   */
  pages?: PageCardData[];
  wrap?: SectionWrap;
};

export function CategoryBody({
  category,
  waNumber,
  waMessage,
  waGreeting = "",
  ctaBackground,
  wrap = identityWrap,
}: CategoryBodyProps) {
  const isOpenTrip = category.kind === "OPEN_TRIP";
  const waTo = category.waNumber || waNumber;
  const waGreetingFinal = category.waGreeting || waGreeting;
  const heroWa = composeWaMessage(
    waGreetingFinal,
    category.waMessage || category.ctaMessage || waMessage,
  );
  const ctaWaTo = category.ctaWaNumber || waTo;
  const ctaWa = composeWaMessage(
    category.ctaWaGreeting || waGreetingFinal,
    category.ctaMessage || category.waMessage || waMessage,
  );
  const listingAnchor = category.listingAnchor || "paket";
  const secondaryAnchor = category.ctaSecondaryAnchor || listingAnchor;
  const heroHref = waButtonHref(category.heroWaLink, waTo, heroWa);
  const heroMedia = category.heroImage
    ? { src: category.heroImage, alt: category.heroImageAlt ?? "" }
    : category.packages[0]?.cardImage
      ? {
          src: category.packages[0].cardImage,
          alt: category.packages[0].cardImageAlt ?? "",
        }
      : undefined;
  const ctaMedia = category.ctaBackground ?? ctaBackground ?? heroMedia?.src;
  const minPrice = lowestPrice(category.packages);
  const flagship =
    category.packages.find((pkg) => pkg.isFeatured) ?? category.packages[0];
  const gridPackages =
    isOpenTrip && flagship
      ? category.packages.filter((pkg) => pkg.slug !== flagship.slug)
      : category.packages;
  const ctaTitle = cleanLabel(category.ctaTitle) || "SIAP JALAN?";
  const ctaText =
    cleanLabel(category.ctaText) ||
    "Chat kami untuk cek jadwal, kuota, dan rute yang paling pas untuk kamu.";
  const ctaLabel = cleanLabel(category.ctaLabel) || "CHAT WHATSAPP";
  const bookingSteps = category.stepsTitleLines
    .map((title, index) => ({
      title: cleanLabel(title),
      text: cleanLabel(category.stepsTextLines[index] ?? ""),
    }))
    .filter((step) => step.title || step.text)
    .slice(0, 3);

  return (
    <>
      {wrap(
        "hero",
        <V3PageHero
          mode="category"
          overline={cleanLabel(category.heroBadges[0]) || "HOLIDAY BANYUWANGI"}
          title={cleanLabel(category.heroTitle)}
          accent={cleanLabel(category.heroAccent)}
          suffix={cleanLabel(category.heroSuffix)}
          description={cleanLabel(category.heroDescription)}
          badges={category.heroBadges}
          image={heroMedia?.src}
          imageAlt={heroMedia?.alt ?? ""}
          fallbackImage={isOpenTrip ? "/v3/hero-open-trip.webp" : "/v3/hero-detail.webp"}
          primaryLabel={cleanLabel(category.ctaPrimaryLabel) || "TANYA WHATSAPP"}
          primaryHref={heroHref}
          secondaryLabel={cleanLabel(category.ctaSecondaryLabel)}
          secondaryAnchor={secondaryAnchor}
          stickerLabel={isOpenTrip ? "OPEN TRIP" : "PRIVATE"}
          stickerValue={
            cleanLabel(category.heroSticker) ||
            `${category.packages.length} ${isOpenTrip ? "RUTE" : "PAKET"}`
          }
          stickerNote={isOpenTrip ? "FLEXIBLE" : "PRIVATE"}
          priceLabel="MULAI DARI"
          priceValue={minPrice}
          priceUnit={minPrice ? "/ PAX" : ""}
        />,
      )}

      {wrap(
        "listing",
        <V3ListingSection
          tag={category.listingTag || (isOpenTrip ? "02 / PILIH RUTE" : "PILIH PAKET")}
          title={cleanLabel(category.listingTitle) || (isOpenTrip ? "PILIH RUTE." : "PILIH PAKET.")}
          accent={cleanLabel(category.listingAccent)}
          suffix={cleanLabel(category.listingSuffix)}
          description={cleanLabel(category.listingDescription)}
          anchor={listingAnchor}
          packages={gridPackages}
          waNumber={waTo}
          categoryLabel={cleanLabel(category.navLabel) || cleanLabel(category.heroTitle)}
          showFilters={isOpenTrip}
        />,
      )}

      {isOpenTrip && flagship
        ? wrap(
            "flagship",
            <V3Flagship
              pkg={flagship}
              waNumber={waTo}
              tag={cleanLabel(category.flagshipTag) || undefined}
              fallbackLabel={cleanLabel(category.flagshipFallbackLabel) || undefined}
            />,
          )
        : null}

      {isOpenTrip
        ? wrap(
            "steps",
            <V3BookingSteps
              tag={cleanLabel(category.stepsTag) || undefined}
              title={cleanLabel(category.stepsTitle) || undefined}
              accent={cleanLabel(category.stepsAccent) || undefined}
              description={cleanLabel(category.stepsDescription) || undefined}
              steps={bookingSteps}
            />,
          )
        : null}

      {wrap(
        "cta",
        <CtaBanner
          title={ctaTitle}
          text={ctaText}
          label={ctaLabel}
          background={ctaMedia}
          waNumber={ctaWaTo}
          waMessage={ctaWa}
          link={category.ctaWaLink}
        />,
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Detail paket                                                        */
/* ------------------------------------------------------------------ */

export type PackageBodyData = {
  slug: string;
  name: string;
  kind?: string;
  category?: { slug: string; navLabel: string };
  waMessage: string;
  /** Nomor WhatsApp khusus paket. Kosong = pakai nomor situs. */
  waNumber: string;
  /** Sapaan pesan otomatis khusus paket. Kosong = pakai sapaan situs. */
  waGreeting: string;
  heroBadges: string[];
  heroTitle: string;
  heroAccent: string;
  heroSuffix: string;
  /// Stiker pada foto hero. Kosong = durasi/tipe trip otomatis.
  heroSticker: string;
  heroDescription: string;
  heroDecos: string[];
  /// Foto latar cinematic paket. Kosong berarti pakai foto galeri pertama.
  heroImage: string | null;
  heroImageAlt: string | null;
  /** Link rotator tombol WhatsApp utama hero. Kosong = wa.me. */
  heroWaLink: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  ctaSecondaryAnchor: string;
  ctaMessage: string;
  /** Nomor WhatsApp khusus banner CTA paket ini. Kosong = waNumber paket/global. */
  ctaWaNumber: string;
  /** Sapaan otomatis khusus banner CTA paket ini. Kosong = waGreeting paket/global. */
  ctaWaGreeting: string;
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  /** Link rotator tombol banner CTA paket ini. Kosong = wa.me. */
  ctaWaLink: string;
  /// Foto latar banner CTA halaman ini. Kosong = foto global (SiteSettings).
  ctaBackground: string | null;
  jadwalTag: string;
  jadwalTitle: string;
  jadwalAccent: string;
  jadwalSuffix: string;
  jadwalDescription: string;
  jadwalAnchor: string;
  /** Tampilkan seksi jadwal; daftar tanggal tetap disimpan meski dimatikan. */
  jadwalEnabled: boolean;
  /** Jadwal keberangkatan; dirender di atas itinerary kalau tidak kosong. */
  schedule: ScheduleItemData[];
  itineraryTag: string;
  itineraryTitle: string;
  itineraryAccent: string;
  itinerarySuffix: string;
  itineraryDescription: string;
  itineraryAnchor: string;
  itineraryColumns: number;
  itinerary: ItineraryDayData[];
  facilityTag: string;
  facilityTitle: string;
  facilityAccent: string;
  facilitySuffix: string;
  facilityDescription: string;
  facilities: FacilityGroupData[];
  /**
   * Catatan paket (mis. syarat, policies, hal yang perlu dibawa).
   * Dirender sebagai section tersendiri di antara galeri dan CTA.
   */
  notes: { id: string; icon: string; text: string }[];
  pricingTag: string;
  pricingTitle: string;
  pricingAccent: string;
  pricingSuffix: string;
  pricingDescription: string;
  pricingCalculatorLabel: string;
  pricingEstimatorTitle: string;
  pricingWaLabel: string;
  pricingWaNumber: string;
  pricingWaGreeting: string;
  pricingWaMessage: string;
  pricingWaLink: string;
  pricing: PricingData | null;
  galleryTag: string;
  galleryTitle: string;
  galleryAccent: string;
  gallerySuffix: string;
  galleryDescription: string;
  galleryColumns: number;
  gallery: { id: string; url: string; alt: string }[];
};

export type PackageBodyProps = {
  pkg: PackageBodyData;
  waNumber: string;
  waMessage: string;
  /** Sapaan otomatis global (SiteSettings); paket bisa menimpanya. */
  waGreeting?: string;
  /** Foto latar banner CTA dari pengaturan global (SiteSettings). */
  ctaBackground?: string | null;
  wrap?: SectionWrap;
};

export function PackageBody({
  pkg,
  waNumber,
  waMessage,
  waGreeting = "",
  ctaBackground,
  wrap = identityWrap,
}: PackageBodyProps) {
  const waTo = pkg.waNumber || waNumber;
  const wa = composeWaMessage(pkg.waGreeting || waGreeting, pkg.waMessage || waMessage);
  const pricingWaTo = pkg.pricingWaNumber || waTo;
  const pricingWa = composeWaMessage(
    pkg.pricingWaGreeting || pkg.waGreeting || waGreeting,
    pkg.pricingWaMessage || pkg.waMessage || waMessage,
  );
  const ctaWaTo = pkg.ctaWaNumber || waTo;
  const ctaWaMsg = composeWaMessage(
    pkg.ctaWaGreeting || pkg.waGreeting || waGreeting,
    pkg.ctaMessage || pkg.waMessage || waMessage,
  );
  const itineraryAnchor = pkg.itineraryAnchor || "itinerary";
  const jadwalAnchor = pkg.jadwalAnchor || "jadwal";
  const showSchedule = pkg.jadwalEnabled && pkg.schedule.length > 0;
  const secondaryAnchor = pkg.ctaSecondaryAnchor || itineraryAnchor;
  const heroHref = waButtonHref(pkg.heroWaLink, waTo, wa);
  const heroMedia = pkg.heroImage
    ? { src: pkg.heroImage, alt: pkg.heroImageAlt ?? "" }
    : pkg.gallery[0]?.url
      ? { src: pkg.gallery[0].url, alt: pkg.gallery[0].alt ?? "" }
      : undefined;
  const ctaMedia = pkg.ctaBackground ?? ctaBackground ?? heroMedia?.src;
  const kind = pkg.kind === "OPEN_TRIP" ? "OPEN" : "PRIVATE";
  const tripMatch = pkg.name.match(/^paket trip\s+(\d+D\d+N)\s*(.*)$/i);
  const duration = tripMatch?.[1]?.toUpperCase();
  const heroTitle = duration ?? cleanLabel(pkg.heroTitle);
  const heroAccent =
    duration && tripMatch?.[2]
      ? `TRIP ${tripMatch[2].toUpperCase().replace(/\.$/, "")}.`
      : cleanLabel(pkg.heroAccent);
  const minPrice = priceFromPricing(pkg.pricing);
  const categoryLabel = cleanLabel(pkg.category?.navLabel) || (pkg.kind === "OPEN_TRIP" ? "Open Trip" : "Private Trip");
  const ctaTitle = cleanLabel(pkg.ctaTitle) || "SIAP BERANGKAT?";
  const ctaText =
    cleanLabel(pkg.ctaText) ||
    "Chat kami untuk cek tanggal, kuota, dan detail paket yang paling pas.";
  const ctaLabel = cleanLabel(pkg.ctaLabel) || "CHAT WHATSAPP";
  const hasPricing = Boolean(
    pkg.pricing && (pkg.pricing.rows.length > 0 || pkg.pricing.items.length > 0),
  );

  return (
    <>
      {wrap(
        "hero",
        <V3PageHero
          mode="package"
          overline={cleanLabel(pkg.heroBadges[0]) || categoryLabel}
          title={heroTitle}
          accent={heroAccent}
          suffix={cleanLabel(pkg.heroSuffix)}
          description={cleanLabel(pkg.heroDescription)}
          badges={pkg.heroBadges}
          image={heroMedia?.src}
          imageAlt={heroMedia?.alt ?? ""}
          fallbackImage="/v3/hero-detail.webp"
          primaryLabel={cleanLabel(pkg.ctaPrimaryLabel) || "BOOKING VIA WHATSAPP"}
          primaryHref={heroHref}
          secondaryLabel={cleanLabel(pkg.ctaSecondaryLabel)}
          secondaryAnchor={secondaryAnchor}
          stickerLabel={duration ? "DURASI" : "TIPE TRIP"}
          stickerValue={cleanLabel(pkg.heroSticker) || duration || kind}
          stickerNote={`${countSpots(pkg)} SPOT`}
          priceLabel="MULAI DARI"
          priceValue={minPrice || undefined}
          priceUnit={minPrice ? "/ PAX" : ""}
          breadcrumb={[
            { label: "HOME", href: "/" },
            ...(pkg.category
              ? [{ label: "PACKAGES", href: `/${pkg.category.slug}` }]
              : []),
            {
              label: cleanLabel(pkg.name)
                .replace(/^PAKET TRIP\s+/i, "")
                .toUpperCase(),
            },
          ]}
        />,
      )}

      {showSchedule
        ? wrap(
            "schedule",
            <V3DetailSchedule
              tag={cleanLabel(pkg.jadwalTag) || "JADWAL"}
              title={cleanLabel(pkg.jadwalTitle) || "JADWAL"}
              accent={cleanLabel(pkg.jadwalAccent) || "KEBERANGKATAN."}
              suffix={cleanLabel(pkg.jadwalSuffix)}
              description={cleanLabel(pkg.jadwalDescription)}
              anchor={jadwalAnchor}
              items={pkg.schedule}
            />,
          )
        : null}

      {pkg.itinerary.length > 0
        ? wrap(
            "itinerary",
            <V3DetailItinerary
              tag={cleanLabel(pkg.itineraryTag) || "01 / ITINERARY"}
              title={cleanLabel(pkg.itineraryTitle) || "DAY BY DAY."}
              accent={cleanLabel(pkg.itineraryAccent)}
              suffix={cleanLabel(pkg.itinerarySuffix)}
              description={cleanLabel(pkg.itineraryDescription)}
              anchor={itineraryAnchor}
              days={pkg.itinerary}
            />,
          )
        : null}

      {pkg.facilities.length > 0
        ? wrap(
            "facilities",
            <V3DetailFacilities
              tag={cleanLabel(pkg.facilityTag) || "02 / INCLUDE & EXCLUDE"}
              title={cleanLabel(pkg.facilityTitle) || "TRANSPARAN."}
              accent={cleanLabel(pkg.facilityAccent)}
              suffix={cleanLabel(pkg.facilitySuffix)}
              description={cleanLabel(pkg.facilityDescription)}
              groups={pkg.facilities}
            />,
          )
        : null}

      {hasPricing && pkg.pricing
        ? wrap(
            "pricing",
            <V3DetailCalculator
              tag={cleanLabel(pkg.pricingTag) || "03 / HARGA PAKET"}
              title={cleanLabel(pkg.pricingTitle) || "PILIH SESUAI"}
              accent={cleanLabel(pkg.pricingAccent) || "JUMLAH SQUAD."}
              suffix={cleanLabel(pkg.pricingSuffix)}
              description={cleanLabel(pkg.pricingDescription)}
              simulationLabel={cleanLabel(pkg.pricingCalculatorLabel)}
              estimatorTitle={cleanLabel(pkg.pricingEstimatorTitle)}
              pricing={pkg.pricing}
              packageName={pkg.name}
              waLabel={cleanLabel(pkg.pricingWaLabel)}
              waNumber={pricingWaTo}
              waMessage={pricingWa}
              waLink={pkg.pricingWaLink}
            />,
          )
        : null}

      {pkg.gallery.length > 0
        ? wrap(
            "gallery",
            <V3DetailGallery
              tag={cleanLabel(pkg.galleryTag) || "04 / GALLERY"}
              title={cleanLabel(pkg.galleryTitle) || "INTIP KESERUANNYA."}
              accent={cleanLabel(pkg.galleryAccent)}
              suffix={cleanLabel(pkg.gallerySuffix)}
              description={cleanLabel(pkg.galleryDescription)}
              images={pkg.gallery}
              sticker={categoryLabel.toUpperCase()}
            />,
          )
        : null}

      {wrap("notes", <V3TripNotes notes={pkg.notes} />)}

      {wrap(
        "cta",
        <CtaBanner
          title={ctaTitle}
          text={ctaText}
          label={ctaLabel}
          background={ctaMedia}
          waNumber={ctaWaTo}
          waMessage={ctaWaMsg}
          link={pkg.ctaWaLink}
        />,
      )}
    </>
  );
}

export type { PackageCardData, BenefitData, TestimonialData, TypeCardData, PricingData, ItineraryDayData, FacilityGroupData, ScheduleItemData, CardContext };