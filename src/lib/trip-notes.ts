/**
 * Catatan trip bawaan.
 *
 * Dipakai halaman publik saat paket belum punya catatan, dan sebagai isi awal
 * repeater "Catatan Trip" di editor supaya field-nya tidak terlihat kosong
 * padahal halaman publik tetap menampilkan catatan cadangan.
 */
export const DEFAULT_TRIP_NOTES = [
  { label: "PACKING", text: "Jaket, sepatu trekking, powerbank." },
  { label: "MEET", text: "Banyuwangi Kota / 08.00 WIB." },
  { label: "FLEX", text: "Tanggal bisa request, cek slot." },
  { label: "RESPON", text: "WA 08.00–21.00 WIB." },
] as const;
