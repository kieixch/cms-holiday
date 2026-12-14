-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN     "footerMomentImages" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "homeExpImages" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "homeExpImageAlts" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- Preserve foto pengalaman lama sebelum kolom tunggal dihapus.
UPDATE "SiteSettings"
SET "homeExpImages" = ARRAY["homeExpImage"]
WHERE "homeExpImage" IS NOT NULL;

UPDATE "SiteSettings"
SET "homeExpImageAlts" = ARRAY["homeExpImageAlt"]
WHERE "homeExpImageAlt" IS NOT NULL;

-- AlterTable
ALTER TABLE "SiteSettings" DROP COLUMN "homeExpImage",
DROP COLUMN "homeExpImageAlt";
