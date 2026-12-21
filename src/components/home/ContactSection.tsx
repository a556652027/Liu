import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Value } from "@/components/ui/Pending";
import { site } from "@/content/site";

export function ContactSection() {
  return (
    <section className="frame py-24 md:py-32 lg:py-40">
      <div className="grid-12 gap-y-12">
        <SectionLabel index="07" className="col-span-12 lg:col-span-3 lg:pt-4">
          聯絡我們
        </SectionLabel>

        <div className="col-span-12 lg:col-span-5">
          <h2 className="text-[clamp(2.5rem,1.6rem+4vw,5rem)] leading-[1.1] font-medium tracking-[0.02em]">工程詢價</h2>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-[1.9] text-mute-strong">
            請提供工程地點、工程類型與需求說明，若有圖面或現場照片可一併上傳，我們將與您聯繫確認細節。
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ArrowLink href="/contact" variant="solid">
              填寫詢價單
            </ArrowLink>
          </div>
        </div>

        <dl className="col-span-12 self-end border-t border-line-strong text-[0.9375rem] lg:col-span-4 lg:col-start-9">
          {[
            ["電話", site.contact.phone],
            ["電子郵件", site.contact.email],
            ["LINE", site.contact.line],
            ["地址", site.contact.address],
            ["服務時間", site.contact.hours],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] border-b border-line py-4">
              <dt className="text-mute">{k}</dt>
              <dd><Value value={v} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
