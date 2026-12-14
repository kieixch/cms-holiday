import type { Metadata } from "next";

import { CtaBanner } from "@/components/site/cta-banner";
import { JsonLd } from "@/components/site/json-ld";
import { PublicShell } from "@/components/site/public-shell";
import { V3ListingSection, V3PageHero } from "@/components/site/page-v3";
import {
  absoluteUrl,
  breadcrumbList,
  itemList,
  organizationGraph,
  pageOpenGraph,
  pageTwitter,
} from "@/lib/seo";
import { getCategoryPage, getNavItems, getSettings } from "@/lib/site";
import { composeWaMessage, waHref } from "@/lib/wa";

export const revalidate = 3600;

const PRIVATE_CATEGORY_SLUGS = [
  "private-trip-banyuwangi-half-day",
  "private-trip-banyuwangi-full-day",
  "private-trip-banyuwangi-2d1n",
  "private-trip-banyuwangi-3d2n",
  "private-trip-banyuwangi-4d3n",
];

const PATH = "/private-trip-banyuwangi";
const META_DESCRIPTION =
  "Paket private trip Banyuwangi dengan mobil AC, driver as guide, dan itinerary fleksibel. Half day sampai 4D3N.";

export const metadata: Metadata = {
  title: "Private Trip Banyuwangi",
  description: META_DESCRIPTION,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: pageOpenGraph({
    title: "Private Trip Banyuwangi",
    description: META_DESCRIPTION,
    path: PATH,
  }),
  twitter: pageTwitter({ title: "Private Trip Banyuwangi", description: META_DESCRIPTION }),
};

