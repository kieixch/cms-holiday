import type { Field } from "./fields";
import { flattenSections, type FieldSection } from "./sections";

/**
 * Tombol on/off satu seksi beranda.
 *
 * Hero dan CTA tidak memakainya — keduanya selalu tampil. Untuk seksi lain,
 * checkbox ini yang menyembunyikan/menampilkan seluruh blok di beranda.
 */
function sectionToggle(name: string): Field {
  return {
    kind: "boolean",
    name,
    label: "Tampilkan seksi ini",
    width: "full",
    help: "Hilangkan centang untuk menyembunyikan seksi ini dari beranda.",
  };
}

/**
 * Spec form untuk halaman beranda.
 *
 * Isi beranda terbagi dua: kolom `SiteSettings` (`homeHero*`, `cta*`) dan tiga
 * tabel terpisah (`HomeStat`, `Benefit` dengan `isHomepage`, `Testimonial`).
 * Semuanya dikumpulkan di sini supaya satu form bisa menyunting seluruh
 * beranda, dan `id` tiap section tetap cocok dengan penanda `data-section` di
 * live preview.
 *
 * Kolom `SiteSettings` yang tidak ada di spec — identitas situs, kontak, footer
 * — sengaja tidak ikut: itu bagian pengaturan umum, bukan isi beranda.
 */
