"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** 服務頁的固定索引列：捲動時標示目前所在服務；手機可橫向滑動 */
export function ServiceIndex({ items }: { items: { slug: string; zh: string }[] }) {
  const [active, setActive] = useState(items[0]?.slug);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.slug))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  // 讓手機版目前項目保持在可視範圍
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (list && el) {
      list.scrollTo({ left: el.offsetLeft - 20, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav aria-label="服務項目索引" className="sticky top-16 z-30 border-y border-line bg-paper/95 backdrop-blur-[6px] lg:top-[76px]">
      <ul ref={listRef} className="frame flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item, i) => (
          <li key={item.slug} data-slug={item.slug} className="shrink-0">
            <a
              href={`#${item.slug}`}
              aria-current={active === item.slug ? "location" : undefined}
              className={cn(
                "relative flex h-12 items-center gap-2 text-[0.875rem] tracking-[0.06em] transition-colors duration-300",
                active === item.slug ? "text-ink" : "text-mute hover:text-ink",
              )}
            >
              <span className="tabular text-[0.6875rem] text-mute">{String(i + 1).padStart(2, "0")}</span>
              {item.zh}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-500",
                  active === item.slug ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
