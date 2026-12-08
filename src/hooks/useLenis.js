import { useEffect } from "react";
import Lenis from "lenis";

/** One Lenis instance and one RAF loop, both released on unmount or preference change. */
export default function useLenis() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    let frame;
    let overlayOpen = false;

    const release = () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = undefined;
    };
    const configure = () => {
      release();
      if (preference.matches) return;
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
      });
      if (overlayOpen) lenis.stop();
      const animate = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    };
    const onOverlay = (event) => {
      overlayOpen = Boolean(event.detail);
      if (overlayOpen) lenis?.stop();
      else lenis?.start();
    };
    const navigate = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== location.origin ||
        url.pathname !== location.pathname ||
        url.search !== location.search ||
        !url.hash
      )
        return;
      let id;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - offset,
      );
      const complete = () => {
        if (!target.hasAttribute("tabindex"))
          target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };
      if (location.hash !== url.hash) history.pushState(null, "", url.hash);
      if (lenis) lenis.scrollTo(top, { onComplete: complete });
      else {
        window.scrollTo({ top, behavior: "instant" });
        complete();
      }
    };
    configure();
    preference.addEventListener("change", configure);
    document.addEventListener("click", navigate);
    window.addEventListener("cbi:overlay", onOverlay);
    return () => {
      release();
      preference.removeEventListener("change", configure);
      document.removeEventListener("click", navigate);
      window.removeEventListener("cbi:overlay", onOverlay);
    };
  }, []);
}
