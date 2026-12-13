-- AlterTable
ALTER TABLE "Package" ADD COLUMN     "pricingCalculatorLabel" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "pricingEstimatorTitle" TEXT NOT NULL DEFAULT 'ESTIMASI.',
ADD COLUMN     "pricingWaGreeting" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "pricingWaLabel" TEXT NOT NULL DEFAULT 'BOOKING VIA WA',
ADD COLUMN     "pricingWaLink" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "pricingWaMessage" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "pricingWaNumber" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN     "headerWaGreeting" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "headerWaLabel" TEXT NOT NULL DEFAULT 'TANYA WHATSAPP',
ADD COLUMN     "headerWaLink" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "headerWaMessage" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "headerWaNumber" TEXT NOT NULL DEFAULT '';
