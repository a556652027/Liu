import Link from "next/link";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";
import { Value } from "@/components/ui/Pending";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-graphite text-paper">
      <div className="frame pt-20 pb-10 lg:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <Logo inverse className="text-paper" />
            <p className="mt-8 max-w-sm text-[0.9375rem] leading-[1.9] text-paper/65">{site.description}</p>
            <p className="mt-4 text-[0.75rem] tracking-[0.06em] text-paper/40">
              英文名稱「{site.nameEn}」為暫定識別，非正式註冊名稱。
            </p>
          </div>

          <div className="col-span-6 md:col-span-4 lg:col-span-2 lg:col-start-7">
            <p className="label mb-5 text-paper/45">網站</p>
            <ul className="space-y-3 text-[0.9375rem]">
              <li>
                <Link href="/" className="link-line pb-0.5 text-paper/85 hover:text-paper">
                  首頁
                </Link>
              </li>
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-line pb-0.5 text-paper/85 hover:text-paper">
                    {n.zh}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-4 lg:col-span-2">
            <p className="label mb-5 text-paper/45">服務項目</p>
            <ul className="space-y-3 text-[0.9375rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="link-line pb-0.5 text-paper/85 hover:text-paper">
                    {s.zh}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-4 lg:col-span-2">
            <p className="label mb-5 text-paper/45">聯絡資訊</p>
            <dl className="space-y-4 text-[0.9375rem] text-paper/85 [&_dt]:text-[0.75rem] [&_dt]:text-paper/45">
              <div>
                <dt>電話</dt>
                <dd><Value value={site.contact.phone} /></dd>
              </div>
              <div>
                <dt>電子郵件</dt>
                <dd><Value value={site.contact.email} /></dd>
              </div>
              <div>
                <dt>地址</dt>
                <dd><Value value={site.contact.address} /></dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-line-inverse pt-8 md:flex-row md:items-end md:justify-between">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-medium tracking-[0.04em]"
          >
            工程詢價
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.25}
              className="size-[0.9em] text-accent transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
          <div className="space-y-1 text-[0.75rem] leading-relaxed tracking-[0.04em] text-paper/45 md:text-right">
            <p>本網站照片為 Unsplash 建築攝影示意素材，並非亞鉅工程施工成果。</p>
            <p>© {year} {site.nameZh}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
