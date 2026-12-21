import { cn } from "@/lib/cn";

/**
 * 暫定識別：L 形角材斷面 + 中英文字標。
 * 正式 Logo 由業主提供後替換此元件即可。
 */
export function Logo({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 28 28" aria-hidden className="size-7 shrink-0">
        <path d="M4 4h5v15h15v5H4z" fill="currentColor" />
        <rect x="13" y="4" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <rect x="19" y="4" width="5" height="5" className="fill-accent" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.0625rem] font-semibold tracking-[0.14em]">亞鉅工程</span>
        <span className={cn("mt-1 text-[0.5625rem] font-medium tracking-[0.24em]", inverse ? "text-paper/55" : "text-mute")}>
          YA JU ENGINEERING
        </span>
      </span>
    </span>
  );
}
