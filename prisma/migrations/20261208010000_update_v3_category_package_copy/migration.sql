-- V3 page copy for Open Trip categories, private subtypes, and package sections.

UPDATE "Category"
SET
  "heroBadges" = ARRAY[
    'OPEN TRIP / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' RUTE',
    '1 HARI',
    'GUIDE LOKAL',
    'OPEN / PRIVATE'
  ],
  "heroTitle" = 'OPEN TRIP',
  "heroAccent" = 'BANYUWANGI',
  "heroSuffix" = 'TANPA RIBET.',
  "heroDescription" = 'Pilih rute, ikut jadwal, sisanya kami urus. Cocok buat solo, couple, atau squad.',
  "listingTag" = '02 / PILIH RUTE',
  "listingTitle" = 'PILIH RUTE.',
  "listingAccent" = '',
  "listingSuffix" = '',
  "listingDescription" = 'Semua harga per pax. Pilih yang paling pas, atau chat kami buat rute custom.'
WHERE "slug" = 'open-trip-banyuwangi';

UPDATE "Category"
SET
  "heroBadges" = ARRAY[
    'PRIVATE TRIP / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET',
    'MOBIL AC',
    'FLEXIBLE',
    'DRIVER GUIDE'
  ],
  "heroTitle" = 'HALF DAY.',
  "heroAccent" = 'SETENGAH HARI.',
  "heroSuffix" = 'MAU KEMANA?',
  "heroDescription" = 'Setengah hari, satu destinasi. Cocok buat sunrise, sunset, atau trip singkat di Banyuwangi.',
  "listingTag" = '04 / HALF DAY',
  "listingTitle" = 'HALF DAY / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET.',
  "listingAccent" = '',
  "listingSuffix" = '',
  "listingDescription" = 'Setengah hari, satu destinasi, mobil private. Cocok buat sunrise, sunset, atau trip singkat.'
WHERE "slug" = 'private-trip-banyuwangi-half-day';

UPDATE "Category"
SET
  "heroBadges" = ARRAY[
    'PRIVATE TRIP / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET',
    'MOBIL AC',
    'FLEXIBLE',
    'DRIVER GUIDE'
  ],
  "heroTitle" = 'FULL DAY.',
  "heroAccent" = 'SEHARI PENUH.',
  "heroSuffix" = 'MAU KEMANA?',
  "heroDescription" = 'Sehari penuh, 2-3 destinasi. Rute disusun biar waktu nggak habis di jalan.',
  "listingTag" = '05 / FULL DAY',
  "listingTitle" = 'FULL DAY / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET.',
  "listingAccent" = '',
  "listingSuffix" = '',
  "listingDescription" = 'Sehari penuh, dua sampai tiga destinasi. Semua harga per pax, mobil private.'
WHERE "slug" = 'private-trip-banyuwangi-full-day';

UPDATE "Category"
SET
  "heroBadges" = ARRAY[
    'PRIVATE TRIP / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET',
    'HOTEL',
    'FLEXIBLE',
    'DRIVER GUIDE'
  ],
  "heroTitle" = '2D1N.',
  "heroAccent" = 'SATU MALAM.',
  "heroSuffix" = 'MAU KEMANA?',
  "heroDescription" = 'Dua hari satu malam. Hotel, transport, dan itinerary sudah kami siapkan.',
  "listingTag" = '06 / 2D1N',
  "listingTitle" = '2D1N / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET.',
  "listingAccent" = '',
  "listingSuffix" = '',
  "listingDescription" = 'Dua hari satu malam. Hotel, transport, dan itinerary sudah kami siapkan.'
WHERE "slug" = 'private-trip-banyuwangi-2d1n';

UPDATE "Category"
SET
  "heroBadges" = ARRAY[
    'PRIVATE TRIP / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET',
    'HOTEL',
    'FLEXIBLE',
    'DRIVER GUIDE'
  ],
  "heroTitle" = '3D2N.',
  "heroAccent" = 'DUA MALAM.',
  "heroSuffix" = 'MAU KEMANA?',
  "heroDescription" = 'Tiga hari dua malam. Kombinasi pantai, savana, dan kawah dalam satu rute.',
  "listingTag" = '07 / 3D2N',
  "listingTitle" = '3D2N / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET.',
  "listingAccent" = '',
  "listingSuffix" = '',
  "listingDescription" = 'Tiga hari dua malam. Kombinasi pantai, savana, dan kawah dalam satu rute.'
WHERE "slug" = 'private-trip-banyuwangi-3d2n';

UPDATE "Category"
SET
  "heroBadges" = ARRAY[
    'PRIVATE TRIP / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET',
    'HOTEL',
    'FLEXIBLE',
    'DRIVER GUIDE'
  ],
  "heroTitle" = '4D3N.',
  "heroAccent" = 'TIGA MALAM.',
  "heroSuffix" = 'MAU KEMANA?',
  "heroDescription" = 'Empat hari tiga malam. Rute lengkap Banyuwangi tanpa buru-buru.',
  "listingTag" = '08 / 4D3N',
  "listingTitle" = '4D3N / ' || (SELECT COUNT(*)::text FROM "Package" p WHERE p."categoryId" = "Category"."id") || ' PAKET.',
  "listingAccent" = '',
  "listingSuffix" = '',
  "listingDescription" = 'Empat hari tiga malam. Rute lengkap Banyuwangi tanpa buru-buru.'
WHERE "slug" = 'private-trip-banyuwangi-4d3n';

UPDATE "Package"
SET
  "itineraryTag" = '01 / ITINERARY',
  "itineraryTitle" = 'DAY BY DAY.',
  "itineraryAccent" = '',
  "itinerarySuffix" = '',
  "facilityTag" = '02 / INCLUDE & EXCLUDE',
  "facilityTitle" = 'TRANSPARAN.',
  "facilityAccent" = '',
  "facilitySuffix" = '',
  "pricingTag" = '03 / PRICE CALCULATOR',
  "pricingTitle" = 'HITUNG DULU.',
  "pricingAccent" = '',
  "pricingSuffix" = '',
  "galleryTag" = '04 / GALLERY',
  "galleryTitle" = 'INTIP KESERUANNYA.',
  "galleryAccent" = '',
  "gallerySuffix" = '';

UPDATE "Package"
SET
  "heroBadges" = ARRAY['GREEN ISLAND', 'DJAWATAN', 'PULAU MERAH'],
  "heroDescription" = 'Petualangan ujung timur Jawa: hutan magis Djawatan, Green Island, sunset Pulau Merah, blue fire Ijen, dan savana Baluran...',
  "itineraryDescription" = 'Rundown lengkap dua hari. Baterai penuh, kuota aman, spot foto sudah kami urutkan.',
  "facilityDescription" = 'Semua yang masuk paket ditulis jelas. Nggak ada biaya kejutan di jalan.',
  "pricingDescription" = 'Pilih jumlah peserta dan opsi fotografer. Harga otomatis menyesuaikan tier.',
  "galleryDescription" = 'Foto real trip, bukan stok. Feed kamu aman.'
WHERE "slug" = 'paket-trip-2d1n-a';
