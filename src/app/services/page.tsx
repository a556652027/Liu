import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServiceIndex } from "@/components/services/ServiceIndex";
import { ServiceBlock } from "@/components/services/ServiceBlock";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Pending } from "@/components/ui/Pending";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "服務項目",
  description: "鋁包板、鋁格柵、金屬欄杆、玻璃欄杆、金屬加工、採光罩、廠房夾層與彩色浪板工程。",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        index="S"
        en="Services"
        title="服務項目"
        lead="八類建築金屬工程。每一項都從現場丈量與圖面確認開始，經過廠內加工組裝，再到現場安裝與檢查。"
        aside={
          <p className="text-[0.8125rem] text-mute">
            <Pending>各項施工內容為初稿，待業主確認</Pending>
          </p>
        }
      />

      <ServiceIndex items={services.map(({ slug, zh }) => ({ slug, zh }))} />

      {services.map((s, i) => (
        <ServiceBlock key={s.slug} service={s} index={i} />
      ))}

      <section className="bg-graphite py-20 text-paper md:py-28">
        <div className="frame flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="heading">不確定屬於哪一類工程？</h2>
            <p className="mt-4 max-w-lg text-[0.9375rem] leading-[1.9] text-paper/65">
              直接描述需求與現場狀況，或上傳圖面與照片，我們會協助判斷施工方式。
            </p>
          </div>
          <ArrowLink href="/contact" variant="solid" inverse>
            工程詢價
          </ArrowLink>
        </div>
      </section>
    </>
  );
}
