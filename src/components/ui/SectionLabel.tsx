import { cn } from "@/lib/cn";

/** 區塊編號標籤：「01 — 公司簡介」 */
export function SectionLabel({
  index,
  children,
  className,
  inverse,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
  inverse?: boolean;
}) {
  return (
    <p className={cn("label flex items-center gap-3", inverse && "text-paper/60", className)}>
      {index && <span className={cn("tabular", inverse ? "text-paper" : "text-ink/80")}>{index}</span>}
      {index && <span aria-hidden className={cn("h-px w-6", inverse ? "bg-paper/30" : "bg-line-strong")} />}
      <span>{children}</span>
    </p>
  );
}
