"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

const SCROLL_THRESHOLD = 280;

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!visible) return null;

  return (
    <button
      type="button"
      className="scroll-to-top"
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
    >
      <Icon name="arrowUp" size={21} strokeWidth={2.2} />
    </button>
  );
}