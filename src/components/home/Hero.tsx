import { Photo } from "@/components/ui/Photo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { site } from "@/content/site";

/**
 * Hero：直接講本業的中文大標（做什麼＋做到哪），兩行錯位排列，照片向右出血。
 * 桌面：第二行右移，下方左側文字、右側大圖。
 * 手機：字級隨畫面寬縮放，圖片改為 4:5 直式比例。
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 lg:pt-[76px]">
      <div className="frame">
        <div className="flex items-center justify-between border-b border-line pt-6 pb-4 text-[0.75rem] tracking-[0.1em] text-mute md:pt-10">
          <span>{site.nameZh}</span>
          <span className="hidden sm:inline">{site.nameEn}</span>
        </div>

        <h1 className="display mt-8 text-[min(8.6vw,8.5rem)] md:mt-10 lg:mt-12">
          <span className="block">鋁格柵・欄杆・採光罩</span>
          <span className="block text-mute-strong lg:pl-[12%]">從加工到現場安裝。</span>
        </h1>

        <div className="mt-10 grid-12 gap-y-10 md:mt-14 lg:mt-12">
          <div className="col-span-12 flex flex-col justify-end md:col-span-5 lg:col-span-4 lg:pb-2">
            <p className="text-[1.25rem] leading-[1.5] font-medium tracking-[0.04em] md:text-[1.4rem]">
              新北樹林・建築金屬工程
            </p>
            <p className="mt-5 max-w-[26rem] text-[0.9375rem] leading-[1.9] text-mute-strong">
              鋁格柵、鋁包板、白鐵與玻璃欄杆、採光罩、廠房夾層及金屬加工——從圖面確認、加工製作到現場安裝。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ArrowLink href="/#contact" variant="solid">
                工程詢價
              </ArrowLink>
              <ArrowLink href="/#services">服務項目</ArrowLink>
            </div>
          </div>

          <figure className="col-span-12 md:col-span-7 lg:col-span-8">
            <Photo
              id="louverHorizontal"
              priority
              sizes="(min-width: 1024px) 66vw, (min-width: 768px) 58vw, 100vw"
              position="50% 45%"
              className="aspect-[4/5] bleed-l bleed-r md:ml-0 md:aspect-[4/3] lg:aspect-[16/9]"
            />
            <figcaption className="mt-3 flex justify-between text-[0.75rem] tracking-[0.04em] text-mute">
              <span>水平鋁格柵建築外牆</span>
              <span>示意照片</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
