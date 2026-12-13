"use client";

import { useEffect } from "react";

/**
 * Pendukung animasi kustom (desain baru, bebas audit).
 *
 * - Menambahkan class `hbgl-js` pada <html> → CSS memakai `html.hbgl-js`
 *   untuk mengaktifkan state tersembunyi elemen `[data-reveal]`.
 *   Tanpa JS tidak ada yang disembunyikan (progressive enhancement).
 * - IntersectionObserver menambahkan `hbgl-inview` saat elemen mendekati
 *   viewport → transisi fade/slide.
 * - MutationObserver mengamati `[data-reveal]` yang muncul **setelah** mount
 *   (mis. seksi yang dimatikan lalu dinyalakan lagi di pratinjau live, atau
 *   konten yang di-refresh). Tanpa ini, elemen baru tidak pernah di-observe
 *   sehingga tetap tersembunyi selama `html.hbgl-js` aktif.
 * - Scroll listener menambahkan `hbgl-scrolled` pada <html> untuk shift
 *   navbar (border + blur saat menggulir).
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const instant = reduce || typeof IntersectionObserver === "undefined";

    let frame = 0;
    const parallax = new Map<HTMLElement, number>();

    const addParallax = (el: HTMLElement) => {
      if (reduce || parallax.has(el)) return;
      const value = Number.parseFloat(el.dataset.parallax ?? "");
      parallax.set(el, Number.isFinite(value) ? value : 14);
    };

    const collectParallax = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>("[data-parallax]").forEach(addParallax);
    };

    const updateParallax = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const factor = window.innerWidth < 760 ? 0.6 : 1;

      parallax.forEach((speed, el) => {
        if (!el.isConnected) {
          parallax.delete(el);
          return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewport + 120) return;

        const center = rect.top + rect.height / 2;
        const progress = Math.max(
          -1,
          Math.min(1, (center - viewport / 2) / (viewport / 2 + rect.height / 2)),
        );
        el.style.setProperty(
          "--hb-parallax-y",
          `${(-progress * speed * factor).toFixed(2)}px`,
        );
      });
    };

    const scheduleParallax = () => {
      if (reduce || frame) return;
      frame = window.requestAnimationFrame(updateParallax);
    };

    const onScroll = () => {
      root.classList.toggle("hbgl-scrolled", window.scrollY > 8);
      scheduleParallax();
    };

    root.classList.add("hbgl-js");
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleParallax);

    const show = (el: Element) => el.classList.add("hbgl-inview");

    const io = instant
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              show(entry.target);
              io!.unobserve(entry.target);
            }
          },
          { threshold: 0, rootMargin: "0px 0px -8% 0px" },
        );

    const observe = (el: Element) => {
      if (el.classList.contains("hbgl-inview")) return;
      if (io) io.observe(el);
      else show(el);
    };

    const scan = (scope: ParentNode) => {
      scope.querySelectorAll("[data-reveal]").forEach((el) => observe(el));
      collectParallax(scope);
      scheduleParallax();
    };

    scan(document);

    const mo = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]")) observe(node);
          if (node instanceof HTMLElement && node.matches("[data-parallax]")) {
            addParallax(node);
          }
          scan(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io?.disconnect();
      mo.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleParallax);
    };
  }, []);

  return null;
}
