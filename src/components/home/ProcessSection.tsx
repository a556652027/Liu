import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProcessTimeline } from "@/components/interactive/ProcessTimeline";

export function ProcessSection() {
  return (
    <section className="border-t border-line">
      <div className="frame py-24 md:py-32 lg:py-40">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="05">工程流程</SectionLabel>
              <h2 className="heading mt-6">從規劃到驗收</h2>
              <p className="mt-6 max-w-sm text-[0.9375rem] leading-[1.9] text-mute-strong">
                每項工程依六個階段進行。加工與組裝在施工前完成尺寸核對，減少現場調整。
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ProcessTimeline />
          </div>
        </div>
      </div>
    </section>
  );
}
