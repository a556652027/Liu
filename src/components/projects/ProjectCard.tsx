import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, type Project } from "@/content/projects";
import { Photo } from "@/components/ui/Photo";
import { DemoTag } from "@/components/ui/Pending";
import { cn } from "@/lib/cn";

/**
 * C. Interactive Project Gallery
 * Hover：圖片微幅放大，並由下方浮出工程名稱與分類。
 * 觸控裝置沒有 hover，因此圖片下方另有完整文字說明。
 */
export function ProjectCard({
  project,
  index,
  ratio = "aspect-[4/3]",
  sizes,
  showSummary = true,
  priority,
}: {
  project: Project;
  index?: number;
  ratio?: string;
  sizes: string;
  showSummary?: boolean;
  priority?: boolean;
}) {
  const cat = categoryLabels[project.category];

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative">
        <Photo id={project.cover} sizes={sizes} className={ratio} zoom priority={priority} />

        {/* Hover 資訊層（桌面） */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-graphite/70 via-graphite/0 to-graphite/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-3 items-end justify-between gap-4 p-5 text-paper opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0 group-hover:opacity-100 md:flex lg:p-6"
        >
          <span>
            <span className="block text-[0.75rem] tracking-[0.1em] text-paper/70">{cat}</span>
            <span className="mt-1 block text-[1.125rem] font-medium tracking-[0.04em]">{project.title}</span>
          </span>
          <ArrowUpRight strokeWidth={1.25} className="size-6 shrink-0" />
        </div>

        {project.isDemo && <DemoTag className="absolute top-3 left-3" />}
      </div>

      <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-4">
        {index !== undefined && (
          <span className="tabular pt-0.5 text-[0.8125rem] text-mute">{String(index + 1).padStart(2, "0")}</span>
        )}
        <div className={cn(index === undefined && "col-span-2")}>
          <h3 className="text-[1.0625rem] font-medium tracking-[0.03em]">{project.title}</h3>
          <p className="mt-1 text-[0.8125rem] tracking-[0.06em] text-mute">
            {cat}
            <span className="mx-2 text-line-strong">／</span>
            {project.location ?? "地點待提供"}
          </p>
          {showSummary && <p className="mt-2 text-[0.9375rem] leading-[1.8] text-mute-strong">{project.summary}</p>}
        </div>
      </div>
    </Link>
  );
}
