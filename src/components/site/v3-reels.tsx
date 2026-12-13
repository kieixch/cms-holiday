"use client";

import { useState } from "react";

import type { InstagramPostData } from "@/lib/instagram-feed";
import { safeHref } from "@/lib/wa";

import { V3Image } from "./v3-image";

const FALLBACK_REELS = [
  { label: "Blue hour di Ijen", image: "/v3/ijen.webp", alt: "Blue hour di Kawah Ijen" },
  { label: "Sunset squad", image: "/v3/gallery-4.webp", alt: "Sunset trip bareng squad" },
  { label: "Boat day", image: "/v3/gallery-1.webp", alt: "Trip perahu bareng traveler" },
  { label: "Djawatan mood", image: "/v3/djawatan.webp", alt: "Hutan Djawatan" },
  { label: "Jeep ready", image: "/v3/baluran.webp", alt: "Jeep trip Banyuwangi" },
  { label: "Baluran safari", image: "/v3/gallery-3.webp", alt: "Lanskap pantai Banyuwangi" },
  { label: "Ijen calling", image: "/v3/gallery-5.webp", alt: "Pesona Kawah Ijen" },
  { label: "Pulau Merah", image: "/v3/green-island.webp", alt: "Pantai Pulau Merah" },
  { label: "Djawatan squad", image: "/v3/gallery-2.webp", alt: "Squad traveler di Hutan Djawatan" },
  { label: "Kawah Wurung", image: "/v3/kawah-wurung.webp", alt: "Bukit savana Kawah Wurung" },
  { label: "Menjangan trip", image: "/v3/menjangan.webp", alt: "Pulau Menjangan dari udara" },
  {
    label: "Beach walk",
    image: "/v3/design/footer-moment-1.webp",
    alt: "Jalan santai di pantai bareng traveler",
  },
  {
    label: "Boat squad",
    image: "/v3/design/footer-moment-2.webp",
    alt: "Squad traveler di atas perahu",
  },
  {
    label: "Jeep squad",
    image: "/v3/design/footer-moment-3.webp",
    alt: "Squad traveler di depan jeep Baluran",
  },
  {
    label: "Island crew",
    image: "/v3/hero-detail.webp",
    alt: "Rombongan traveler di pantai Banyuwangi",
  },
  {
    label: "Open trip crew",
    image: "/v3/hero-open-trip.webp",
    alt: "Traveler berfoto di jeep open trip",
  },
  {
    label: "Half day trip",
    image: "/v3/design/category-half-day.webp",
    alt: "Trip setengah hari di Banyuwangi",
  },
  {
    label: "Full day trip",
    image: "/v3/design/category-full-day.webp",
    alt: "Trip sehari penuh di Banyuwangi",
  },
  {
    label: "Open trip 2D1N",
    image: "/v3/design/category-2d1n.webp",
    alt: "Open trip 2 hari 1 malam",
  },
  {
    label: "Open trip 3D2N",
    image: "/v3/design/category-3d2n.webp",
    alt: "Open trip 3 hari 2 malam",
  },
];

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 20" aria-hidden="true" focusable="false">
      <path
        d="M3 6.5h4l1.6-2.5h6.8L17 6.5h4v11H3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function altOf(caption: string): string {
  const text = caption.replace(/\s+/g, " ").trim();
  if (!text) return "Postingan Instagram Holiday Banyuwangi";
  return text.length > 120 ? `${text.slice(0, 117)}…` : text;
}

function captionOf(caption: string): string {
  const text = caption
    .replace(/#[\p{L}\p{N}_]+/gu, " ")
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "Holiday Banyuwangi";
  return text.length > 52 ? `${text.slice(0, 49).trimEnd()}…` : text;
}

export function V3Reels({
  href,
  initialPosts,
  initialHasMore = false,
  tag,
}: {
  href: string | null | undefined;
  initialPosts: InstagramPostData[];
  initialHasMore?: boolean;
  tag?: string;
}) {
  const [posts, setPosts] = useState(initialPosts);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const target = safeHref(href ?? "");
  const reels: { label: string; image: string | null; alt: string; href: string }[] =
    posts.length > 0
      ? posts.map((post) => ({
          label: captionOf(post.caption),
          image: post.imageUrl,
          alt: altOf(post.caption),
          href: safeHref(post.permalink),
        }))
      : FALLBACK_REELS.slice(0, 8).map((reel) => ({
          label: reel.label,
          image: reel.image,
          alt: reel.alt,
          href: target,
        }));

  async function loadMore() {
    if (loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch(`/api/instagram-feed?offset=${posts.length}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        posts: InstagramPostData[];
        hasMore: boolean;
      };
      setPosts((prev) => [...prev, ...data.posts]);
      setHasMore(data.hasMore);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className={`v3-reels${posts.length === 0 ? " v3-reels--fallback" : ""}`}>
        {reels.map((reel, index) => (
          <a
            key={`${reel.label}-${index}`}
            className="v3-reel"
            href={reel.href}
            target="_blank"
            rel="noopener"
            aria-label={`${reel.label} — buka Instagram Holiday Banyuwangi`}
          >
            <span className="v3-reel__media">
              <V3Image
                src={reel.image}
                alt={reel.alt}
                sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 25vw"
              />
              <span className="v3-reel__camera" aria-hidden="true">
                <CameraIcon />
              </span>
            </span>
            <span className="v3-reel__caption">
              <b>{reel.label}</b>
            </span>
          </a>
        ))}
      </div>
      {tag || hasMore ? (
        <div className="v3-ig__foot">
          {tag ? <p className="v3-ig__tag">{tag}</p> : null}
          {hasMore ? (
            <div className="v3-reels__more">
              <button type="button" onClick={loadMore} disabled={loading}>
                {loading ? "MEMUAT…" : "MUAT LEBIH BANYAK"}
              </button>
              {failed ? (
                <p role="alert">Gagal memuat postingan. Coba lagi ya.</p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
