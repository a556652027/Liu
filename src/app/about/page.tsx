import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Pending, Value } from "@/components/ui/Pending";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProcessTimeline } from "@/components/interactive/ProcessTimeline";
import { businessScope, site } from "@/content/site";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "關於亞鉅",
  description: `${site.nameZh}：公司介紹、企業理念、業務能力與加工施工流程。`,
};

const principles = [
  {
    n: "01",
    title: "圖面先行",
    text: "加工前確認尺寸、材料、介面與收邊方式。問題在圖面上解決，比在現場修改更省時，也更精準。",
  },
  {
    n: "02",
    title: "加工與施工銜接",
    text: "以金屬加工技術支援現場施工。構件在廠內完成裁切、焊接與預組，現場專注於定位與安裝。",
  },
  {
    n: "03",
    title: "完成面負責",
    text: "金屬構件長期暴露於建築外部與使用者手邊。固定、水平、收邊與表面狀況，於完工前逐項檢查。",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="A"
        en="About"
        title={
          <>
            關於亞鉅工程
          </>
        }
        lead="以金屬加工技術、建築金屬構件製造及現場施工能力，提供完整的金屬工程解決方案。"
      />

      {/* 主視覺：滿版出血 */}
      <figure className="frame">
        <Reveal>
          <Photo
            id="aluminumFins"
            priority
            sizes="100vw"
            className="aspect-[4/5] bleed-l bleed-r sm:aspect-[16/9] lg:aspect-[21/9]"
            position="50% 40%"
          />
        </Reveal>
        <figcaption className="mt-3 flex justify-between text-[0.75rem] tracking-[0.04em] text-mute">
          <span>建築立面上的鋁鰭片</span>
          <span>示意照片</span>
        </figcaption>
      </figure>

      {/* 公司介紹：雜誌式雙欄 + 側欄資料表 */}
      <section className="frame py-24 md:py-32 lg:py-40">
        <div className="grid-12 gap-y-12">
          <SectionLabel index="01" className="col-span-12 lg:col-span-3 lg:pt-2">
            公司介紹
          </SectionLabel>

          <div className="col-span-12 lg:col-span-5">
            <p className="text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-[1.65] tracking-[0.01em]">
              亞鉅工程有限公司承接建築金屬構件的製作與安裝，範圍涵蓋建築外牆、欄杆、採光罩與廠房工程。
            </p>
            <div className="mt-10 space-y-6 text-[0.9375rem] leading-[2] text-mute-strong md:columns-2 md:gap-10 md:space-y-0 lg:columns-1 [&>p]:mb-6 [&>p]:break-inside-avoid">
              <p>
                外牆工程包括鋁包板與鋁格柵的製作、組裝與安裝；欄杆工程包括白鐵（不鏽鋼）欄杆與玻璃欄杆的組裝安裝；
                廠房工程則涵蓋採光罩規劃設計與安裝、廠房夾層規劃與安裝，以及彩色浪板工程。
              </p>
              <p>
                這些工程的共同基礎，是金屬加工：鋼材二次加工、金屬結構與建築組件製造，以及電焊工程。
                加工能力讓構件在進場前就完成尺寸核對與預組，縮短現場施工並維持完成面品質。
              </p>
              <p className="text-[0.8125rem] text-mute">
                <Pending>公司沿革、成立時間與團隊介紹待業主提供</Pending>
              </p>
            </div>
          </div>

          <aside className="col-span-12 md:col-span-8 lg:col-span-3 lg:col-start-10">
            <dl className="border-t border-ink text-[0.875rem]">
              {[
                ["公司名稱", site.nameZh],
                ["英文識別", `${site.nameEn}（暫定）`],
                ["成立時間", site.company.founded],
                ["統一編號", site.company.taxId],
                ["代表人", site.company.representative],
                ["資本額", site.company.capital],
                ["公司地址", site.contact.address],
                ["廠房地址", site.contact.workshopAddress],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-x-3 border-b border-line py-3.5">
                  <dt className="text-mute">{k}</dt>
                  <dd><Value value={v} /></dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* 企業理念：深色區塊，大字編號列 */}
      <section className="bg-graphite py-24 text-paper md:py-32 lg:py-40">
        <div className="frame">
          <div className="grid-12 gap-y-6">
            <SectionLabel index="02" inverse className="col-span-12 lg:col-span-3 lg:pt-3">
              企業理念
            </SectionLabel>
            <h2 className="heading col-span-12 lg:col-span-7">
              把圖面上的線，
              <br />
              做成可以長久使用的構件。
            </h2>
          </div>

          <ol className="mt-16 border-t border-line-inverse lg:mt-24">
            {principles.map((p) => (
              <li key={p.n} className="grid-12 gap-y-4 border-b border-line-inverse py-10 md:py-12">
                <span className="tabular col-span-2 text-[0.8125rem] text-paper/50 lg:col-span-3">{p.n}</span>
                <h3 className="col-span-10 text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-medium tracking-[0.04em] lg:col-span-4">
                  {p.title}
                </h3>
                <p className="col-span-10 col-start-3 text-[0.9375rem] leading-[1.9] text-paper/65 lg:col-span-5 lg:col-start-8">
                  {p.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.75rem] tracking-[0.04em] text-paper/40">理念文字為初稿，待業主確認。</p>
        </div>
      </section>

      {/* 業務能力 */}
      <section className="frame py-24 md:py-32 lg:py-40">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <SectionLabel index="03">業務能力</SectionLabel>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="heading max-w-2xl">
              <span className="inline-block">八類工程，</span>
              <span className="inline-block">以金屬加工為共同基礎</span>
            </h2>

            <div className="mt-14 grid gap-x-10 md:grid-cols-2">
              <div>
                <p className="label mb-4">工程類別</p>
                <ul className="border-t border-line-strong">
                  {services.map((s, i) => (
                    <li key={s.slug} className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 border-b border-line py-4">
                      <span className="tabular text-[0.75rem] text-mute">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[1.0625rem] font-medium tracking-[0.04em]">{s.zh}</span>
                      <span className="text-[0.8125rem] text-mute">{s.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <p className="label mb-4">業務範圍（依業主資料原文）</p>
                <ul className="border-t border-line-strong">
                  {businessScope.map((b) => (
                    <li key={b} className="border-b border-line py-4 text-[0.9375rem] text-mute-strong">
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.8125rem]">
                  <Pending>實際承接項目待業主確認</Pending>
                </p>
              </div>
            </div>

            <div className="mt-12">
              <ArrowLink href="/services">查看服務項目</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* 加工與施工流程 */}
      <section className="bg-stone py-24 md:py-32 lg:py-40">
        <div className="frame grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="04">加工與施工流程</SectionLabel>
              <h2 className="heading mt-6">六個階段</h2>
              <Reveal tone="stone" className="mt-10 hidden lg:block">
                <Photo id="fabWelder" sizes="36vw" className="aspect-[4/3]" />
              </Reveal>
              <p className="mt-3 hidden text-[0.75rem] tracking-[0.04em] text-mute lg:block">電焊作業｜示意照片</p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ProcessTimeline compact />
          </div>
        </div>
      </section>

      {/* 廠房環境 */}
      <section className="frame py-24 md:py-32 lg:py-40">
        <div className="grid-12 gap-y-10">
          <SectionLabel index="05" className="col-span-12 lg:col-span-3 lg:pt-3">
            廠房環境
          </SectionLabel>
          <div className="col-span-12 lg:col-span-6">
            <h2 className="heading">加工廠房</h2>
            <p className="mt-6 max-w-lg text-[0.9375rem] leading-[1.9] text-mute-strong">
              <Pending>廠房實景照片、面積與主要加工設備待業主提供</Pending>
              <span className="mt-2 block">以下為示意照片。</span>
            </p>
          </div>
        </div>

        <div className="mt-14 grid-12 gap-y-10">
          <figure className="col-span-12 md:col-span-7">
            <Reveal>
              <Photo id="steelShed" sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[3/2]" />
            </Reveal>
            <figcaption className="mt-3 text-[0.75rem] text-mute">鋼構廠房｜示意照片</figcaption>
          </figure>
          <figure className="col-span-8 md:col-span-4 md:col-start-9 md:mt-32">
            <Reveal delay={120}>
              <Photo id="fabTools" sizes="(min-width: 768px) 32vw, 66vw" className="aspect-[4/5]" position="40% 50%" />
            </Reveal>
            <figcaption className="mt-3 text-[0.75rem] text-mute">加工工具｜示意照片</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
