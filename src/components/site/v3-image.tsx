"use client";

import Image from "next/image";
import { useState } from "react";

import { imageUnoptimized } from "@/lib/media";
import { isLegacyMedia, v3FallbackFor } from "@/lib/v3-media";

type V3ImageProps = {
  src: string | null | undefined;
  alt: string;
  sizes: string;
  priority?: boolean;
  fallbackText?: string;
  fallbackSrc?: string;
};

export function V3Image({
  src,
  alt,
  sizes,
  priority,
  fallbackText,
  fallbackSrc,
}: V3ImageProps) {
  const [srcFailed, setSrcFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const fallback = fallbackSrc ?? v3FallbackFor(fallbackText, alt, src);
  const current = srcFailed || !src || isLegacyMedia(src) ? fallback : src;

  if (fallbackFailed) {
    return (
      <span className="v3-image-fallback" aria-hidden="true">
        <i>HOLIDAY</i>
        <b>BANYUWANGI</b>
      </span>
    );
  }

  return (
    <>
      <span
        className="v3-image-fallback"
        style={{ backgroundImage: `url("${fallback}")` }}
        aria-hidden="true"
      />
      <Image
        src={current}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        unoptimized={imageUnoptimized(current) || current.startsWith("/v3/")}
        onError={() => {
          if (!srcFailed && src) setSrcFailed(true);
          else setFallbackFailed(true);
        }}
      />
    </>
  );
}
