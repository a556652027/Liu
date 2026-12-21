import { cn } from "@/lib/cn";

/**
 * 待業主提供／確認的資料標示。
 * 上線前以全域搜尋 <Pending 即可找出所有尚未補齊的欄位。
 */
export function Pending({
  children = "待提供",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 border-b border-dashed border-accent/60 text-mute",
        className,
      )}
      title="此欄位資料待業主提供或確認"
    >
      <span aria-hidden className="text-[0.7em] text-accent">
        ●
      </span>
      {children}
    </span>
  );
}

/** 有值顯示值，null 則顯示 Pending */
export function Value({ value, pending = "待提供" }: { value: string | null | undefined; pending?: string }) {
  return value ? <>{value}</> : <Pending>{pending}</Pending>;
}

/** DEMO 標章：示範案例、示意素材 */
export function DemoTag({ className, label = "示範案例" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 bg-paper/90 px-2 py-1 text-[0.6875rem] leading-none tracking-[0.08em] text-ink",
        className,
      )}
    >
      <span className="font-semibold">DEMO</span>
      <span className="text-mute">{label}</span>
    </span>
  );
}
