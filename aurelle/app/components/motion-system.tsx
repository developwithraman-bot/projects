"use client";

import { useEffect } from "react";

const revealTargets = [
  ".section-heading", ".product-card", ".manifesto-image", ".manifesto-copy",
  ".editorial-image", ".editorial-copy", ".newsletter", ".shop-intro",
  ".shop-toolbar", ".product-detail > *", ".cart-heading", ".cart-line",
  ".order-summary", ".checkout-top", ".checkout-form", ".checkout-summary",
  ".checkout-success", ".account-page", ".empty-state"
].join(",");

export default function MotionSystem() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const updateProgress = () => {
      const range = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--page-progress", String(range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0));
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    if (reduceMotion || !("IntersectionObserver" in window)) {
      return () => {
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
      };
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    const scan = (node: ParentNode) => {
      if (node instanceof Element && node.matches(revealTargets) && !node.classList.contains("motion-reveal")) {
        node.classList.add("motion-reveal");
        observer.observe(node);
      }
      node.querySelectorAll?.(revealTargets).forEach(element => {
        if (!element.classList.contains("motion-reveal")) {
          element.classList.add("motion-reveal");
          observer.observe(element);
        }
      });
    };
    scan(document);
    const mutations = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof Element) scan(node);
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true"/>;
}
