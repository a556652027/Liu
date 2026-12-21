import { SectionLabel } from "@/components/ui/SectionLabel";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { businessScope } from "@/content/site";

export function Introduction() {
  return (
    <section className="frame py-24 md:py-32 lg:py-44">
      <div className="grid-12 gap-y-10">
        <SectionLabel index="01" className="col-span-12 lg:col-span-3 lg:pt-3">
          公司簡介
        </SectionLabel>

        <div className="col-span-12 lg:col-span-9">
          <p className="max-w-[46rem] text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.6] font-normal tracking-[0.01em] text-pretty">
            亞鉅工程以金屬加工技術、建築金屬構件製造與現場施工能力，承接建築外牆、欄杆、採光罩與廠房等金屬工程。
            <span className="text-mute">從規劃、加工、組裝到安裝，提供完整的金屬工程解決方案。</span>
          </p>
        </div>
      </div>

      <div className="mt-20 grid-12 gap-y-14 lg:mt-28">
        <div className="col-span-8 col-start-3 sm:col-span-5 sm:col-start-1 lg:col-span-3 lg:col-start-1">
          <Reveal>
            <Photo id="steelNode" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 66vw" className="aspect-[3/4]" />
          </Reveal>
          <p className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">鋼構節點｜示意照片</p>
        </div>

        <div className="col-span-12 sm:col-span-7 sm:col-start-6 lg:col-span-6 lg:col-start-6 lg:self-end">
          <div className="flex items-baseline justify-between border-b border-line-strong pb-4">
            <h2 className="text-[1.0625rem] font-medium tracking-[0.06em]">業務範圍</h2>
            <span className="tabular text-[0.8125rem] text-mute">{businessScope.length} 項</span>
          </div>
          <ul className="grid text-[0.9375rem] md:grid-cols-2 md:gap-x-10">
            {businessScope.map((item, i) => (
              <li key={item} className="flex items-baseline gap-4 border-b border-line py-3.5">
                <span className="tabular w-5 text-[0.75rem] text-mute">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ArrowLink href="/about">關於亞鉅</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
