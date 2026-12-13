import Image from "next/image";

import { waButtonHref } from "@/lib/wa";
import { CtaPhoto } from "./cta-photo";

/**
 * Menampilkan teks dengan penanda tebal `**teks**`.
 * Konvensi ini dipakai karena isi note-box disimpan sebagai teks biasa agar
 * tetap mudah disunting di panel admin, sementara markup legacy memakai
 * `<strong>` di tengah kalimat.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/** Kotak catatan kuning, muncul di listing Open Trip. */
export function NoteBox({ icon, text }: { icon: string | null; text: string | null }) {
  if (!text) return null;
  return (
    <div className="note-box">
      <span className="note-icon">{icon ?? "ℹ️"}</span>
      <span>
        <RichText text={text} />
      </span>
    </div>
  );
}

export type CtaBannerProps = {
  title: string;
  text: string;
  label: string;
  /**
   * Foto latar banner. Kosong (default) memakai gradasi hijau seperti semula.
   * Gambar dirender sebagai layer yang menutupi gradasi, plus overlay gelap
   * supaya judul dan tombol tetap terbaca di atas foto terang.
   */
  background?: string | null;
  waNumber: string;
  waMessage: string;
  /**
   * Link rotator untuk tombol. Bila terisi (mis. link Bitly), tombol menuju
   * link itu; kalau kosong tetap wa.me seperti biasa.
   */
  link?: string | null;
};

/**
 * Banner ajakan booking sebelum footer.
 * Jarak ke footer diatur lewat margin-bottom `.cta-banner` di green-palette.css
 * (bukan utility pb-*: padding bawah seksi ini ditimpa oleh
 * `.hb2d1n .container { padding: 0 20px }` karena spesifisitasnya lebih tinggi).
 *
 * Blok ini tampil begitu **salah satu** field-nya diisi — termasuk hanya latar
 * gambar — supaya pratinjau live editor langsung menunjukkan hasilnya, persis
 * seperti section Harga yang muncul segera setiap barisnya diisi. Kalau judul
 * dan teks masih kosong tapi latarnya sudah ada, yang tampil hanyalah fotonya;
 * tombol baru muncul setelah label tombol diisi.
 */
export function CtaBanner({
  title,
  text,
  label,
  background,
  waNumber,
  waMessage,
  link,
}: CtaBannerProps) {
  if (!title && !text && !label && !background) return null;
  const words = title.split(/\s+/).filter(Boolean);
  const lines =
    words.length > 3
      ? words.reduce<string[]>((acc, word, index) => {
          if (index % 2 === 0) acc.push(word);
          else acc[acc.length - 1] += ` ${word}`;
          return acc;
        }, [])
      : words;
  const compactTitle = lines.some((line) => line.length > 12);
  const photo = background || "/v3/design/cta-photo.webp";
  const mobileText = text
    .replace(/\s+sekarang\b/i, "")
    .replace(/\s*Balasan cepat, tanpa drama\.\s*$/i, "")
    .trim();
  const mobileLabel =
    label
      .replace(/\s+SEKARANG$/i, "")
      .trim() || label.trim();
  return (
    <section className="container v3-cta-section" data-reveal>
      <div className="v3-cta" data-parallax="10">
        <span className="v3-cta__blob" aria-hidden="true" />
        <div className="v3-cta__copy">
          <p className="v3-cta__tag">07 / SIAP BERANGKAT?</p>
          {title ? (
            <h2 className={`v3-cta__title${compactTitle ? " is-compact" : ""}`}>
              {lines.map((line, index) => (
                <span
                  className={index === lines.length - 1 ? "is-orange" : undefined}
                  key={`${line}-${index}`}
                >
                  {line}
                </span>
              ))}
            </h2>
          ) : null}
          {text ? (
            <p className="v3-cta__text">
              <span className="v3-cta__text-desktop">{text}</span>
              <span className="v3-cta__text-mobile">{mobileText}</span>
            </p>
          ) : null}
          {label ? (
            <a
              className="v3-cta__button"
              href={waButtonHref(link, waNumber, waMessage)}
              target="_blank"
              rel="noopener"
            >
              <span className="v3-cta__label-desktop">{label}</span>
              <span className="v3-cta__label-mobile">{mobileLabel}</span>
              <i aria-hidden="true">{"\u2192"}</i>
            </a>
          ) : null}
          <p className="v3-cta__meta">WA {waNumber} / @HOLIDAY.BANYUWANGI</p>
          <span className="v3-cta__star" aria-hidden="true">
            ★
          </span>
        </div>
        <div className="v3-cta__photo">
          <CtaPhoto key={photo} src={photo} />
        </div>
        <div className="v3-cta__sticker">
          <strong>NO DRAMA</strong>
          <span>JUST GO</span>
        </div>
        <div className="v3-cta__polaroid">
          <Image
            src="/v3/design/cta-polaroid.webp"
            alt=""
            width={174}
            height={108}
            sizes="174px"
          />
          <span className="v3-cta__polaroid-caption">gas ke Ijen</span>
          <span className="v3-cta__polaroid-star" aria-hidden="true">
            ★
          </span>
        </div>
      </div>
    </section>
  );
}
