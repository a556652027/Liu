"use client";

import { useMemo, useState } from "react";
import { categoryLabels, projects, type ProjectCategory } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/cn";

type Filter = "all" | ProjectCategory;

/**
 * 不規則網格：依「篩選後的順序」套用六種版位循環，
 * 因此任何分類組合都能維持錯落但完整的版面。
 */
const layout = [
  { col: "md:col-span-7", ratio: "aspect-[4/3]", offset: "", sizes: "(min-width: 768px) 56vw, 100vw" },
  { col: "md:col-span-5", ratio: "aspect-[4/5]", offset: "md:mt-28", sizes: "(min-width: 768px) 40vw, 100vw" },
  { col: "md:col-span-4", ratio: "aspect-[3/4]", offset: "", sizes: "(min-width: 768px) 32vw, 100vw" },
  { col: "md:col-span-8", ratio: "aspect-[16/10]", offset: "md:mt-20", sizes: "(min-width: 768px) 64vw, 100vw" },
  { col: "md:col-span-5 md:col-start-2", ratio: "aspect-square", offset: "", sizes: "(min-width: 768px) 40vw, 100vw" },
  { col: "md:col-span-5 md:col-start-8", ratio: "aspect-[4/3]", offset: "md:mt-36", sizes: "(min-width: 768px) 40vw, 100vw" },
];

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c = new Map<ProjectCategory, number>();
    projects.forEach((p) => c.set(p.category, (c.get(p.category) ?? 0) + 1));
    return c;
  }, []);

  const categories = (Object.keys(categoryLabels) as ProjectCategory[]).filter((c) => counts.has(c));
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const renderFilter = (value: Filter, label: string, count: number) => (
    <button
      key={value}
      type="button"
      onClick={() => setFilter(value)}
      aria-pressed={filter === value}
      className={cn(
        "relative flex h-11 shrink-0 items-center gap-2 text-[0.875rem] tracking-[0.06em] transition-colors duration-300",
        filter === value ? "text-ink" : "text-mute hover:text-ink",
      )}
    >
      {label}
      <sup className="tabular text-[0.625rem] text-mute">{count}</sup>
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-500",
          filter === value ? "scale-x-100" : "scale-x-0",
        )}
      />
    </button>
  );

  return (
    <div>
      <div className="sticky top-16 z-30 border-y border-line bg-paper/95 backdrop-blur-[6px] lg:top-[76px]">
        <div className="frame flex items-center gap-6">
          <span className="label hidden shrink-0 md:block">篩選</span>
          <div
            role="group"
            aria-label="依工程類型篩選"
            className="-mr-5 flex flex-1 gap-6 overflow-x-auto pr-5 [scrollbar-width:none] md:mr-0 md:pr-0 [&::-webkit-scrollbar]:hidden"
          >
            {renderFilter("all", "全部", projects.length)}
            {categories.map((c) => renderFilter(c, categoryLabels[c], counts.get(c) ?? 0))}
          </div>
        </div>
      </div>

      <div className="frame pt-12 pb-24 md:pt-16 md:pb-32 lg:pb-40">
        <p className="mb-10 text-[0.8125rem] tracking-[0.04em] text-mute" aria-live="polite">
          {filter === "all" ? "全部" : categoryLabels[filter]}・{list.length} 件示範案例
        </p>

        <ul key={filter} className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-6 md:gap-y-20">
          {list.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <li
                key={p.slug}
                className={cn("animate-[fade-up_0.7s_var(--ease-soft)_both]", l.col, l.offset)}
                style={{ animationDelay: `${Math.min(i, 5) * 70}ms` }}
              >
                <ProjectCard project={p} ratio={l.ratio} sizes={l.sizes} priority={i < 2} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
