import type { Field } from "./fields";
import { flattenSections, type FieldSection } from "./sections";

/**
 * Spec form untuk halaman Pengaturan.
 *
 * Halaman ini menampung kolom `SiteSettings` yang bukan isi halaman mana pun:
 * identitas situs, kontak/sosial, teks dan foto footer, dan tombol WhatsApp
 * yang tampil di seluruh situs. Editor Beranda sengaja tidak memuat field di sini supaya
 * pengaturan global tidak tertukar dengan isi beranda. Satu pengecualian adalah
 * stiker hero `/private-trip-banyuwangi`, karena halaman gabungan itu tidak
 * punya editor sendiri.
 */
export const settingsSections: FieldSection[] = [
  {
    id: "identity",
    title: "Identitas Situs",
    help: "Nama situs dipakai di data terstruktur mesin pencari. Kontak dan sosial tampil di footer serta data organisasi.",
    fields: [
      {
        kind: "text",
        name: "siteName",
        label: "Nama situs",
        width: "half",
        help: "Nama resmi usaha, mis. Holiday Banyuwangi.",
      },
      {
        kind: "text",
        name: "email",
        label: "Email",
        type: "email",
        width: "half",
        help: "Alamat email yang tampil di footer dan data organisasi.",
      },
      {
        kind: "text",
        name: "instagram",
        label: "URL Instagram",
        type: "url",
        width: "half",
        help: "Alamat profil lengkap, mis. https://www.instagram.com/holiday.banyuwangi/.",
      },
      {
        kind: "text",
        name: "tiktok",
        label: "URL TikTok",
        type: "url",
        width: "half",
        help: "Alamat profil lengkap, mis. https://www.tiktok.com/@holiday.banyuwangi_.",
      },
    ],
  },
  {
    id: "footer",
    title: "Teks Footer",
    help: "Berlaku di footer semua halaman publik.",
    fields: [
      {
        kind: "textarea",
        name: "footerHeading",
        label: "Judul ajakan di footer",
        rows: 2,
        width: "full",
        help: "Setiap baris baru tampil sebagai baris terpisah.",
      },
      {
        kind: "textarea",
        name: "footerText",
        label: "Deskripsi singkat",
        rows: 2,
        width: "full",
      },
      {
        kind: "text",
        name: "copyrightText",
        label: "Teks hak cipta",
        width: "full",
        help: "Gunakan / untuk memisahkan bagian kedua, mis. nama situs / hak cipta.",
      },
      {
        kind: "text",
        name: "footerMadeWith",
        label: "Teks sebelum hati",
        width: "third",
      },
      {
        kind: "text",
        name: "footerHeart",
        label: "Simbol hati",
        width: "third",
      },
      {
        kind: "text",
        name: "footerLocation",
        label: "Teks lokasi",
        width: "third",
        placeholder: "in Banyuwangi",
      },
    ],
  },
  {
    id: "footer-moments",
    title: "Foto Footer (Mobile)",
    help: "Tiga foto momen yang tampil di footer versi mobile. Kosong = foto bawaan.",
    fields: [
      {
        kind: "image",
        name: "footerMomentImages",
        label: "Foto momen",
        multiple: true,
        width: "full",
        help: "Pilih hingga tiga foto. Urutannya mengikuti urutan pilihan.",
      },
    ],
  },
  {
    id: "private-trip",
    title: "Halaman Private Trip",
    help: "Halaman /private-trip-banyuwangi tidak punya editor sendiri. Isian kosong memakai jumlah paket otomatis.",
    fields: [
      {
        kind: "text",
        name: "privateHeroSticker",
        label: "Stiker foto hero",
        width: "half",
        help: "Teks badge di kanan foto hero. Kosong = jumlah paket otomatis.",
      },
    ],
  },
  {
    id: "whatsapp",
    title: "Tombol WhatsApp",
    help: "Berlaku di seluruh situs. Kategori dan paket bisa menimpa nomor, sapaan, dan pesan di halaman masing-masing.",
    fields: [
      {
        kind: "text",
        name: "waNumber",
        label: "Nomor WhatsApp",
        placeholder: "628133111543",
        width: "half",
        help: "Nomor tujuan tombol WhatsApp situs. Kosong = nomor bawaan.",
      },
      {
        kind: "text",
        name: "waGreeting",
        label: "Sapaan pesan otomatis",
        width: "half",
        help: 'Ditempel di depan pesan WhatsApp, mis. "Halo". Kosong = tanpa sapaan.',
      },
      {
        kind: "textarea",
        name: "waMessage",
        label: "Pesan WhatsApp otomatis",
        rows: 2,
        width: "full",
        help: "Pesan default saat pengunjung menekan tombol WhatsApp, kecuali ditimpa di halaman kategori/paket.",
      },
    ],
  },
  {
    id: "header-wa",
    title: "Tombol WhatsApp Navbar",
    help: "Tombol di kanan navigasi atas. Isian kosong = memakai nomor, sapaan, dan pesan WhatsApp utama.",
    fields: [
      {
        kind: "text",
        name: "headerWaLabel",
        label: "Label tombol navbar",
        width: "half",
        placeholder: "TANYA WHATSAPP",
        help: 'Kosong = "TANYA WHATSAPP".',
      },
      {
        kind: "text",
        name: "headerWaLink",
        label: "Link rotator tombol navbar",
        width: "half",
        help: "Opsional. Link alternatif (mis. Bitly) yang menggantikan wa.me. Kosongkan untuk memakai nomor WhatsApp.",
      },
      {
        kind: "text",
        name: "headerWaNumber",
        label: "Nomor WhatsApp navbar",
        placeholder: "628133111543",
        width: "half",
        disabledWhen: "headerWaLink",
        help: "Kosong = nomor WhatsApp utama.",
      },
      {
        kind: "text",
        name: "headerWaGreeting",
        label: "Sapaan WhatsApp navbar",
        width: "half",
        disabledWhen: "headerWaLink",
        help: "Kosong = sapaan WhatsApp utama.",
      },
      {
        kind: "textarea",
        name: "headerWaMessage",
        label: "Pesan WhatsApp navbar",
        rows: 2,
        width: "full",
        disabledWhen: "headerWaLink",
        help: "Kosong = pesan WhatsApp utama.",
      },
    ],
  },
  {
    id: "sticky-wa",
    title: "Tombol WhatsApp Melayang",
    help: "Tombol yang selalu tampil di setiap halaman publik. Link rotator di sini hanya menggantikan tujuan tombol melayang.",
    fields: [
      { kind: "text", name: "stickyWaLabel", label: "Label tombol melayang", width: "half" },
      {
        kind: "text",
        name: "stickyWaLink",
        label: "Link rotator tombol melayang",
        width: "half",
        help: "Opsional. Link alternatif (mis. Bitly) yang menggantikan wa.me. Kosongkan untuk memakai nomor WhatsApp situs.",
      },
    ],
  },
];


/** Spec datar untuk `parseFields()` dan `buildValidator()`. */
export const settingsFields: Field[] = flattenSections(settingsSections);
