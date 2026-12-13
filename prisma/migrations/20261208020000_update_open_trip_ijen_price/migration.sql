UPDATE "Package"
SET "cardPriceValue" = 'Rp225.000'
WHERE "slug" = 'open-trip-ijen';

UPDATE "CardPrice"
SET "value" = 'Rp225.000'
WHERE "packageId" = (SELECT "id" FROM "Package" WHERE "slug" = 'open-trip-ijen')
  AND "value" = 'Rp200.000';

UPDATE "Category"
SET "cardPrice" = 'Mulai dari Rp225.000'
WHERE "slug" = 'open-trip-banyuwangi';
