"use client";

import { useEffect, useRef } from "react";
import styles from "./Reveal.module.scss";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Delay in ms, for staggered grids. */
  delay?: number;
  as?: "div" | "li" | "section";
};

/** Fades and lifts its content in the first time it scrolls into view. */
export const Reveal = ({ children, className, delay = 0, as: Tag = "div" }: RevealProps) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // biome-ignore lint/suspicious/noExplicitAny: polymorphic ref
      ref={ref as any}
      className={`${styles.reveal} ${className ?? ""}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
};
