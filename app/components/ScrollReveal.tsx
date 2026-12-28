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
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        // Keep interaction responsive: short distance, no blur, no scaling.
        const animation = entry.target.animate(
          [{opacity: 0.25, transform: "translateY(14px)"}, {opacity: 1, transform: "translateY(0)"}],
          {duration: 620, delay: Math.min(sequence++ * 45, 135), easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards"}
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
        animation.oncancel = () => running.delete(animation);
      }
    }, {threshold: 0.10, rootMargin: "0px 0px -12px 0px"});

    const register = () => {
      document.querySelectorAll(targets).forEach(element => {
        if (!seen.has(element)) { seen.add(element); observer.observe(element); }
      });
    };
    register();
    // Next.js can stream sections in after the first render.
    const updates = new MutationObserver(register);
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
