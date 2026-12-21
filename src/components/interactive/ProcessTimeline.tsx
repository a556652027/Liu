"use client";

import { useEffect, useRef } from "react";
import { processSteps } from "@/content/process";
import { cn } from "@/lib/cn";

/**
 * D. Process Timeline
 * 縱向時間軸：捲動時進度線延伸，步驟依序點亮（GSAP ScrollTrigger）。
 * reduced-motion 時直接全部顯示。
 */
export function ProcessTimeline({ className, compact }: { className?: string; compact?: boolean }) {
  const rootRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const fill = fillRef.current;
    if (!root || !fill) return;

    const steps = Array.from(root.querySelectorAll<HTMLElement>(".step"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      steps.forEach((s) => s.classList.add("is-active"));
      fill.style.transform = "scaleY(1)";
      return;
    }

    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 62%", end: "bottom 62%", scrub: 0.4 },
          },
        );
        steps.forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 66%",
            onEnter: () => step.classList.add("is-active"),
            onLeaveBack: () => step.classList.remove("is-active"),
          });
        });
      }, root);

      // 圖片載入造成版面高度改變時重新計算
      let timer: number | undefined;
      const ro = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      ro.observe(document.body);

      cleanup = () => {
        window.clearTimeout(timer);
        ro.disconnect();
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <ol ref={rootRef} className={cn("relative", className)}>
      {/* 軌道與進度 */}
      <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line-strong md:left-[7px]">
        <div ref={fillRef} className="absolute inset-0 origin-top bg-accent" style={{ transform: "scaleY(0)" }} />
      </div>

      {processSteps.map((s) => (
        <li
          key={s.n}
          className={cn(
            "step relative grid grid-cols-[auto_1fr] gap-x-6 md:gap-x-10",
            compact ? "pb-10 last:pb-0" : "pb-14 last:pb-0 md:pb-20",
          )}
        >
          <span
            aria-hidden
            className="step-dot relative z-10 mt-2 size-[11px] border border-line-strong bg-paper md:size-[15px]"
          />
          <div className="grid gap-y-3 md:grid-cols-[7rem_1fr] md:gap-x-8">
            <span className="tabular text-[0.8125rem] tracking-[0.08em] text-mute md:pt-1.5">{s.n}</span>
            <div>
              <h3 className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span
                  className={cn(
                    "font-medium tracking-[0.04em]",
                    compact ? "text-[1.375rem]" : "text-[clamp(1.5rem,1.2rem+1vw,2.125rem)]",
                  )}
                >
                  {s.zh}
                </span>
                <span className="text-[0.875rem] tracking-[0.02em] text-mute">{s.en}</span>
              </h3>
              <p className="mt-3 max-w-[34rem] text-[0.9375rem] leading-[1.9] text-mute-strong">{s.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
