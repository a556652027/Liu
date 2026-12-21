"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { media, type MediaKey } from "@/content/media";
import { cn } from "@/lib/cn";

/**
 * A. Blueprint to Reality
 * 線稿層疊在實景照片上方，以 clip-path 裁切。兩張圖比例相同且皆為 object-cover，
 * 因此在任何容器比例下都會精準對齊。
 * 支援滑鼠／觸控拖曳（可直接點擊任一位置）與鍵盤（← → Home End）。
 */
export function BlueprintSlider({
  drawing,
  photo,
  className,
  sizes = "100vw",
}: {
  drawing: MediaKey;
  photo: MediaKey;
  className?: string;
  sizes?: string;
}) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging) setFromClientX(e.clientX);
  };
  const endDrag = () => setDragging(false);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    const next =
      e.key === "ArrowLeft" ? pos - step
      : e.key === "ArrowRight" ? pos + step
      : e.key === "Home" ? 0
      : e.key === "End" ? 100
      : null;
    if (next === null) return;
    e.preventDefault();
    setPos(Math.min(100, Math.max(0, next)));
  };

  const d = media[drawing];
  const p = media[photo];

  return (
    <div
      ref={boxRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn(
        "relative touch-pan-y overflow-hidden bg-stone select-none",
        dragging ? "cursor-grabbing" : "cursor-ew-resize",
        className,
      )}
    >
      {/* 實景 */}
      <Image src={p.src} alt={p.alt} fill sizes={sizes} className="pointer-events-none object-cover" />

      {/* 線稿 */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        aria-hidden={pos === 0}
      >
        <Image src={d.src} alt={d.alt} fill sizes={sizes} className="pointer-events-none object-cover" />
        {/* 圖紙格線 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(34 37 34 / .08) 1px, transparent 1px), linear-gradient(to bottom, rgb(34 37 34 / .08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* 圖框標題欄 */}
        <div className="pointer-events-none absolute bottom-3 left-3 hidden border border-ink/50 bg-paper/85 text-[0.625rem] leading-tight tracking-[0.08em] text-ink sm:block md:bottom-5 md:left-5">
          <div className="grid grid-cols-[auto_auto] divide-x divide-ink/40">
            <span className="px-2.5 py-1.5">立面示意</span>
            <span className="px-2.5 py-1.5 text-mute">非施工圖</span>
          </div>
          <div className="border-t border-ink/40 px-2.5 py-1.5 text-mute">由照片轉繪・僅供展示</div>
        </div>
      </div>

      {/* 標籤 */}
      <span
        className={cn(
          "pointer-events-none absolute top-3 left-3 bg-paper px-2 py-1 text-[0.6875rem] tracking-[0.1em] text-ink transition-opacity duration-300 md:top-5 md:left-5",
          pos < 12 && "opacity-0",
        )}
      >
        圖面 DRAWING
      </span>
      <span
        className={cn(
          "pointer-events-none absolute top-3 right-3 bg-ink px-2 py-1 text-[0.6875rem] tracking-[0.1em] text-paper transition-opacity duration-300 md:top-5 md:right-5",
          pos > 88 && "opacity-0",
        )}
      >
        實景 SITE
      </span>

      {/* 分隔線與把手 */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-px bg-paper shadow-[0_0_0_0.5px_rgb(34_37_34/0.25)]" />
        <button
          type="button"
          role="slider"
          aria-label="拖曳比較圖面與實景"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`圖面 ${Math.round(pos)}%`}
          onKeyDown={onKeyDown}
          className={cn(
            "pointer-events-auto absolute top-1/2 left-0 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-paper text-ink shadow-[0_1px_8px_rgb(34_37_34/0.18)] transition-[background-color,color] duration-300",
            dragging ? "bg-accent text-paper" : "hover:bg-ink hover:text-paper",
          )}
        >
          <ChevronsLeftRight aria-hidden strokeWidth={1.5} className="size-5" />
        </button>
      </div>
    </div>
  );
}
