import { SectionLabel } from "@/components/ui/SectionLabel";
import { ExpertiseList } from "@/components/interactive/ExpertiseList";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function Expertise() {
  return (
    <section className="bg-stone py-24 md:py-32 lg:py-40">
      <div className="frame">
        <div className="grid-12 mb-14 gap-y-6 lg:mb-20">
          <SectionLabel index="02" className="col-span-12 lg:col-span-3 lg:pt-3">
            專業項目
          </SectionLabel>
          <h2 className="heading col-span-12 lg:col-span-6">
            <span className="inline-block">建築外牆、欄杆、</span>
            <span className="inline-block">採光罩與廠房金屬工程</span>
          </h2>
          <div className="col-span-12 flex items-end lg:col-span-3 lg:justify-end">
            <ArrowLink href="/services">全部服務項目</ArrowLink>
          </div>
        </div>

        <ExpertiseList />
      </div>
    </section>
  );
}
