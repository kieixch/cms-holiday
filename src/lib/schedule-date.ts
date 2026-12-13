/**
 * Label tanggal jadwal keberangkatan.
 *
 * Form baru menulis seluruh tanggal fleksibel ke `day`, mis.
 * "12-15 Oktober 2026". Data lama masih terpisah di `day`/`month`/`year`,
 * jadi label digabung di sini supaya keduanya tampil sama.
 */
export function scheduleDateLabel(item: {
  day: string;
  month?: string | null;
  year?: string | null;
}): string {
  const day = item.day.trim();
  const month = (item.month ?? "").trim();
  const year = (item.year ?? "").trim();
  const rest = [month, year].filter(Boolean).join(" ");

  if (day && rest) return `${day} ${rest}`;
  return day || rest;
}
