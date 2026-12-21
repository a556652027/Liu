import { SectionLabel } from "@/components/ui/SectionLabel";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Value } from "@/components/ui/Pending";
import { site } from "@/content/site";

export function Workshop() {
  return (
    <section className="bg-stone py-24 md:py-32 lg:py-40">
      <div className="frame">
        <div className="grid-12 gap-y-8">
          <SectionLabel index="06" className="col-span-12 lg:col-span-3 lg:pt-3">
            廠房與加工
          </SectionLabel>
          <div className="col-span-12 md:col-span-7 lg:col-span-5">
            <h2 className="heading">加工環境與施工細節</h2>
            <p className="mt-6 text-[0.9375rem] leading-[1.9] text-mute-strong">
              裁切、研磨、焊接與組裝在廠內完成，再運送至現場安裝。以下照片為示意素材，將替換為亞鉅廠房實景。
            </p>
          </div>
          <dl className="col-span-12 grid grid-cols-1 gap-y-3 self-end text-[0.875rem] sm:grid-cols-3 sm:gap-x-6 md:col-span-5 md:grid-cols-1 lg:col-span-3 lg:col-start-10">
            <div className="flex justify-between gap-4 border-b border-line-strong pb-3">
              <dt className="text-mute">廠房地址</dt>
              <dd><Value value={site.contact.workshopAddress} /></dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line-strong pb-3">
              <dt className="text-mute">廠房面積</dt>
              <dd><Value value={site.company.workshopArea} /></dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line-strong pb-3">
              <dt className="text-mute">主要設備</dt>
              <dd><Value value={site.company.mainEquipment} /></dd>
            </div>
          </dl>
        </div>

        <div className="mt-14 grid-12 gap-y-10 lg:mt-20">
          <figure className="col-span-12 lg:col-span-8">
            <Reveal tone="stone">
              <Photo id="workshopFloor" sizes="(min-width: 1024px) 64vw, 100vw" className="aspect-[3/2]" />
            </Reveal>
            <figcaption className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">加工廠房｜示意照片</figcaption>
          </figure>

          <figure className="col-span-7 sm:col-span-5 lg:col-span-4 lg:mt-24">
            <Reveal tone="stone" delay={120}>
              <Photo id="fabGrinding" sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[3/4]" />
            </Reveal>
            <figcaption className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">裁切與研磨｜示意照片</figcaption>
          </figure>

          <figure className="col-span-12 sm:col-span-7 sm:self-end lg:col-span-5 lg:col-start-2">
            <Photo id="fabWeldingTable" sizes="(min-width: 1024px) 40vw, 60vw" className="aspect-[16/10]" />
            <figcaption className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">焊接作業｜示意照片</figcaption>
          </figure>

          <figure className="col-span-12 sm:col-span-6 lg:col-span-4 lg:col-start-8 lg:mt-20">
            <Photo id="fabTools" sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[4/3]" />
            <figcaption className="mt-3 text-[0.75rem] tracking-[0.04em] text-mute">加工工具｜示意照片</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
