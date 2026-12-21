import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "text" | "solid" | "outline";
  inverse?: boolean;
  icon?: "right" | "up-right";
};

export function ArrowLink({ href, children, className, variant = "text", inverse, icon = "right" }: Props) {
  const Icon = icon === "right" ? ArrowRight : ArrowUpRight;
  const base = "group/al inline-flex items-center gap-3 text-[0.9375rem] font-medium tracking-[0.02em]";

  const styles = {
    text: cn("link-line pb-1", inverse ? "text-paper" : "text-ink"),
    solid: cn(
      "h-12 px-5 transition-colors duration-300",
      inverse ? "bg-paper text-ink hover:bg-accent hover:text-paper" : "bg-ink text-paper hover:bg-accent",
    ),
    outline: cn(
      "h-12 border px-5 transition-colors duration-300",
      inverse
        ? "border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink"
        : "border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
    ),
  }[variant];

  return (
    <Link href={href} className={cn(base, styles, className)}>
      <span>{children}</span>
      <Icon
        aria-hidden
        strokeWidth={1.5}
        className="size-4 transition-transform duration-300 ease-out group-hover/al:translate-x-0.5"
      />
    </Link>
  );
}
