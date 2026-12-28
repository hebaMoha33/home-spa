"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Reveal content as it enters the viewport, without hiding it when scripts
// are unavailable or changing the natural scrolling speed.
const targets = [
  ".hero-benefits", ".services-v4 .section-heading", ".service-card",
  ".about-photo", ".about-copy", ".booking-copy", ".booking-card",
  ".coverage-heading", ".coverage-panel", ".coverage-note",
  ".faq-v4 .section-heading", ".faq-content", ".feedback-card",
  ".review-item", ".blog-banner .site-section", ".blog-heading", ".blog-card",
  ".article-page .article-lead", ".article-image", ".article-section",
  ".article-book", ".article-related", ".footer-inner",
].join(",");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || typeof Element.prototype.animate !== "function" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    const running = new Set<Animation>();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      let sequence = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting || (entry.intersectionRatio < 0.18 && entry.intersectionRect.height < 150)) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        // Keep interaction responsive: short distance, no blur, no scaling.
        const animation = entry.target.animate(
          [{opacity: 0.4, transform: "translateY(12px)"}, {opacity: 1, transform: "translateY(0)"}],
          {duration: 880, delay: Math.min(sequence++ * 55, 110), easing: "cubic-bezier(.22,.45,.36,1)", fill: "backwards"}
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
        animation.oncancel = () => running.delete(animation);
      }
    }, {threshold: [0, 0.08, 0.18], rootMargin: "0px 0px -90px 0px"});

    const register = (initial = false) => {
      document.querySelectorAll(targets).forEach(element => {
        if (seen.has(element)) return;
        seen.add(element);
        // Do not animate content already on screen when the page opens.
        const rect = element.getBoundingClientRect();
        if (initial && rect.bottom > 0 && rect.top < window.innerHeight) return;
        observer.observe(element);
      });
    };
    register(true);
    // Next.js can stream sections in after the first render.
    const updates = new MutationObserver(() => register());
    updates.observe(document.body, {childList: true, subtree: true});
    const onPreferenceChange = () => {
      if (preference.matches) { running.forEach(animation => animation.cancel()); running.clear(); }
    };
    preference.addEventListener("change", onPreferenceChange);

    return () => {
      observer.disconnect();
      updates.disconnect();
      preference.removeEventListener("change", onPreferenceChange);
      running.forEach(animation => animation.cancel());
      running.clear();
    };
  }, [pathname]);

  return null;
}
