"use client";

import { useEffect, useRef } from "react";

/**
 * 焊接火花：頁面捲軸已隱藏，捲動時在右側邊緣對應捲動進度的位置噴出火花，
 * 並亮起一團焊接火光，兼作捲動位置提示。
 * - 只在捲動時運作，停下後粒子燒完即停止繪圖（不常駐 requestAnimationFrame）。
 * - 純裝飾：pointer-events: none、aria-hidden，不攔截捲動，不影響 GSAP。
 * - prefers-reduced-motion 或高對比（forced-colors）時完全不啟用。
 */

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 剩餘壽命 0..1
  decay: number; // 每毫秒減少量
  size: number;
};

const MAX_WIDTH = 140; // 畫布寬度上限（CSS px），火花往左噴的範圍
const MOBILE_RATIO = 0.22; // 手機上最多佔畫面寬度的比例，避免火花蓋住內文
const MAX_SPARKS = 160;
const GRAVITY = 0.0016; // px / ms²
const GLOW_FADE_MS = 320; // 停止捲動後火光淡出時間

export function WeldingSparks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const forced = window.matchMedia("(forced-colors: active)");
    const disabled = () => reduce.matches || forced.matches;

    const sparks: Spark[] = [];
    let raf = 0;
    let last = 0;
    let lastScrollY = window.scrollY;
    let lastScrollAt = -Infinity;
    let emitY = 0;
    let height = 0;
    let width = 0;
    let dpr = 0;

    const resize = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextHeight = Math.max(document.documentElement.clientHeight, window.innerHeight);
      const nextWidth = Math.min(MAX_WIDTH, Math.round(document.documentElement.clientWidth * MOBILE_RATIO));
      // 手機捲動時網址列收合會不斷觸發 resize：高度只增不減，避免一直重設畫布造成火花閃爍
      if (nextWidth === width && nextDpr === dpr && nextHeight <= height) return;
      dpr = nextDpr;
      height = nextHeight;
      width = nextWidth;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /** 估算原生捲軸滑塊的位置，回傳火花噴出的 y（滑塊前緣） */
    const thumbEdge = (down: boolean) => {
      const doc = document.documentElement;
      const viewH = doc.clientHeight;
      const maxScroll = Math.max(1, doc.scrollHeight - viewH);
      const thumbH = Math.max(24, (viewH * viewH) / doc.scrollHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const top = progress * (viewH - thumbH);
      return down ? top + thumbH - 4 : top + 4;
    };

    const emit = (count: number, down: boolean) => {
      emitY = thumbEdge(down);
      for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
        const speed = 0.12 + Math.random() * 0.38;
        // 主要往左噴，帶一點上下散射；往下捲時偏向往上彈
        const angle = Math.PI + (Math.random() - 0.5) * 1.6;
        sparks.push({
          x: width - 2,
          y: emitY + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (down ? 0.12 : 0) - Math.random() * 0.1,
          life: 1,
          decay: 0.0012 + Math.random() * 0.0016,
          size: 1.1 + Math.random() * 1.4,
        });
      }
    };

    const draw = (now: number) => {
      const dt = Math.min(48, last ? now - last : 16);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      // 焊接火光：藍白核心 + 橘色外暈，隨機閃爍
      const since = now - lastScrollAt;
      if (since < GLOW_FADE_MS) {
        const a = (1 - since / GLOW_FADE_MS) * (0.75 + Math.random() * 0.25);
        const r = 20 + Math.random() * 10;
        const g = ctx.createRadialGradient(width, emitY, 0, width, emitY, r);
        g.addColorStop(0, `rgba(255,255,255,${a})`);
        g.addColorStop(0.25, `rgba(170,215,255,${a * 0.9})`);
        g.addColorStop(0.55, `rgba(255,150,60,${a * 0.45})`);
        g.addColorStop(1, "rgba(255,90,20,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(width, emitY, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 火花：白 → 黃 → 橘 → 暗紅，畫成短拖尾線段
      ctx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vy += GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= s.decay * dt;
        if (s.life <= 0 || s.x < 0 || s.y > height + 10) {
          sparks.splice(i, 1);
          continue;
        }
        const t = s.life;
        const green = Math.round(80 + 175 * t);
        const blue = Math.round(Math.max(0, 255 * (t - 0.6) * 2.5));
        const tailX = s.x - s.vx * 22;
        const tailY = s.y - s.vy * 22;
        // 外層橘色光暈，讓火花在淺色背景上也看得清楚
        ctx.strokeStyle = `rgba(230,90,20,${t * 0.35})`;
        ctx.lineWidth = s.size * 3;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,${green},${blue},${Math.min(1, t * 1.4)})`;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      if (sparks.length || now - lastScrollAt < GLOW_FADE_MS) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
        last = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      if (disabled() || delta === 0 || document.hidden) return;
      lastScrollAt = performance.now();
      emit(Math.min(18, 3 + Math.round(Math.abs(delta) / 10)), delta > 0);
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 z-[45] motion-reduce:hidden forced-colors:hidden"
      style={{ width: MAX_WIDTH }}
    />
  );
}
