-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "flagshipFallbackLabel" TEXT NOT NULL DEFAULT 'FLAGSHIP TRIP',
ADD COLUMN     "flagshipTag" TEXT NOT NULL DEFAULT 'FLAGSHIP ROUTE',
ADD COLUMN     "stepsAccent" TEXT NOT NULL DEFAULT 'LANGSUNG JALAN.',
ADD COLUMN     "stepsDescription" TEXT NOT NULL DEFAULT 'Nggak pakai ribet. Pilih rute, chat, transfer, lalu ketemu di titik jemput.',
ADD COLUMN     "stepsTag" TEXT NOT NULL DEFAULT '03 / CARA BOOKING',
ADD COLUMN     "stepsTextLines" TEXT[] DEFAULT ARRAY['Cek rute favorit, pilih tanggal, dan tanya slot lewat WhatsApp.', 'Kami kirim detail meeting point, itinerary, dan total biaya.', 'Duduk manis, guide lokal antar ke spot paling estetik.']::TEXT[],
ADD COLUMN     "stepsTitle" TEXT NOT NULL DEFAULT '3 LANGKAH,',
ADD COLUMN     "stepsTitleLines" TEXT[] DEFAULT ARRAY['PILIH RUTE', 'KONFIRMASI', 'BERANGKAT']::TEXT[];
