"use client";

import { useEffect } from "react";

/**
 * 絲滑捲動（單頁式網站用）
 * - 滑鼠滾輪：不直接跳動，而是讓畫面以緩動「追上」目標位置，產生輕微延遲的慣性感。
 * - 站內錨點連結（例如導覽列的 /#about）：以同樣的緩動捲到區塊，並把焦點移到該區塊。
 * - 仍使用瀏覽器原生捲動（window.scrollTo），因此 position: sticky、GSAP ScrollTrigger 照常運作。
 * - 觸控、鍵盤、可捲動的內層區塊（例如手機選單）維持原生行為。
 * - prefers-reduced-motion：不攔截滾輪，錨點直接跳到位置。
 */

/** 每 1/60 秒追上剩餘距離的比例；越小越「滑」、延遲越明顯 */
const EASE = 0.085;

export function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let last = 0;
    /** 錨點捲動的目的區塊：上方圖片載入等造成版面變動時，每格重新量測位置 */
    let anchor: HTMLElement | null = null;

    const maxScroll = () => Math.max(0, root.scrollHeight - root.clientHeight);
    const clamp = (y: number) => Math.min(maxScroll(), Math.max(0, y));

    /** 區塊頂端扣除固定導覽列（html 的 scroll-padding-top）與元素本身的 scroll-margin-top */
    const offsetTop = (el: HTMLElement) => {
      const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      return el.getBoundingClientRect().top + window.scrollY - pad - margin;
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      anchor = null;
    };

    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (anchor) target = clamp(offsetTop(anchor));
      const k = 1 - Math.pow(1 - EASE, dt / (1000 / 60));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        raf = 0;
        anchor = null;
        return;
      }
      window.scrollTo(0, current);
      raf = requestAnimationFrame(step);
    };

    const glideTo = (y: number) => {
      if (!raf) current = window.scrollY;
      target = clamp(y);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    /** 滾輪是否應交給內層可捲動元素（例如手機選單、表單內的捲動區） */
    const innerCanScroll = (target: EventTarget | null, dy: number) => {
      const el = target instanceof Element ? target : null;
      for (let node = el; node && node !== document.body && node !== root; node = node.parentElement) {
        const oy = getComputedStyle(node).overflowY;
        if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight) {
          const atTop = node.scrollTop <= 0;
          const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
          if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return true;
        }
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (reduce.matches || e.defaultPrevented || e.ctrlKey) return;
      if (root.style.overflow === "hidden") return; // 手機選單開啟時鎖定捲動
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // 水平滑動交給原生
      if (innerCanScroll(e.target, e.deltaY)) return;
      e.preventDefault();
      anchor = null;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? root.clientHeight : 1;
      glideTo((raf ? target : window.scrollY) + e.deltaY * unit);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      // 只處理「同一頁」的連結；換頁或改變 ?type= 等查詢參數仍交給 Next.js 導覽
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;

      let el: HTMLElement | null = null;
      let y: number;
      if (url.hash.length > 1) {
        el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!el) return;
        y = offsetTop(el);
      } else if (url.pathname === "/") {
        y = 0;
      } else {
        return;
      }

      e.preventDefault();
      history.replaceState(history.state, "", url.hash || url.pathname + url.search);
      if (reduce.matches) {
        window.scrollTo(0, clamp(y));
      } else {
        glideTo(y);
        anchor = el;
      }

      // 鍵盤／螢幕閱讀器使用者：焦點移到目的區塊
      if (el) {
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
    };

    // 使用者改用其他方式捲動時，立即交還控制權
    const interrupt = () => raf && stop();
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) interrupt();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("click", onClick, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("pointerdown", interrupt);
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("pointerdown", interrupt);
    };
  }, []);

  return null;
}