export const homeSections: FieldSection[] = [
  {
    id: "hero",
    title: "Hero",
    fields: [
      { kind: "text", name: "homeHeroBadges", label: "Badge", list: true, width: "half" },
      { kind: "text", name: "homeHeroTitle", label: "Judul", required: true, width: "half" },
      { kind: "text", name: "homeHeroAccent", label: "Kata aksen", width: "half" },
      { kind: "textarea", name: "homeHeroText", label: "Deskripsi", rows: 3, width: "full" },
      { kind: "text", name: "homeHeroNote", label: "Catatan kecil", width: "half" },
      { kind: "text", name: "homeHeroSticker", label: "Stiker rating", width: "half" },
      {
        kind: "image",
        name: "homeHeroImage",
        label: "Latar belakang",
        empty: "null",
        width: "half",
        help: "Opsional. Menimpa foto paket favorit pertama sebagai foto latar hero beranda.",
      },
      {
        kind: "text",
        name: "homeHeroImageAlt",
        label: "Alt latar belakang",
        empty: "null",
        width: "half",
        help: "Deskripsi singkat foto latar. Relevan untuk pembaca layar dan SEO.",
      },
      { kind: "text", name: "homeHeroPrimaryLabel", label: "Tombol utama", width: "half" },
      {
        kind: "text",
        name: "homeHeroWaLink",
        label: "Link rotator tombol utama",
        width: "half",
        help: "Opsional. Link alternatif (mis. Bitly) yang menggantikan wa.me untuk tombol WhatsApp hero. Kosongkan untuk memakai nomor WhatsApp situs.",
      },
      {
        kind: "text",
        name: "waNumber",
        label: "Nomor WhatsApp",
        placeholder: "628133111543",
        width: "half",
        disabledWhen: "homeHeroWaLink",
        help: "Nomor WhatsApp seluruh situs. Kosong = nomor bawaan.",
      },
      {
        kind: "text",
        name: "waGreeting",
        label: "Sapaan pesan otomatis",
        width: "half",
        disabledWhen: "homeHeroWaLink",
        help: 'Ditempel di depan pesan WhatsApp, mis. "Halo". Kosong = tanpa sapaan.',
      },
      {
        kind: "textarea",
        name: "waMessage",
        label: "Pesan WhatsApp",
        rows: 2,
        width: "full",
        disabledWhen: "homeHeroWaLink",
        help: "Pesan default tombol WhatsApp situs, kecuali ditimpa di halaman kategori/paket.",
      },
      { kind: "text", name: "homeHeroSecondaryLabel", label: "Tombol sekunder", width: "half" },
      { kind: "text", name: "homeHeroSecondaryAnchor", label: "Anchor tombol sekunder", width: "half" },
    ],
  },
  {
    id: "experience",
    title: "Pengalaman Holiday",
    fields: [
      sectionToggle("homeExpEnabled"),
      { kind: "text", name: "homeExpTag", label: "Tag", width: "half" },
      { kind: "text", name: "homeExpTitle", label: "Judul", width: "half" },
      { kind: "text", name: "homeExpAccent", label: "Kata aksen", width: "half" },
      { kind: "textarea", name: "homeExpDesc", label: "Deskripsi", rows: 3, width: "full" },
      {
        kind: "image",
        name: "homeExpImages",
        label: "Foto carousel",
        multiple: true,
        width: "full",
        help: "Pilih beberapa foto. Urutannya mengikuti urutan pilihan. Kosong = tiga foto bawaan.",
      },
      {
        kind: "strings",
        name: "homeExpImageAlts",
        label: "Alt tiap foto (satu per baris)",
        width: "full",
        help: "Urutan alt disamakan dengan urutan foto. Baris kosong memakai alt bawaan.",
      },
      { kind: "text", name: "homeExpPrimaryLabel", label: "Tombol utama", width: "half" },
      {
        kind: "text",
        name: "homeExpPrimaryAnchor",
        label: "Link tombol utama",
        width: "half",
        help: "Kosong = WhatsApp. Bisa diisi URL atau anchor.",
      },
      { kind: "text", name: "homeExpSecondaryLabel", label: "Tombol sekunder", width: "half" },
      { kind: "text", name: "homeExpSecondaryAnchor", label: "Anchor tombol sekunder", width: "half" },
    ],
  },
  {
    id: "statement",
    title: "Statement Besar",
    fields: [
      sectionToggle("homeStatementEnabled"),
      { kind: "textarea", name: "homeStatementText", label: "Teks statement", rows: 3, width: "full" },
      {
        kind: "image",
        name: "homeStatementPhoto",
        label: "Foto",
        empty: "null",
        width: "half",
      },
      { kind: "text", name: "homeStatementPhotoAlt", label: "Alt foto", empty: "null", width: "half" },
    ],
  },
  {
    id: "ticker",
    title: "Ticker Berjalan",
    fields: [
      sectionToggle("homeTickerEnabled"),
      {
        kind: "textarea",
        name: "homeTickerText",
        label: "Teks ticker",
        rows: 2,
        width: "full",
        help: "Pisahkan tiap frasa dengan tanda /.",
      },
    ],
  },
  {
    id: "types",
    title: "Pilihan Tipe Trip",
    help: "Kartu tipe diambil dari setiap kategori. Isinya disunting di halaman tiap kategori.",
    fields: [
      sectionToggle("homeTypesEnabled"),
      { kind: "text", name: "homeTypesAnchor", label: "Anchor seksi", width: "half" },
      { kind: "text", name: "homeTypesTag", label: "Tag", width: "half" },
      { kind: "text", name: "homeTypesTitle", label: "Judul", width: "half" },
      { kind: "text", name: "homeTypesAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "homeTypesSuffix", label: "Kata akhiran", width: "half" },
      { kind: "textarea", name: "homeTypesDesc", label: "Deskripsi", rows: 2, width: "full" },
      { kind: "text", name: "homeTypesSticker", label: "Stiker", width: "half" },
      { kind: "text", name: "homeTypesNote", label: "Catatan bawah", width: "half" },
    ],
  },
  {
    id: "vibe",
    title: "Vibe Check",
    help: "Kartu suasana trip. Ikon bisa diisi sunrise, pantai, hutan, atau snorkeling.",
    fields: [
      sectionToggle("homeVibeEnabled"),
      { kind: "text", name: "homeVibeTag", label: "Tag", width: "half" },
      { kind: "text", name: "homeVibeTitle", label: "Judul", width: "half" },
      { kind: "text", name: "homeVibeAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "homeVibeSticker", label: "Stiker", width: "half" },
      { kind: "textarea", name: "homeVibeDesc", label: "Deskripsi", rows: 2, width: "full" },
      {
        kind: "repeater",
        name: "vibes",
        label: "Kartu vibe",
        width: "full",
        itemTitleField: "title",
        children: [
          { kind: "text", name: "icon", label: "Ikon", width: "third", placeholder: "sunrise" },
          { kind: "text", name: "title", label: "Judul", required: true, width: "two-thirds" },
          { kind: "text", name: "subtitle", label: "Subjudul", width: "half" },
          { kind: "text", name: "price", label: "Harga", width: "half", placeholder: "MULAI 190K" },
          { kind: "text", name: "href", label: "Link", width: "full", placeholder: "/open-trip-banyuwangi" },
        ],
      },
    ],
  },
  {
    id: "benefits",
    title: "Kenapa Kami",
    fields: [
      sectionToggle("homeBenefitsEnabled"),
      { kind: "text", name: "homeBenefitsTag", label: "Tag", width: "half" },
      { kind: "text", name: "homeBenefitsTitle", label: "Judul", width: "half" },
      { kind: "text", name: "homeBenefitsAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "homeBenefitsSuffix", label: "Kata akhiran", width: "half" },
      { kind: "textarea", name: "homeBenefitsDesc", label: "Deskripsi", rows: 2, width: "full" },
      {
        kind: "image",
        name: "homeWhyImage",
        label: "Foto besar",
        empty: "null",
        width: "half",
      },
      { kind: "text", name: "homeWhyImageAlt", label: "Alt foto", empty: "null", width: "half" },
      { kind: "text", name: "homeWhySticker", label: "Stiker foto", width: "half" },
      { kind: "text", name: "homeWhyOverline", label: "Overline foto", width: "half" },
      { kind: "text", name: "homeWhyOverlayTitle", label: "Judul overlay", width: "half" },
      { kind: "text", name: "homeWhyOverlayText", label: "Teks overlay", width: "half" },
      {
        kind: "repeater",
        name: "benefits",
        label: "Daftar keunggulan beranda",
        width: "full",
        itemTitleField: "title",
        help: "Hanya keunggulan beranda. Keunggulan tiap kategori disunting di halaman kategorinya.",
        children: [
          { kind: "text", name: "icon", label: "Ikon", width: "third", placeholder: "🏔" },
          { kind: "text", name: "title", label: "Judul", required: true, width: "two-thirds" },
          { kind: "textarea", name: "description", label: "Deskripsi", rows: 2, width: "full" },
        ],
      },
    ],
  },
  {
    id: "testimonials",
    title: "Testimoni",
    fields: [
      sectionToggle("homeTestiEnabled"),
      { kind: "text", name: "homeTestiTag", label: "Tag", width: "half" },
      { kind: "text", name: "homeTestiTitle", label: "Judul", width: "half" },
      { kind: "text", name: "homeTestiAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "homeTestiSuffix", label: "Kata akhiran", width: "half" },
      { kind: "textarea", name: "homeTestiDesc", label: "Deskripsi", rows: 2, width: "full" },
      { kind: "text", name: "homeTestiScore", label: "Skor besar", width: "half" },
      { kind: "text", name: "homeTestiScoreNote", label: "Catatan skor", width: "half" },
      {
        kind: "repeater",
        name: "testimonials",
        label: "Testimoni",
        width: "full",
        itemTitleField: "author",
        children: [
          {
            kind: "number",
            name: "stars",
            label: "Bintang",
            width: "third",
            min: 0,
            max: 5,
          },
          { kind: "text", name: "quote", label: "Kutipan", required: true, width: "two-thirds" },
          { kind: "text", name: "author", label: "Nama", width: "half" },
          { kind: "text", name: "location", label: "Kota", width: "half" },
        ],
      },
    ],
  },
  {
    id: "instagram",
    title: "Feed Instagram",
    help: "Grid mengambil postingan terbaru dari Instagram lewat Meta Graph API dan menyimpannya otomatis — isi `IG_USER_ID` + `IG_ACCESS_TOKEN` di .env. Tanpa keduanya, kepala seksi dan baris brand tetap tampil, hanya grid dan tombolnya yang absen.",
    fields: [
      sectionToggle("homeIgEnabled"),
      { kind: "text", name: "homeIgTag", label: "Tag", width: "half" },
      { kind: "text", name: "homeIgTitle", label: "Judul", width: "half" },
      { kind: "text", name: "homeIgAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "homeIgSuffix", label: "Kata akhiran", width: "half" },
      {
        kind: "textarea",
        name: "homeIgDesc",
        label: "Deskripsi di samping logo",
        rows: 3,
        width: "full",
        help: "Teks pada baris brand. Seluruh baris (logo + teks ini) tertaut ke profil Instagram; hover salah satunya menyalakan efek keduanya.",
      },
    ],
  },
  {
    id: "cta",
    title: "Ajakan Booking",
    help: "Blok ajakan booking juga dipakai di semua halaman paket.",
    fields: [
      { kind: "text", name: "ctaTitle", label: "Judul blok CTA", width: "half" },
      { kind: "textarea", name: "ctaText", label: "Teks blok CTA", rows: 2, width: "full" },
      { kind: "text", name: "ctaLabel", label: "Teks tombol CTA", width: "half" },
      {
        kind: "text",
        name: "ctaWaNumber",
        label: "Nomor WhatsApp CTA",
        placeholder: "628133111543",
        width: "half",
        disabledWhen: "ctaWaLink",
        help: "Nomor tombol banner CTA di semua halaman. Kosong = nomor WhatsApp situs.",
      },
      {
        kind: "text",
        name: "ctaWaGreeting",
        label: "Sapaan pesan otomatis CTA",
        width: "half",
        disabledWhen: "ctaWaLink",
        help: 'Ditempel di depan pesan banner CTA. Kosong = sapaan situs.',
      },
      {
        kind: "textarea",
        name: "ctaMessage",
        label: "Pesan WhatsApp CTA",
        rows: 2,
        width: "half",
        disabledWhen: "ctaWaLink",
      },
      {
        kind: "text",
        name: "ctaWaLink",
        label: "Link rotator tombol CTA",
        width: "half",
        help: "Opsional. Link alternatif (mis. Bitly) yang menggantikan wa.me untuk tombol banner CTA di semua halaman. Kosongkan untuk memakai nomor WhatsApp situs.",
      },
      {
        kind: "image",
        name: "ctaBackground",
        label: "Latar belakang gambar CTA",
        empty: "null",
        width: "half",
        help: "Opsional. Dipakai di banner CTA semua halaman; kosongkan untuk kembali ke gradasi hijau.",
      },
    ],
  },
];

/** Spec datar untuk `parseFields()` dan `buildValidator()`. */
export const homeFields: Field[] = flattenSections(homeSections);