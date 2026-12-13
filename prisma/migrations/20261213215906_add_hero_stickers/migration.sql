-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "heroSticker" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Package" ADD COLUMN     "heroSticker" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN     "privateHeroSticker" TEXT NOT NULL DEFAULT '';
