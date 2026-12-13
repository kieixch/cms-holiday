import type { Field } from "./fields";
import { flattenSections, type FieldSection } from "./sections";

/**
 * Spec form untuk `Category`, dikelompokkan per bagian halaman.
 *
 * Dipisah dari `actions.ts` supaya server (untuk parsing + validasi) dan
 * client (untuk merender) memakai satu sumber kebenaran.
 *
 * Kolom `id`, `createdAt`, `updatedAt`, dan `categoryId` tidak ada di sini:
 * sisanya ditangani action, bukan oleh form.
 *
 * `id` tiap section sama dengan penanda `data-section` di live preview, jadi
 * klik bagian halaman langsung membuka group field yang mengaturnya. Section
 * `meta` dan `card` memang tidak muncul di halaman kategori — keduanya
 * mengatur navigasi dan kartu beranda.
 */
export const categorySections: FieldSection[] = [
  {
    id: "meta",
    title: "Identitas & Status",
    fields: [
      { kind: "text", name: "name", label: "Nama kategori", required: true, width: "half" },
      {
        kind: "text",
        name: "slug",
        label: "Slug URL",
        width: "half",
        help: "Dipakai di alamat halaman publik, mis. open-trip-banyuwangi. Kosongkan untuk dibuat otomatis dari nama.",
      },
      {
        kind: "select",
        name: "kind",
        label: "Jenis trip",
        required: true,
        width: "half",
        options: [
          { value: "OPEN_TRIP", label: "Open Trip" },
          { value: "PRIVATE", label: "Private Trip" },
        ],
      },
      {
        kind: "text",
        name: "duration",
        label: "Durasi",
        width: "half",
        placeholder: "2D1N",
        help: "Dipakai badge kartu kategori Private di beranda, mis. 2D1N / PRIVATE.",
      },
      {
        kind: "text",
        name: "navLabel",
        label: "Label di menu",
        required: true,
        width: "half",
        help: "Teks yang muncul di navigasi publik.",
      },
      { kind: "number", name: "order", label: "Urutan", width: "half", min: 0, max: 999 },
      { kind: "boolean", name: "showInNav", label: "Tampilkan di menu navigasi", width: "half" },
      { kind: "boolean", name: "isPublished", label: "Publikasikan halaman", width: "half" },
    ],
  },
  {
    id: "hero",
    title: "Hero",
    fields: [
      { kind: "text", name: "heroBadges", label: "Badge", list: true, width: "half" },
      { kind: "text", name: "heroTitle", label: "Judul", required: true, width: "half" },
      { kind: "text", name: "heroAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "heroSuffix", label: "Kata akhiran", width: "half" },
      {
        kind: "text",
        name: "heroSticker",
        label: "Stiker foto",
        width: "half",
        help: "Teks badge di kanan foto hero. Kosong = jumlah rute/paket otomatis.",
      },
      { kind: "textarea", name: "heroDescription", label: "Deskripsi", rows: 3, width: "full" },
      {
        kind: "image",
        name: "heroImage",
        label: "Latar belakang",
        empty: "null",
        width: "half",
        help: "Opsional. Kosongkan untuk memakai foto paket pertama seperti sebelumnya.",
      },
      {
        kind: "text",
        name: "heroImageAlt",
        label: "Alt latar belakang",
        empty: "null",
        width: "half",
        help: "Deskripsi singkat foto latar. Relevan untuk pembaca layar dan SEO.",
      },
      {
        kind: "text",
        name: "ctaPrimaryLabel",
        label: "Tombol utama",
        width: "half",
        help: "Tombol WhatsApp di hero. Kosongkan untuk menyembunyikannya.",
      },
      {
        kind: "text",
        name: "heroWaLink",
        label: "Link rotator tombol",
        width: "half",
        help: "Opsional. Link alternatif (mis. Bitly) yang menggantikan wa.me untuk tombol WhatsApp hero. Kosongkan untuk memakai nomor WhatsApp situs.",
      },
      {
        kind: "text",
        name: "waNumber",
        label: "Nomor WhatsApp",
        placeholder: "628133111543",
        width: "half",
        disabledWhen: "heroWaLink",
        help: "Nomor tombol WhatsApp hero halaman ini. Kosong = nomor WhatsApp situs dari Pengaturan.",
      },
      {
        kind: "text",
        name: "waGreeting",
        label: "Sapaan pesan otomatis",
        width: "half",
        disabledWhen: "heroWaLink",
        help: 'Ditempel di depan pesan, mis. "Halo". Kosong = sapaan dari Pengaturan.',
      },
      {
        kind: "textarea",
        name: "waMessage",
        label: "Pesan WhatsApp",
        rows: 2,
        width: "full",
        disabledWhen: "heroWaLink",
        help: "Pesan default tombol WhatsApp halaman ini. Kosong = pesan situs dari Pengaturan.",
      },
      {
        kind: "text",
        name: "ctaSecondaryLabel",
        label: "Tombol sekunder",
        width: "half",
        help: 'Tombol gulir. Tujuannya mengikuti teks: "Lihat Paket" menuju daftar paket, "Lihat Keunggulan" menuju bagian keunggulan.',
      },
      {
        kind: "text",
        name: "ctaSecondaryAnchor",
        label: "Anchor tombol sekunder",
        width: "half",
        help: "Dipakai hanya kalau teks tombol sekunder tidak dikenali. Contoh: paket.",
      },
    ],
  },
  {
    id: "listing",
    title: "Daftar Paket",
    fields: [
      { kind: "text", name: "listingTag", label: "Tag", width: "half" },
      { kind: "text", name: "listingTitle", label: "Judul", width: "half" },
      { kind: "text", name: "listingAccent", label: "Kata aksen", width: "half" },
      { kind: "text", name: "listingSuffix", label: "Kata akhiran", width: "half" },
      {
        kind: "textarea",
        name: "listingDescription",
        label: "Deskripsi",
        rows: 2,
        width: "full",
      },
      { kind: "text", name: "listingAnchor", label: "Anchor", width: "half" },
    ],
  },
  {
    id: "flagship",
    title: "Flagship",
    help: "Kartu besar unggulan di halaman Open Trip. Foto, judul, harga, dan tombolnya memakai data paket unggulan; pilih paketnya lewat opsi Kartu melebar penuh di editor paket.",
    fields: [
      {
        kind: "text",
        name: "flagshipTag",
        label: "Label kecil",
        width: "half",
        placeholder: "FLAGSHIP ROUTE",
      },
      {
        kind: "text",
        name: "flagshipFallbackLabel",
        label: "Label tanpa foto",
        width: "half",
        placeholder: "FLAGSHIP TRIP",
      },
    ],
  },
  {
    id: "steps",
    title: "Cara Booking",
    help: "Tiga langkah di bawah daftar paket Open Trip. Isi judul dan teks dengan urutan baris yang sama.",
    fields: [
      { kind: "text", name: "stepsTag", label: "Tag", width: "half" },
      { kind: "text", name: "stepsTitle", label: "Judul", width: "half" },
      { kind: "text", name: "stepsAccent", label: "Kata aksen", width: "half" },
      {
        kind: "textarea",
        name: "stepsDescription",
        label: "Deskripsi",
        rows: 2,
        width: "full",
      },
      {
        kind: "strings",
        name: "stepsTitleLines",
        label: "Judul tiap langkah",
        width: "full",
        help: "Satu judul per baris, maksimal tiga baris.",
      },
      {
        kind: "strings",
        name: "stepsTextLines",
        label: "Teks tiap langkah",
        width: "full",
        help: "Satu deskripsi per baris, urutannya sama dengan judul di atas.",
      },
    ],
  },
  {
    id: "cta",
    title: "Ajakan Booking",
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
        help: "Nomor tombol banner CTA halaman ini. Kosong = nomor tombol hero halaman/global.",
      },
      {
        kind: "text",
        name: "ctaWaGreeting",
        label: "Sapaan pesan otomatis CTA",
        width: "half",
        disabledWhen: "ctaWaLink",
        help: 'Ditempel di depan pesan banner CTA. Kosong = sapaan tombol hero halaman/global.',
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
        help: "Opsional. Link alternatif (mis. Bitly) yang menggantikan wa.me untuk tombol banner CTA halaman ini. Kosongkan untuk memakai nomor WhatsApp situs.",
      },
      {
        kind: "image",
        name: "ctaBackground",
        label: "Latar belakang gambar CTA",
        empty: "null",
        width: "half",
        help: "Opsional. Kosongkan untuk memakai foto latar global dari editor Beranda — Ajakan Booking.",
      },
    ],
  },
  {
    id: "card",
    title: "Kartu di Beranda",
    help: "Hanya tampil di halaman depan, bukan di halaman kategori.",
    fields: [
      { kind: "text", name: "cardIcon", label: "Ikon", width: "third" },
      {
        kind: "textarea",
        name: "cardDescription",
        label: "Deskripsi",
        rows: 2,
        width: "two-thirds",
      },
      {
        kind: "image",
        name: "cardImage",
        label: "Gambar",
        empty: "null",
        width: "half",
        help: "Opsional. Kosongkan untuk tetap memakai tampilan kartu tanpa gambar seperti situs aslinya.",
      },
      {
        kind: "text",
        name: "cardImageAlt",
        label: "Alt gambar",
        empty: "null",
        width: "half",
      },
      { kind: "text", name: "cardPrice", label: "Harga", width: "third" },
      { kind: "text", name: "cardLinkLabel", label: "Label tombol", width: "full" },
    ],
  },
];

