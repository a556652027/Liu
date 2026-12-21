import { SectionLabel } from "@/components/ui/SectionLabel";
import { BlueprintSlider } from "@/components/interactive/BlueprintSlider";

export function BlueprintSection() {
  return (
    <section className="bg-graphite py-24 text-paper md:py-32 lg:py-40">
      <div className="frame">
        <div className="grid-12 gap-y-6">
          <SectionLabel index="03" inverse className="col-span-12 lg:col-span-3 lg:pt-3">
            從圖面到現場
          </SectionLabel>
          <h2 className="heading col-span-12 lg:col-span-5">
            施工前確認的每一條線，
            <br className="hidden sm:block" />
            決定完成面的樣子。
          </h2>
          <p className="col-span-12 text-[0.9375rem] leading-[1.9] text-paper/65 md:col-span-8 lg:col-span-3 lg:col-start-10 lg:self-end">
            拖曳畫面中的分隔線，比較立面線稿與實景。格柵間距、轉角收邊與固定位置，都需要在加工前於圖面上確認。
          </p>
        </div>

        <div className="mt-12 lg:mt-16">
          <BlueprintSlider
            drawing="heroFacadeLinework"
            photo="heroFacade"
            sizes="(min-width: 1680px) 1540px, 92vw"
            className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/9]"
          />
          <div className="mt-4 flex flex-col gap-1 text-[0.75rem] tracking-[0.04em] text-paper/45 sm:flex-row sm:justify-between">
            <span>線稿由示意照片轉繪，僅用於展示互動，並非實際施工圖面。</span>
            <span className="hidden md:inline">鍵盤：← → 移動分隔線</span>
          </div>
        </div>
      </div>
    </section>
  );
}
