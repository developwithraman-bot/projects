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
    if (reduceMotion || !("IntersectionObserver" in window)) return;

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
    };
  }, []);

  return null;
}