/** Spec datar untuk `parseFields()` dan `buildValidator()`. */
export const categoryFields: Field[] = flattenSections(categorySections);

/** Nilai awal form saat membuat kategori baru. */
export function emptyCategory(): Record<string, unknown> {
  return {
    name: "",
    slug: "",
    navLabel: "",
    kind: "OPEN_TRIP",
    duration: "",
    order: 0,
    gridColumns: 3,
    showInNav: true,
    isPublished: true,
    heroBadges: [],
    heroTitle: "",
    heroAccent: "",
    heroSuffix: "",
    heroSticker: "",
    heroDescription: "",
    heroDecos: [],
    heroImage: null,
    heroImageAlt: null,
    heroWaLink: "",
    ctaPrimaryLabel: "",
    ctaSecondaryLabel: "",
    ctaSecondaryAnchor: "",
    ctaTitle: "",
    ctaText: "",
    ctaLabel: "",
    ctaMessage: "",
    ctaWaNumber: "",
    ctaWaGreeting: "",
    ctaWaLink: "",
    ctaBackground: null,
    waNumber: "",
    waGreeting: "",
    waMessage: "",
    listingTag: "",
    listingTitle: "",
    listingAccent: "",
    listingSuffix: "",
    listingDescription: "",
    listingAnchor: "",
    flagshipTag: "FLAGSHIP ROUTE",
    flagshipFallbackLabel: "FLAGSHIP TRIP",
    stepsTag: "03 / CARA BOOKING",
    stepsTitle: "3 LANGKAH,",
    stepsAccent: "LANGSUNG JALAN.",
    stepsDescription:
      "Nggak pakai ribet. Pilih rute, chat, transfer, lalu ketemu di titik jemput.",
    stepsTitleLines: ["PILIH RUTE", "KONFIRMASI", "BERANGKAT"],
    stepsTextLines: [
      "Cek rute favorit, pilih tanggal, dan tanya slot lewat WhatsApp.",
      "Kami kirim detail meeting point, itinerary, dan total biaya.",
      "Duduk manis, guide lokal antar ke spot paling estetik.",
    ],
    cardIcon: "",
    cardDescription: "",
    cardImage: null,
    cardImageAlt: null,
    cardPrice: "",
    cardLinkLabel: "",
  };
}
