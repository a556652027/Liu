import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Value } from "@/components/ui/Pending";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "工程詢價",
  description: "填寫工程詢價單，上傳圖面或現場照片，亞鉅工程將與您聯繫。",
};

const checklist = [
  ["施工地點", "縣市與區域，方便安排現場丈量。"],
  ["工程類型與範圍", "例如陽台玻璃欄杆、頂樓採光罩、外牆鋁格柵。"],
  ["大約尺寸或數量", "長度、面積或樓層數，不確定可先略過。"],
  ["圖面或照片", "設計圖、施工圖或現場照片皆有助於評估。"],
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const { type } = await searchParams;
  const initialType = Array.isArray(type) ? type[0] : type;

  return (
    <div className="frame pt-28 pb-24 md:pt-36 md:pb-32 lg:pt-44 lg:pb-40">
      <div className="grid-12 gap-y-16">
        <aside className="col-span-12 lg:col-span-4">
          <SectionLabel index="C">Contact</SectionLabel>
          <h1 className="mt-8 text-[clamp(2.5rem,1.6rem+4.2vw,5.5rem)] leading-[1.1] font-medium tracking-[0.02em]">工程詢價</h1>
          <p className="lead mt-6 max-w-md">填寫下方表單，或直接來電與我們聯繫。</p>

          <dl className="mt-12 border-t border-ink text-[0.9375rem]">
            {[
              ["公司名稱", site.nameZh],
              ["電話", site.contact.phone],
              ["傳真", site.contact.fax],
              ["電子郵件", site.contact.email],
              ["LINE", site.contact.line],
              ["地址", site.contact.address],
              ["服務時間", site.contact.hours],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5.5rem_1fr] border-b border-line py-3.5">
                <dt className="text-mute">{k}</dt>
                <dd><Value value={v} /></dd>
              </div>
            ))}
          </dl>

          <div className="mt-14">
            <h2 className="label mb-4">詢價前可準備的資料</h2>
            <ol className="space-y-5">
              {checklist.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] text-[0.875rem]">
                  <span className="tabular text-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-medium">{t}</span>
                    <span className="mt-1 block leading-[1.8] text-mute-strong">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <InquiryForm initialType={initialType} />
        </div>
      </div>
    </div>
  );
}
