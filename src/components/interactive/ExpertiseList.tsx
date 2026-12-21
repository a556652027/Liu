"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { expertise } from "@/content/services";
import { media } from "@/content/media";
import { cn } from "@/lib/cn";
import { Photo } from "@/components/ui/Photo";

/**
 * 首頁 Expertise：編輯式清單。
 * 桌面版 hover / focus 某一列時，右側固定圖框切換對應照片；
 * 手機版每列直接附縮圖。
 */
export function ExpertiseList() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid-12 gap-y-10">
      <ol className="col-span-12 border-t border-line-strong lg:col-span-7">
        {expertise.map((e, i) => (
          <li key={e.en} className="border-b border-line-strong">
            <Link
              href={e.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 py-6 md:grid-cols-[3.5rem_1fr_auto] md:py-8"
            >
              <span
                className={cn(
                  "tabular self-start pt-1.5 text-[0.8125rem] tracking-[0.06em] transition-colors duration-300",
                  active === i ? "text-accent lg:text-accent" : "text-mute",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0">
                <span className="block text-[clamp(1.375rem,1rem+1.6vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-soft)] lg:group-hover:translate-x-2">
                  {e.en}
                </span>
                <span className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[0.9375rem] text-mute-strong">
                  <span className="font-medium text-ink">{e.zh}</span>
                  <span className="text-mute">{e.note}</span>
                </span>
              </span>

              <span className="flex items-center gap-4">
                {/* 手機縮圖 */}
                <Photo id={e.image} sizes="80px" className="aspect-[4/5] w-16 sm:w-20 lg:hidden" />
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1.25}
                  className="hidden size-6 text-ink/40 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent lg:block"
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {/* 桌面固定圖框 */}
      <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden bg-stone">
            {expertise.map((e, i) => {
              const m = media[e.image];
              return (
                <Image
                  key={e.en}
                  src={m.src}
                  alt={active === i ? m.alt : ""}
                  aria-hidden={active !== i}
                  fill
                  sizes="(min-width: 1024px) 32vw, 1px"
                  className={cn(
                    "object-cover transition-opacity duration-700 ease-[var(--ease-soft)]",
                    active === i ? "opacity-100" : "opacity-0",
                  )}
                />
              );
            })}
          </div>
          <div className="mt-3 flex justify-between text-[0.75rem] tracking-[0.04em] text-mute">
            <span>{expertise[active].zh}｜示意照片</span>
            <span className="tabular">
              {String(active + 1).padStart(2, "0")} / {String(expertise.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
