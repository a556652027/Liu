"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * B. Architectural Image Reveal
 * 圖片進入視窗時由上而下揭露遮罩；只觸發一次。
 * 只用於重點圖片，不套用在每個區塊。
 */
export function Reveal({
  children,
  className,
  delay = 0,
  tone = "paper",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** 覆蓋層顏色，需與所在區塊背景一致 */
  tone?: "paper" | "stone" | "graphite";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "is-shown", className)}
      style={{ "--reveal-delay": `${delay}ms`, "--reveal-bg": `var(--color-${tone})` } as CSSProperties}
    >
      {children}
    </div>
  );
}
