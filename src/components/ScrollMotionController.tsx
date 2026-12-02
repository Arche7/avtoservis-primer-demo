"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function ScrollMotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (window.matchMedia("(pointer: fine)").matches) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tickerCallback = (t: number) => {
        lenis?.raf(t * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // 1. Hero gentle studio camera zoom on load
      const heroImg = document.querySelector<HTMLElement>("[data-hero-img]");
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1.1 },
          { scale: 1.01, duration: 2.2, ease: "power2.out" },
        );
      }

      // 2. Parallax depth on scroll
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.12;
        gsap.fromTo(
          el,
          { yPercent: 0 },
          {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // 3. Manifesto words lighting up synchronously on scroll
      document.querySelectorAll<HTMLElement>("[data-manifesto]").forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>(".w-word");
        if (!words.length) return;
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "bottom 48%",
              scrub: 0.55,
            },
          },
        );
      });

      // 4. Photo mask reveal + smooth zoom settle
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none none",
          },
        });
        tl.fromTo(
          el,
          { clipPath: "inset(10% 6% 10% 6% round 24px)" },
          { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.15, ease: "expo.out" },
        );
        if (img) {
          tl.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.35, ease: "expo.out" }, 0);
        }
      });

      // 5. Horizontal scroll-linked showcase on desktop (>= 1024px)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        document.querySelectorAll<HTMLElement>("[data-pan]").forEach((wrap) => {
          const track = wrap.querySelector<HTMLElement>("[data-pan-track]");
          if (!track) return;
          const getDist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
          if (getDist() <= 0) return;
          gsap.to(track, {
            x: () => -getDist(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "center center",
              end: () => `+=${getDist()}`,
              pin: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      // 6. Final brake-light aura glow on scroll
      document.querySelectorAll<HTMLElement>("[data-glow]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.75, opacity: 0.25 },
          {
            scale: 1.15,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top bottom",
              end: "center center",
              scrub: true,
            },
          },
        );
      });
    });

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as Element)?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href")?.replace(/^\//, "");
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -84, duration: 1.05 });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
