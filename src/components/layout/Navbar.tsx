"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { Value } from "@/components/ui/Pending";
import { ArrowRight } from "lucide-react";

/**
 * E. Refined Navigation
 * 固定於上方；捲動後加上底色與細線。手機版為全螢幕選單。
 * 單頁式：選單項目為首頁錨點，依目前可見區塊標示所在位置。
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const [section, setSection] = useState<string | null>(null);

  // 換頁時關閉選單（於 render 期間同步，避免 effect 內 setState）
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 首頁：以畫面中段所在的區塊作為目前位置
  useEffect(() => {
    if (pathname !== "/") return;
    const els = navigation
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(e.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 80 && setSection(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isActive = (id: string) =>
    pathname === "/" ? section === id : id === "projects" && pathname.startsWith("/projects/");
  const close = () => setOpen(false);
  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500",
          solid ? "border-line bg-paper/92 backdrop-blur-[6px]" : "border-transparent bg-transparent",
        )}
      >
        <div className="frame flex h-16 items-center justify-between lg:h-[76px]">
          <Link href="/" aria-label={`${site.nameZh} 首頁`} className="text-ink">
            <Logo />
          </Link>

          <nav aria-label="主要導覽" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.id) ? "location" : undefined}
                    className="link-line pb-1 text-[0.9375rem] tracking-[0.06em] text-ink"
                  >
                    {item.zh}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              className="hidden h-10 items-center gap-2 bg-ink px-4 text-[0.875rem] tracking-[0.06em] text-paper transition-colors duration-300 hover:bg-accent md:inline-flex"
            >
              工程詢價
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "關閉選單" : "開啟選單"}
              className="relative -mr-2 flex size-11 items-center justify-center lg:hidden"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute h-px w-6 bg-ink transition-transform duration-500 ease-[var(--ease-arch)]",
                  open ? "rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute h-px w-6 bg-ink transition-transform duration-500 ease-[var(--ease-arch)]",
                  open ? "-rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* 手機／平板選單 */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto bg-paper transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="行動版導覽" className="frame flex-1 pt-8">
          <ul className="border-t border-line">
            <li className="border-b border-line">
              <MenuLink
                href="/"
                n="00"
                zh="首頁"
                en="Home"
                open={open}
                delay={0}
                active={pathname === "/" && section === null}
                onNavigate={close}
              />
            </li>
            {navigation.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <MenuLink
                  href={item.href}
                  n={String(i + 1).padStart(2, "0")}
                  zh={item.zh}
                  en={item.en}
                  open={open}
                  delay={(i + 1) * 50}
                  active={isActive(item.id)}
                  onNavigate={close}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="frame grid grid-cols-2 gap-6 pt-10 pb-10 text-[0.875rem]">
          <div>
            <p className="label mb-2">電話</p>
            <Value value={site.contact.phone} />
          </div>
          <div>
            <p className="label mb-2">電子郵件</p>
            <Value value={site.contact.email} />
          </div>
          <Link
            href="/#contact"
            onClick={close}
            className="col-span-2 mt-2 inline-flex h-12 items-center justify-between bg-ink px-5 text-paper"
          >
            工程詢價
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}

function MenuLink({
  href,
  n,
  zh,
  en,
  open,
  delay,
  active,
  onNavigate,
}: {
  href: string;
  n: string;
  zh: string;
  en: string;
  open: boolean;
  delay: number;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "location" : undefined}
      className={cn(
        "flex items-baseline gap-5 py-5 transition-[opacity,transform] duration-700 ease-[var(--ease-soft)]",
        open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
      )}
      style={{ transitionDelay: open ? `${delay + 80}ms` : "0ms" }}
    >
      <span className="tabular w-6 text-[0.8125rem] text-mute">{n}</span>
      <span className={cn("text-[1.875rem] font-medium tracking-[0.06em]", active && "text-accent")}>{zh}</span>
      <span className="ml-auto text-[0.8125rem] tracking-[0.08em] text-mute">{en}</span>
    </Link>
  );
}
