const FALLBACKS: { match: RegExp; src: string }[] = [
  { match: /ijen|blue fire|paltuding/i, src: "/v3/ijen.webp" },
  { match: /baluran|bekol|savana/i, src: "/v3/baluran.webp" },
  { match: /djawatan|alas purwo|trembesi/i, src: "/v3/djawatan.webp" },
  { match: /wurung/i, src: "/v3/kawah-wurung.webp" },
  { match: /menjangan|tabuhan/i, src: "/v3/menjangan.webp" },
  { match: /green island|pulau merah|mustika|pantai/i, src: "/v3/green-island.webp" },
  { match: /rombongan|peserta|open trip|private trip/i, src: "/v3/hero-open-trip.webp" },
];

const GENERIC_FALLBACK = "/v3/gallery-1.webp";

export function v3FallbackFor(...values: (string | null | undefined)[]) {
  const text = values.filter(Boolean).join(" ");
  return FALLBACKS.find((item) => item.match.test(text))?.src ?? GENERIC_FALLBACK;
}

export function isLegacyMedia(src: string | null | undefined) {
  return Boolean(src && /holidaybanyuwangi\.com\/wp-content/i.test(src));
}
