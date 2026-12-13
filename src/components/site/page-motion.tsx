"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

function samePath(a: string, b: string): boolean {
  const norm = (value: string) => (value.length > 1 ? value.replace(/\/+$/, "") : value);
  return norm(a) === norm(b);
}

function pageFrame(): HTMLElement | null {
  return document.querySelector<HTMLElement>(".hb-page");
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function PageMotion() {
  const router = useRouter();
  const running = useRef(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button !== 0) return;
      if (running.current) return;
      if (typeof document.startViewTransition !== "function") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (anchor.closest(".admin-main")) return;

      const href = anchor.getAttribute("href") ?? "";
      if (!href.startsWith("/") || href.startsWith("//") || href.startsWith("#")) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (samePath(url.pathname, window.location.pathname)) return;

      const page = pageFrame();
      if (!page) return;

      event.preventDefault();
      event.stopPropagation();

      running.current = true;
      document.documentElement.classList.add("hb-vt-running");
      page.style.setProperty("view-transition-name", "hb-page-out");

      document
        .querySelector<HTMLButtonElement>(".menu-toggle[aria-expanded='true']")
        ?.click();

      const destination = `${url.pathname}${url.search}${url.hash}`;

      let transition: ViewTransition;
      try {
        transition = document.startViewTransition(async () => {
          router.push(destination);

          const deadline = performance.now() + 4500;
          while (performance.now() < deadline) {
            const nextPage = pageFrame();
            if (nextPage?.dataset.pagePath && samePath(nextPage.dataset.pagePath, url.pathname)) {
              break;
            }
            await delay(30);
          }

          const nextPage = pageFrame();
          if (!url.hash) {
            const root = document.documentElement;
            const behavior = root.style.scrollBehavior;
            root.style.scrollBehavior = "auto";
            root.scrollTop = 0;
            document.body.scrollTop = 0;
            root.style.scrollBehavior = behavior;
          }
          nextPage?.style.setProperty("view-transition-name", "hb-page-in");
        });
      } catch {
        document.documentElement.classList.remove("hb-vt-running");
        page.style.removeProperty("view-transition-name");
        running.current = false;
        router.push(destination);
        return;
      }

      const cleanup = () => {
        running.current = false;
        document.documentElement.classList.remove("hb-vt-running");
        document
          .querySelectorAll<HTMLElement>(".hb-page")
          .forEach((node) => node.style.removeProperty("view-transition-name"));
      };

      transition.finished.then(cleanup, cleanup);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
