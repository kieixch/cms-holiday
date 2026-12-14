-- Data lama hanya punya satu foto utama; dua slide bawaan tetap tampil.
-- Isi array dengan ketiganya supaya tampilan beranda tidak berubah setelah migrasi.
UPDATE "SiteSettings"
SET "homeExpImages" = "homeExpImages" || ARRAY['/v3/gallery-4.webp', '/v3/ijen.webp']::TEXT[],
    "homeExpImageAlts" = "homeExpImageAlts" || ARRAY['Sunset trip bareng squad', 'Kawah Ijen Holiday Banyuwangi']::TEXT[]
WHERE cardinality("homeExpImages") = 1
  AND "homeExpImages"[1] NOT IN ('/v3/gallery-4.webp', '/v3/ijen.webp');
