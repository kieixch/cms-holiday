ALTER TABLE "HomeVibe" ALTER COLUMN "href" SET DEFAULT '/open-trip-banyuwangi';

UPDATE "HomeVibe"
SET "href" = '/open-trip-banyuwangi'
WHERE "href" IN ('/open-trip', '/open-trip/');