function priceAmount(value: string | null | undefined) {
  const digits = (value ?? "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

export default async function PrivateListingPage() {
  const [settings, nav, categories] = await Promise.all([
    getSettings(),
    getNavItems(),
    Promise.all(PRIVATE_CATEGORY_SLUGS.map((slug) => getCategoryPage(slug))),
  ]);

  if (!settings) throw new Error("SiteSettings belum diisi. Jalankan `pnpm db:seed`.");

  const available = categories.filter(
    (category): category is NonNullable<typeof category> => Boolean(category),
  );
  const halfDay = available.find((category) => category.slug.endsWith("half-day"));
  const fullDay = available.find((category) => category.slug.endsWith("full-day"));
  const multiDay = available.filter((category) => /-(?:2d1n|3d2n|4d3n)$/.test(category.slug));

  const packages = available.flatMap((category) => category.packages);
  const minAmount = Math.min(
    ...packages
      .flatMap((pkg) => pkg.cardPrices.map((price) => priceAmount(price.value)))
      .filter((amount) => Number.isFinite(amount) && amount > 0),
  );
  const minPrice = Number.isFinite(minAmount)
    ? `Rp${minAmount.toLocaleString("id-ID")}`
    : "";
  const totalPackages = packages.length;
  const halfDayPackages = halfDay?.packages ?? [];
  const fullDayPackages = fullDay?.packages ?? [];
  const multiDayPackages = multiDay.flatMap((category) => category.packages);
  const heroSource = halfDayPackages[0] ?? packages[0];
  const heroImage = heroSource?.cardImage ?? null;
  const heroAlt = heroSource?.cardImageAlt ?? "";
  const ctaImage = halfDay?.ctaBackground ?? heroImage ?? "/v3/hero-detail.webp";

  const waMessage = composeWaMessage(
    settings.waGreeting,
    settings.waMessage || "Halo, saya mau tanya paket private trip Banyuwangi.",
  );
  const chatHref = waHref(settings.waNumber, waMessage);

  const footer = {
    siteUrl: settings.siteUrl,
    email: settings.email,
    instagram: settings.instagram,
    tiktok: settings.tiktok,
    footerText: settings.footerText,
    footerHeading: settings.footerHeading,
    copyrightText: settings.copyrightText,
    footerMadeWith: settings.footerMadeWith,
    footerLocation: settings.footerLocation,
    footerHeart: settings.footerHeart,
    footerMomentImages: settings.footerMomentImages,
  };

  return (
    <>
      <JsonLd data={organizationGraph(settings)} />
      <JsonLd
        data={breadcrumbList([
          { name: "Beranda", path: "/" },
          { name: "Private Trip", path: PATH },
        ])}
      />
      <JsonLd
        data={itemList(
          "Private Trip Banyuwangi",
          packages.map((pkg) => ({ name: pkg.name, path: `/${pkg.slug}` })),
        )}
      />
      <PublicShell
        variant="category"
        path="/private-trip-banyuwangi"
        waNumber={settings.waNumber}
        waMessage={settings.waMessage}
        waGreeting={settings.waGreeting}
        stickyWaLabel={settings.stickyWaLabel}
        stickyWaLink={settings.stickyWaLink}
        headerWaLabel={settings.headerWaLabel}
        headerWaNumber={settings.headerWaNumber}
        headerWaGreeting={settings.headerWaGreeting}
        headerWaMessage={settings.headerWaMessage}
        headerWaLink={settings.headerWaLink}
        nav={nav}
        footer={footer}
      >
        <V3PageHero
          mode="category"
          overline={`PRIVATE TRIP / ${totalPackages} PAKET`}
          title="PRIVATE"
          accent="TRIP, BEBAS."
          suffix="MAU KEMANA?"
          description="Mobil private AC, driver as guide, dan itinerary yang bisa kamu atur. Half day sampai 4D3N."
          badges={[`PRIVATE TRIP / ${totalPackages} PAKET`, "MOBIL AC", "FLEXIBLE", "DRIVER GUIDE"]}
          image={heroImage}
          imageAlt={heroAlt}
          fallbackImage="/v3/hero-detail.webp"
          primaryLabel="CHAT WHATSAPP"
          primaryHref={chatHref}
          secondaryLabel="LIHAT PAKET"
          secondaryAnchor="paket-private"
          stickerLabel="PRIVATE"
          stickerValue={settings.privateHeroSticker.trim() || `${totalPackages} PAKET`}
          stickerNote="FLEXIBLE"
          priceLabel="MULAI DARI"
          priceValue={minPrice}
          priceUnit={minPrice ? "/ PAX" : ""}
        />

        <V3ListingSection
          tag="04 / HALF DAY"
          title={`HALF DAY / ${halfDayPackages.length} PAKET.`}
          accent=""
          suffix=""
          description="Setengah hari, satu destinasi, mobil private. Cocok buat sunrise, sunset, atau trip singkat."
          anchor="paket-private"
          packages={halfDayPackages}
          waNumber={settings.waNumber}
          categoryLabel="Half Day"
          showFilters={false}
          mobileTag={`04 / HALF DAY / ${halfDayPackages.length} PAKET`}
          mobileTitle="HALF DAY."
          mobileDescription="Setengah hari, satu destinasi, mobil private."
          note={null}
        />

        <V3ListingSection
          tag="05 / FULL DAY"
          title={`FULL DAY / ${fullDayPackages.length} PAKET.`}
          accent=""
          suffix=""
          description="Sehari penuh, 2-3 destinasi. Rute sudah disusun biar waktu nggak habis di jalan."
          anchor="full-day"
          packages={fullDayPackages}
          waNumber={settings.waNumber}
          categoryLabel="Full Day"
          showFilters={false}
          mobileTag={`05 / FULL DAY / ${fullDayPackages.length} PAKET`}
          mobileTitle="FULL DAY."
          mobileDescription="Sehari penuh, 2-3 destinasi. Rute sudah disusun."
          note={null}
        />

        <V3ListingSection
          tag="06 / MULTI DAY"
          title={`MULTI DAY / ${multiDayPackages.length} PAKET.`}
          accent=""
          suffix=""
          description="2D1N sampai 4D3N. Hotel, transport, dan rute lengkap sudah kami siapkan."
          anchor="multi-day"
          packages={multiDayPackages}
          waNumber={settings.waNumber}
          categoryLabel="Multi Day"
          showFilters={false}
          mobileTag={`06 / MULTI DAY / ${multiDayPackages.length} PAKET`}
          mobileTitle="MULTI DAY."
          mobileDescription="2D1N sampai 4D3N. Hotel dan rute lengkap."
          note="SEMUA HARGA MULAI DARI / PER PAX / TANYA KETERSEDIAAN"
        />

        <CtaBanner
          title="BEBAS KEMANA?"
          text="Mau itinerary sendiri, jam berangkat sendiri, atau request spot tersembunyi? Chat kami."
          label="CHAT KAMI"
          background={ctaImage}
          waNumber={settings.waNumber}
          waMessage={waMessage}
        />
      </PublicShell>
    </>
  );
}
