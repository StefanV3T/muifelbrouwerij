"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealObserver() {
  const pathname = usePathname();

  // Mark JS as loaded on first mount so reveal animations activate
  useEffect(() => {
    document.documentElement.classList.add("js-loaded");
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
      );

      document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));

      return () => io.disconnect();
    }, 60);

    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
