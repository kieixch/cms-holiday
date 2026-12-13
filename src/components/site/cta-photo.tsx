"use client";

import Image from "next/image";
import { useState } from "react";

const fallback = "/v3/design/cta-photo.webp";

export function CtaPhoto({ src }: { src: string }) {
  const [current, setCurrent] = useState(src || fallback);

  return (
    <Image
      src={current}
      alt=""
      fill
      sizes="360px"
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
