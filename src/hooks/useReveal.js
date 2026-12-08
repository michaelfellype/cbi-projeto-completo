import { useEffect } from "react";

export default function useReveal() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    const reset = () => {
      observer?.disconnect();
      nodes.forEach((node) => node.classList.remove("reveal-pending"));
    };
    const configure = () => {
      reset();
      if (media.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("reveal-pending");
              observer.unobserve(entry.target);
            }
          }),
        { rootMargin: "0px 0px -20px 0px", threshold: 0.06 },
      );
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top > window.innerHeight) {
          node.classList.add("reveal-pending");
          observer.observe(node);
        }
      });
    };
    configure();
    media.addEventListener("change", configure);
    return () => {
      reset();
      media.removeEventListener("change", configure);
    };
  }, []);
}
