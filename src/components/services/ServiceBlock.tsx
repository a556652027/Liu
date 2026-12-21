import type { Service } from "@/content/services";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { cn } from "@/lib/cn";

/**
 * 單一服務區塊。依圖片比例切換三種版型，避免整頁重複同一種排列：
 *  - wide：滿版寬圖，文字三欄置於下方
 *  - landscape：圖文左右分欄（奇偶交錯）
 *  - portrait：窄直幅圖 + 寬文字欄
 */
export function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const n = String(index + 1).padStart(2, "0");
  const flip = index % 2 === 1;

  const title = (
    <div>
      <p className="tabular label">{n}</p>
      <h2 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1.15] font-medium tracking-[0.04em]">{service.zh}</h2>
      <p className="mt-2 text-[0.9375rem] tracking-[0.01em] text-mute">{service.en}</p>
    </div>
  );

  const body = (
    <p className="text-[1rem] leading-[2] text-mute-strong">{service.description}</p>
  );

  const scope = (
    <div>
      <h3 className="label mb-3">加工與施工內容</h3>
      <ul className="border-t border-line-strong text-[0.9375rem]">
        {service.scope.map((s) => (
          <li key={s} className="border-b border-line py-3">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );

  const apps = (
    <div>
      <h3 className="label mb-3">適用場景</h3>
      <ul className="flex flex-wrap gap-2">
        {service.applications.map((a) => (
          <li key={a} className="border border-line-strong px-3 py-1.5 text-[0.8125rem] tracking-[0.04em]">
            {a}
          </li>
        ))}
      </ul>
    </div>
  );

  const cta = (
    <ArrowLink href={`/?type=${service.slug}#contact`} variant="outline">
      {service.zh}詢價
    </ArrowLink>
  );

  const caption = <p className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">{service.zh}｜示意照片</p>;

  return (
    <section id={service.slug} className="scroll-mt-12 border-t border-line py-20 md:py-28 lg:py-32">
      <div className="frame">
        {service.ratio === "wide" && (
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">{title}</div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:self-end">{body}</div>
            <div className="col-span-12">
              <Reveal>
                <Photo id={service.image} sizes="(min-width: 1680px) 1540px, 92vw" className="aspect-[4/3] md:aspect-[21/9]" />
              </Reveal>
              {caption}
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4">{scope}</div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 lg:col-start-6">{apps}</div>
            <div className="col-span-12 flex lg:col-span-3 lg:col-start-10 lg:items-start lg:justify-end">{cta}</div>
          </div>
        )}

        {service.ratio === "landscape" && (
          <div className="grid-12 gap-y-10">
            <div className={cn("col-span-12 lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
              <Reveal>
                <Photo id={service.image} sizes="(min-width: 1024px) 56vw, 100vw" className="aspect-[4/3]" />
              </Reveal>
              {caption}
            </div>
            <div
              className={cn(
                "col-span-12 flex flex-col gap-10 lg:col-span-4",
                flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9",
              )}
            >
              {title}
              {body}
              {scope}
              {apps}
              <div>{cta}</div>
            </div>
          </div>
        )}

        {service.ratio === "portrait" && (
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">{title}</div>
            <div className={cn("col-span-10 sm:col-span-6 lg:col-span-4", flip ? "lg:col-start-9 lg:row-span-2" : "lg:col-start-5 lg:row-span-2")}>
              <Reveal>
                <Photo id={service.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 84vw" className="aspect-[3/4]" />
              </Reveal>
              {caption}
            </div>
            <div
              className={cn(
                "col-span-12 flex flex-col gap-10 lg:col-span-3",
                flip ? "lg:col-start-5 lg:col-span-4 lg:row-start-1 lg:row-span-2 lg:pt-36" : "lg:col-start-10",
              )}
            >
              {body}
              {scope}
              {apps}
              <div>{cta}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
