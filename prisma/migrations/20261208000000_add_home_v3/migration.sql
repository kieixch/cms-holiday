-- Home V3: hero stickers, experience/statement/ticker, vibe cards, why photo,
-- testimonial score, and supporting content fields.

ALTER TABLE "SiteSettings"
  ADD COLUMN "homeHeroNote" TEXT NOT NULL DEFAULT 'Lokal asli Banyuwangi',
  ADD COLUMN "homeHeroSticker" TEXT NOT NULL DEFAULT '4.8/5 · 1000+ TRAVELER SENANG',
  ADD COLUMN "homeExpTag" TEXT NOT NULL DEFAULT 'THE HOLIDAY EXPERIENCE',
  ADD COLUMN "homeExpTitle" TEXT NOT NULL DEFAULT 'TRIP SERU. VIBES LOKAL.',
  ADD COLUMN "homeExpAccent" TEXT NOT NULL DEFAULT 'SQUAD-FRIENDLY.',
  ADD COLUMN "homeExpDesc" TEXT NOT NULL DEFAULT 'Berburu blue fire Kawah Ijen sebelum subuh. Kejar sunrise di savana Baluran. Foto-foto di Djawatan dan pulang bawa cerita yang nggak habis.',
  ADD COLUMN "homeExpImage" TEXT,
  ADD COLUMN "homeExpImageAlt" TEXT,
  ADD COLUMN "homeExpPrimaryLabel" TEXT NOT NULL DEFAULT 'GAS BOOKING',
  ADD COLUMN "homeExpPrimaryAnchor" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "homeExpSecondaryLabel" TEXT NOT NULL DEFAULT 'LIHAT RUTE',
  ADD COLUMN "homeExpSecondaryAnchor" TEXT NOT NULL DEFAULT '#tipe-trip',
  ADD COLUMN "homeExpEnabled" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN "homeStatementText" TEXT NOT NULL DEFAULT '15+ DESTINASI, DARI API BIRU KAWAH IJEN SAMPAI SAVANA BALURAN, SEMUA BISA KAMU EKSPLOR BARENG SQUAD.',
  ADD COLUMN "homeStatementPhoto" TEXT,
  ADD COLUMN "homeStatementPhotoAlt" TEXT,
  ADD COLUMN "homeStatementEnabled" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN "homeTickerText" TEXT NOT NULL DEFAULT 'OPEN TRIP / NO DRAMA / BRING YOUR SQUAD / EXPLORE MORE BANYUWANGI',
  ADD COLUMN "homeTickerEnabled" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN "homeTypesSticker" TEXT NOT NULL DEFAULT '6 CARA / EXPLORE',
  ADD COLUMN "homeTypesNote" TEXT NOT NULL DEFAULT 'SEMUA HARGA PER PAX / ITINERARY BISA DISESUAIKAN / TANYA JADWAL TERDEKAT',
  ADD COLUMN "homeVibeTag" TEXT NOT NULL DEFAULT '03 / VIBE CHECK',
  ADD COLUMN "homeVibeTitle" TEXT NOT NULL DEFAULT 'LAGI MOOD',
  ADD COLUMN "homeVibeAccent" TEXT NOT NULL DEFAULT 'APA?',
  ADD COLUMN "homeVibeDesc" TEXT NOT NULL DEFAULT 'Pilih satu rasa, kami siapkan rute yang paling pas. Nggak perlu bingung mulai dari mana.',
  ADD COLUMN "homeVibeSticker" TEXT NOT NULL DEFAULT 'NO DRAMA / JUST PICK A VIBE',
  ADD COLUMN "homeVibeEnabled" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN "homeWhyImage" TEXT,
  ADD COLUMN "homeWhyImageAlt" TEXT,
  ADD COLUMN "homeWhySticker" TEXT NOT NULL DEFAULT '1000+ TRAVELER SENANG',
  ADD COLUMN "homeWhyOverline" TEXT NOT NULL DEFAULT 'GUIDE LOKAL / BUKAN GOOGLE MAPS',
  ADD COLUMN "homeWhyOverlayTitle" TEXT NOT NULL DEFAULT 'KAMI TINGGAL DI SINI.',
  ADD COLUMN "homeWhyOverlayText" TEXT NOT NULL DEFAULT 'Jadi kami tahu jam paling sepi, spot paling cantik, dan warung paling enak.',
  ADD COLUMN "homeTestiScore" TEXT NOT NULL DEFAULT '4.8',
  ADD COLUMN "homeTestiScoreNote" TEXT NOT NULL DEFAULT '/ 5 DARI 1000+ TRAVELER';

CREATE TABLE "HomeVibe" (
  "id" TEXT NOT NULL,
  "icon" TEXT NOT NULL DEFAULT '',
  "title" TEXT NOT NULL,
  "subtitle" TEXT NOT NULL DEFAULT '',
  "price" TEXT NOT NULL DEFAULT '',
  "href" TEXT NOT NULL DEFAULT '/open-trip/',
  "order" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "HomeVibe_pkey" PRIMARY KEY ("id")
);

INSERT INTO "HomeVibe" ("id", "icon", "title", "subtitle", "price", "href", "order") VALUES
  ('home-vibe-sunrise', 'sunrise', 'SUNRISE', 'Ijen / Kawah Wurung', 'MULAI 190K', '/open-trip/', 0),
  ('home-vibe-pantai', 'pantai', 'PANTAI', 'Pulau Merah / Green Island', 'MULAI 155K', '/open-trip/', 1),
  ('home-vibe-hutan', 'hutan', 'HUTAN', 'Djawatan / Baluran', 'MULAI 145K', '/open-trip/', 2),
  ('home-vibe-snorkeling', 'snorkeling', 'SNORKELING', 'Menjangan / Tabuhan', 'MULAI 270K', '/open-trip/', 3);
